import { query } from "@/lib/db";
import type { Product } from "@/lib/types";

export async function getProducts(): Promise<Product[]> {
  return query<Product>(`
    SELECT
      p.id,
      c.name AS "category",
      p.name,
      p.sku,
      p.unit_cost::float AS "unitCost",
      p.unit_price::float AS "unitPrice",
      p.shelf_life_days AS "shelfLifeDays"
    FROM products p
    JOIN categories c ON p.category_id = c.id
    ORDER BY c.name, p.name
  `);
}
