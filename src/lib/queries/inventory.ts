import { query } from "@/lib/db";
import type { InventoryItem } from "@/lib/types";

type InventoryRow = {
  id: string;
  storeId: string;
  storeName: string;
  quantity: number;
  reorderPoint: number;
  maxQuantity: number;
  lastRestocked: string;
  productId: string;
  productName: string;
  productSku: string;
  productCategory: string;
  productUnitCost: number;
  productUnitPrice: number;
  productShelfLifeDays: number;
};

export async function getInventory(): Promise<InventoryItem[]> {
  const rows = await query<InventoryRow>(`
    SELECT
      si.id,
      si.store_id AS "storeId",
      st.name AS "storeName",
      si.quantity,
      si.reorder_point AS "reorderPoint",
      si.max_quantity AS "maxQuantity",
      TO_CHAR(si.last_restocked, 'YYYY-MM-DD') AS "lastRestocked",
      p.id AS "productId",
      p.name AS "productName",
      p.sku AS "productSku",
      c.name AS "productCategory",
      p.unit_cost::float AS "productUnitCost",
      p.unit_price::float AS "productUnitPrice",
      p.shelf_life_days AS "productShelfLifeDays"
    FROM store_inventory si
    JOIN products p ON si.product_id = p.id
    JOIN categories c ON p.category_id = c.id
    JOIN stores st ON si.store_id = st.id
    ORDER BY si.quantity::float / NULLIF(si.reorder_point, 0) ASC
  `);

  return rows.map((r) => ({
    id: r.id,
    storeId: r.storeId,
    storeName: r.storeName,
    quantity: r.quantity,
    reorderPoint: r.reorderPoint,
    maxQuantity: r.maxQuantity,
    lastRestocked: r.lastRestocked,
    product: {
      id: r.productId,
      name: r.productName,
      sku: r.productSku,
      category: r.productCategory,
      unitCost: r.productUnitCost,
      unitPrice: r.productUnitPrice,
      shelfLifeDays: r.productShelfLifeDays,
    },
  }));
}
