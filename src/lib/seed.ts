import { Pool } from "pg";

const pool = new Pool({
  connectionString: "postgresql://priyansh@localhost:5432/darkpulse",
});

// Fixed UUIDs for stable foreign key references
const ZONE_IDS: Record<string, string> = {
  z1: "a1000000-0000-4000-8000-000000000001",
  z2: "a1000000-0000-4000-8000-000000000002",
  z3: "a1000000-0000-4000-8000-000000000003",
  z4: "a1000000-0000-4000-8000-000000000004",
  z5: "a1000000-0000-4000-8000-000000000005",
  z6: "a1000000-0000-4000-8000-000000000006",
};

const STORE_IDS: Record<string, string> = {
  s1: "b2000000-0000-4000-8000-000000000001",
  s2: "b2000000-0000-4000-8000-000000000002",
  s3: "b2000000-0000-4000-8000-000000000003",
  s4: "b2000000-0000-4000-8000-000000000004",
  s5: "b2000000-0000-4000-8000-000000000005",
};

const CAT_IDS: Record<string, string> = {
  Grocery: "c3000000-0000-4000-8000-000000000001",
  Snacks: "c3000000-0000-4000-8000-000000000002",
  Beverages: "c3000000-0000-4000-8000-000000000003",
  "Personal Care": "c3000000-0000-4000-8000-000000000004",
  Household: "c3000000-0000-4000-8000-000000000005",
  Baby: "c3000000-0000-4000-8000-000000000006",
  Trending: "c3000000-0000-4000-8000-000000000007",
};

const PRODUCT_IDS: Record<string, string> = {
  p1: "d4000000-0000-4000-8000-000000000001",
  p2: "d4000000-0000-4000-8000-000000000002",
  p3: "d4000000-0000-4000-8000-000000000003",
  p4: "d4000000-0000-4000-8000-000000000004",
  p5: "d4000000-0000-4000-8000-000000000005",
  p6: "d4000000-0000-4000-8000-000000000006",
  p7: "d4000000-0000-4000-8000-000000000007",
  p8: "d4000000-0000-4000-8000-000000000008",
  p9: "d4000000-0000-4000-8000-000000000009",
  p10: "d4000000-0000-4000-8000-000000000010",
  p11: "d4000000-0000-4000-8000-000000000011",
  p12: "d4000000-0000-4000-8000-000000000012",
};

