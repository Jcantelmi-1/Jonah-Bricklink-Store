import OAuth from "oauth-1.0a";
import crypto from "crypto";

const BASE_URL = "https://api.bricklink.com/api/store/v1";

const TYPE_MAP: Record<string, string> = {
  PART: "P",
  SET: "S",
  MINIFIG: "M",
  BOOK: "B",
  GEAR: "G",
  CATALOG: "C",
  INSTRUCTION: "I",
  UNSORTED_LOT: "U",
  ORIGINAL_BOX: "O",
};

export interface InventoryItem {
  inventory_id: number;
  item: {
    no: string;
    name: string;
    type: string;
  };
  color_id: number;
  color_name: string;
  quantity: number;
  new_or_used: "N" | "U";
  unit_price: string;
  description: string;
  sale_rate: number;
  is_stock_room: boolean;
  imageUrl: string;
  listingUrl: string;
}

function createOAuthClient() {
  return new OAuth({
    consumer: {
      key: process.env.BRICKLINK_CONSUMER_KEY!,
      secret: process.env.BRICKLINK_CONSUMER_SECRET!,
    },
    signature_method: "HMAC-SHA1",
    hash_function(base_string, key) {
      return crypto.createHmac("sha1", key).update(base_string).digest("base64");
    },
  });
}

// BrickLink large catalog images: {typeCode}L/{itemNo}.png (no color ID needed)
function getImageUrl(itemType: string, itemNo: string): string {
  const typeCode = TYPE_MAP[itemType] ?? "P";
  return `https://img.bricklink.com/ItemImage/${typeCode}L/${itemNo}.png`;
}

function getListingUrl(itemType: string, itemNo: string): string {
  const typeParam = itemType.toLowerCase();
  return `https://www.bricklink.com/v2/catalog/catalogitem.page?${typeParam}=${itemNo}`;
}

export async function getInventory(): Promise<InventoryItem[]> {
  const url = `${BASE_URL}/inventories`;
  const oauth = createOAuthClient();

  const token = {
    key: process.env.BRICKLINK_TOKEN!,
    secret: process.env.BRICKLINK_TOKEN_SECRET!,
  };

  const requestData = { url, method: "GET" };
  const authHeader = oauth.toHeader(oauth.authorize(requestData, token));

  const response = await fetch(url, {
    headers: {
      ...authHeader,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`BrickLink API error ${response.status}: ${text}`);
  }

  const json = await response.json();

  if (json.meta?.code !== 200) {
    throw new Error(`BrickLink API returned: ${json.meta?.message ?? "Unknown error"}`);
  }

  return (json.data as InventoryItem[]).map((item) => ({
    ...item,
    imageUrl: getImageUrl(item.item.type, item.item.no),
    listingUrl: getListingUrl(item.item.type, item.item.no),
  }));
}