async function seed() {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // Clear existing data
    await client.query("DELETE FROM order_items");
    await client.query("DELETE FROM orders");
    await client.query("DELETE FROM density_snapshots");
    await client.query("DELETE FROM trend_signals");
    await client.query("DELETE FROM store_inventory");
    await client.query("DELETE FROM products");
    await client.query("DELETE FROM categories");
    await client.query("DELETE FROM stores");
    await client.query("DELETE FROM zones");

    // --- ZONES ---
    const zones = [
      { id: "z1", name: "East Flatbush", city: "Brooklyn", state: "NY", lat: 40.6494, lng: -73.9301, pop: 89400, income: 42000, gap: 0.87, demand: 0.91, status: "active" },
      { id: "z2", name: "Englewood", city: "Chicago", state: "IL", lat: 41.7798, lng: -87.6459, pop: 24700, income: 28500, gap: 0.93, demand: 0.85, status: "approved" },
      { id: "z3", name: "Watts", city: "Los Angeles", state: "CA", lat: 33.9425, lng: -118.2551, pop: 41200, income: 31000, gap: 0.89, demand: 0.78, status: "surveyed" },
      { id: "z4", name: "Third Ward", city: "Houston", state: "TX", lat: 29.7363, lng: -95.3558, pop: 32800, income: 35200, gap: 0.82, demand: 0.88, status: "active" },
      { id: "z5", name: "Over-the-Rhine", city: "Cincinnati", state: "OH", lat: 39.1123, lng: -84.5181, pop: 6800, income: 22000, gap: 0.95, demand: 0.72, status: "identified" },
      { id: "z6", name: "Sandtown-Winchester", city: "Baltimore", state: "MD", lat: 39.3088, lng: -76.6501, pop: 10500, income: 24500, gap: 0.91, demand: 0.76, status: "surveyed" },
    ];

    for (const z of zones) {
      await client.query(
        `INSERT INTO zones (id, name, city, state, latitude, longitude, population, median_income, fulfillment_gap, demand_score, status)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
        [ZONE_IDS[z.id], z.name, z.city, z.state, z.lat, z.lng, z.pop, z.income, z.gap, z.demand, z.status]
      );
    }
    console.log("✓ Zones seeded (6)");

    // --- CATEGORIES ---
    for (const [name, id] of Object.entries(CAT_IDS)) {
      const slug = name.toLowerCase().replace(/\s+/g, "-");
      await client.query(
        `INSERT INTO categories (id, name, slug) VALUES ($1, $2, $3)`,
        [id, name, slug]
      );
    }
    console.log("✓ Categories seeded (7)");

    // --- PRODUCTS ---
    const products = [
      { id: "p1", cat: "Grocery", name: "Organic Whole Milk (1 gal)", sku: "GR-MLK-001", cost: 3.2, price: 5.99, shelf: 14 },
      { id: "p2", cat: "Grocery", name: "Sliced Wheat Bread", sku: "GR-BRD-001", cost: 1.8, price: 3.49, shelf: 7 },
      { id: "p3", cat: "Grocery", name: "Free Range Eggs (12-pk)", sku: "GR-EGG-001", cost: 2.5, price: 4.99, shelf: 21 },
      { id: "p4", cat: "Snacks", name: "Plantain Chips (6 oz)", sku: "SN-PLT-001", cost: 1.1, price: 2.99, shelf: 180 },
      { id: "p5", cat: "Snacks", name: "Hot Cheetos (8.5 oz)", sku: "SN-CHT-001", cost: 1.5, price: 3.49, shelf: 120 },
      { id: "p6", cat: "Beverages", name: "Tropical Punch (1 gal)", sku: "BV-TRP-001", cost: 1.8, price: 3.99, shelf: 90 },
      { id: "p7", cat: "Beverages", name: "Coconut Water (16 oz)", sku: "BV-COC-001", cost: 1.2, price: 2.99, shelf: 180 },
      { id: "p8", cat: "Personal Care", name: "Shea Butter Lotion (12 oz)", sku: "PC-SBL-001", cost: 3.0, price: 7.99, shelf: 365 },
      { id: "p9", cat: "Household", name: "All-Purpose Cleaner (32 oz)", sku: "HH-APC-001", cost: 2.0, price: 4.99, shelf: 730 },
      { id: "p10", cat: "Baby", name: "Diapers Size 3 (28-pk)", sku: "BB-DPR-003", cost: 6.0, price: 12.99, shelf: 1095 },
      { id: "p11", cat: "Trending", name: "Dubai Chocolate Bar", sku: "TR-DCB-001", cost: 4.5, price: 9.99, shelf: 180 },
      { id: "p12", cat: "Trending", name: "Buldak Ramen (4-pk)", sku: "TR-BDK-001", cost: 3.8, price: 7.49, shelf: 365 },
    ];

    for (const p of products) {
      await client.query(
        `INSERT INTO products (id, category_id, name, sku, unit_cost, unit_price, shelf_life_days)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [PRODUCT_IDS[p.id], CAT_IDS[p.cat], p.name, p.sku, p.cost, p.price, p.shelf]
      );
    }
    console.log("✓ Products seeded (12)");

    // --- STORES ---
    const storesData = [
      { id: "s1", zone: "z1", name: "DP-BK-001", address: "1435 Flatbush Ave, Brooklyn, NY 11210", lat: 40.6394, lng: -73.9471, sqft: 2200, rent: 4500, skus: 400, status: "active" },
      { id: "s2", zone: "z1", name: "DP-BK-002", address: "890 Utica Ave, Brooklyn, NY 11203", lat: 40.6514, lng: -73.9291, sqft: 1800, rent: 3800, skus: 300, status: "active" },
      { id: "s3", zone: "z4", name: "DP-HOU-001", address: "3010 Emancipation Ave, Houston, TX 77004", lat: 29.7263, lng: -95.3558, sqft: 3100, rent: 2900, skus: 500, status: "active" },
      { id: "s4", zone: "z2", name: "DP-CHI-001", address: "6500 S Halsted St, Chicago, IL 60621", lat: 41.7748, lng: -87.6459, sqft: 2600, rent: 2200, skus: 450, status: "setup" },
      { id: "s5", zone: "z3", name: "DP-LA-001", address: "1820 E 103rd St, Los Angeles, CA 90002", lat: 33.9425, lng: -118.2451, sqft: 2000, rent: 3400, skus: 350, status: "planning" },
    ];

    for (const s of storesData) {
      await client.query(
        `INSERT INTO stores (id, zone_id, name, address, latitude, longitude, size_sqft, monthly_rent, max_skus, status)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
        [STORE_IDS[s.id], ZONE_IDS[s.zone], s.name, s.address, s.lat, s.lng, s.sqft, s.rent, s.skus, s.status]
      );
    }
    console.log("✓ Stores seeded (5)");

    // --- STORE INVENTORY ---
    const invData = [
      { store: "s1", product: "p1", qty: 45, reorder: 20, max: 80, restocked: "2026-02-12" },
      { store: "s1", product: "p2", qty: 8, reorder: 15, max: 60, restocked: "2026-02-10" },
      { store: "s1", product: "p3", qty: 32, reorder: 10, max: 50, restocked: "2026-02-11" },
      { store: "s1", product: "p4", qty: 72, reorder: 20, max: 100, restocked: "2026-02-08" },
      { store: "s1", product: "p11", qty: 5, reorder: 10, max: 40, restocked: "2026-02-12" },
      { store: "s1", product: "p12", qty: 3, reorder: 8, max: 30, restocked: "2026-02-12" },
      { store: "s2", product: "p1", qty: 22, reorder: 15, max: 60, restocked: "2026-02-11" },
      { store: "s2", product: "p8", qty: 18, reorder: 10, max: 40, restocked: "2026-02-09" },
      { store: "s3", product: "p6", qty: 55, reorder: 15, max: 80, restocked: "2026-02-12" },
      { store: "s3", product: "p10", qty: 28, reorder: 10, max: 50, restocked: "2026-02-10" },
      { store: "s3", product: "p5", qty: 64, reorder: 20, max: 100, restocked: "2026-02-11" },
      { store: "s3", product: "p11", qty: 12, reorder: 8, max: 30, restocked: "2026-02-13" },
    ];

    for (const inv of invData) {
      await client.query(
        `INSERT INTO store_inventory (store_id, product_id, quantity, reorder_point, max_quantity, last_restocked)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [STORE_IDS[inv.store], PRODUCT_IDS[inv.product], inv.qty, inv.reorder, inv.max, inv.restocked]
      );
    }
    console.log("✓ Inventory seeded (12)");

    // --- TREND SIGNALS ---
    const trendData = [
      { zone: "z1", source: "youtube", keyword: "Dubai chocolate bar", score: 0.94, volume: 2400000, cat: "Trending Snacks", at: "2026-02-13T08:00:00Z" },
      { zone: "z1", source: "brave_search", keyword: "plantain chips near me", score: 0.88, volume: 14200, cat: "Snacks", at: "2026-02-13T06:00:00Z" },
      { zone: "z4", source: "youtube", keyword: "buldak ramen challenge", score: 0.91, volume: 5800000, cat: "Trending Food", at: "2026-02-13T07:30:00Z" },
      { zone: "z2", source: "google_maps", keyword: "grocery store", score: 0.72, volume: 890, cat: "Grocery Demand", at: "2026-02-13T05:00:00Z" },
      { zone: "z3", source: "social", keyword: "affordable diapers LA", score: 0.83, volume: 3200, cat: "Baby Care", at: "2026-02-12T22:00:00Z" },
      { zone: "z1", source: "youtube", keyword: "shea butter skincare routine", score: 0.79, volume: 890000, cat: "Personal Care", at: "2026-02-12T20:00:00Z" },
      { zone: "z4", source: "brave_search", keyword: "quick delivery Houston 77004", score: 0.86, volume: 4500, cat: "Delivery Demand", at: "2026-02-13T04:00:00Z" },
      { zone: "z6", source: "google_maps", keyword: "convenience store food desert", score: 0.95, volume: 1200, cat: "Food Access", at: "2026-02-13T03:00:00Z" },
      { zone: "z5", source: "social", keyword: "need grocery delivery OTR Cincinnati", score: 0.81, volume: 780, cat: "Grocery Demand", at: "2026-02-12T18:00:00Z" },
      { zone: "z1", source: "youtube", keyword: "coconut water benefits", score: 0.73, volume: 1200000, cat: "Beverages", at: "2026-02-12T15:00:00Z" },
    ];

    for (const t of trendData) {
      await client.query(
        `INSERT INTO trend_signals (zone_id, source, keyword, signal_score, volume, category_hint, captured_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [ZONE_IDS[t.zone], t.source, t.keyword, t.score, t.volume, t.cat, t.at]
      );
    }
    console.log("✓ Trends seeded (10)");

    // --- ORDERS (to produce ordersToday & revenue30d aggregates) ---
    // Store s1: 47 orders today, ~$28,450 revenue 30d
    // Store s2: 31 orders today, ~$19,200 revenue 30d
    // Store s3: 62 orders today, ~$41,800 revenue 30d
    // Store s4: 0 orders (setup)
    // Store s5: 0 orders (planning)

    const orderTargets = [
      { store: "s1", todayCount: 47, revenue30d: 28450, avgOrderValue: 20 },
      { store: "s2", todayCount: 31, revenue30d: 19200, avgOrderValue: 21 },
      { store: "s3", todayCount: 62, revenue30d: 41800, avgOrderValue: 22 },
    ];

    for (const target of orderTargets) {
      const storeId = STORE_IDS[target.store];

      // Create today's orders
      for (let i = 0; i < target.todayCount; i++) {
        const amount = +(target.avgOrderValue + (Math.random() - 0.5) * 10).toFixed(2);
        const hour = Math.floor(Math.random() * 14) + 6; // 6am-8pm
        const min = Math.floor(Math.random() * 60);
        await client.query(
          `INSERT INTO orders (store_id, customer_name, status, total_amount, item_count, created_at)
           VALUES ($1, $2, 'delivered', $3, $4, CURRENT_DATE + $5::interval)`,
          [storeId, `Customer ${i + 1}`, amount, Math.ceil(Math.random() * 4), `${hour} hours ${min} minutes`]
        );
      }

      // Create historical orders (past 30 days) to reach revenue target
      const todayRevenue = target.todayCount * target.avgOrderValue;
      const remainingRevenue = target.revenue30d - todayRevenue;
      const historicalOrderCount = Math.ceil(remainingRevenue / target.avgOrderValue);

      for (let i = 0; i < historicalOrderCount; i++) {
        const amount = +(target.avgOrderValue + (Math.random() - 0.5) * 10).toFixed(2);
        const daysAgo = Math.floor(Math.random() * 29) + 1; // 1-29 days ago
        await client.query(
          `INSERT INTO orders (store_id, customer_name, status, total_amount, item_count, created_at)
           VALUES ($1, $2, 'delivered', $3, $4, NOW() - ($5 || ' days')::interval)`,
          [storeId, `Customer H${i + 1}`, amount, Math.ceil(Math.random() * 4), daysAgo.toString()]
        );
      }
    }
    console.log("✓ Orders seeded");

    await client.query("COMMIT");
    console.log("\n✅ Database seeded successfully!");
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("Seed failed:", err);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

seed();
