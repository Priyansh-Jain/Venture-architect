// ============================================
// DarkPulse — Mock Data for Dashboard Demo
// ============================================

export type Zone = {
  id: string;
  name: string;
  city: string;
  state: string;
  latitude: number;
  longitude: number;
  population: number;
  medianIncome: number;
  fulfillmentGap: number;
  demandScore: number;
  status: "identified" | "surveyed" | "approved" | "active";
};

export type Store = {
  id: string;
  zoneId: string;
  zoneName: string;
  name: string;
  address: string;
  sizeSqft: number;
  monthlyRent: number;
  maxSkus: number;
  status: "planning" | "setup" | "active" | "paused" | "closed";
  ordersToday: number;
  revenue30d: number;
};

export type Product = {
  id: string;
  category: string;
  name: string;
  sku: string;
  unitCost: number;
  unitPrice: number;
  shelfLifeDays: number;
};

export type InventoryItem = {
  id: string;
  storeId: string;
  storeName: string;
  product: Product;
  quantity: number;
  reorderPoint: number;
  maxQuantity: number;
  lastRestocked: string;
};

export type TrendSignal = {
  id: string;
  zoneName: string;
  source: "youtube" | "brave_search" | "social" | "google_maps";
  keyword: string;
  signalScore: number;
  volume: number;
  categoryHint: string;
  capturedAt: string;
};

// --- ZONES ---
export const zones: Zone[] = [
  {
    id: "z1",
    name: "East Flatbush",
    city: "Brooklyn",
    state: "NY",
    latitude: 40.6494,
    longitude: -73.9301,
    population: 89400,
    medianIncome: 42000,
    fulfillmentGap: 0.87,
    demandScore: 0.91,
    status: "active",
  },
  {
    id: "z2",
    name: "Englewood",
    city: "Chicago",
    state: "IL",
    latitude: 41.7798,
    longitude: -87.6459,
    population: 24700,
    medianIncome: 28500,
    fulfillmentGap: 0.93,
    demandScore: 0.85,
    status: "approved",
  },
  {
    id: "z3",
    name: "Watts",
    city: "Los Angeles",
    state: "CA",
    latitude: 33.9425,
    longitude: -118.2551,
    population: 41200,
    medianIncome: 31000,
    fulfillmentGap: 0.89,
    demandScore: 0.78,
    status: "surveyed",
  },
  {
    id: "z4",
    name: "Third Ward",
    city: "Houston",
    state: "TX",
    latitude: 29.7363,
    longitude: -95.3558,
    population: 32800,
    medianIncome: 35200,
    fulfillmentGap: 0.82,
    demandScore: 0.88,
    status: "active",
  },
  {
    id: "z5",
    name: "Over-the-Rhine",
    city: "Cincinnati",
    state: "OH",
    latitude: 39.1123,
    longitude: -84.5181,
    population: 6800,
    medianIncome: 22000,
    fulfillmentGap: 0.95,
    demandScore: 0.72,
    status: "identified",
  },
  {
    id: "z6",
    name: "Sandtown-Winchester",
    city: "Baltimore",
    state: "MD",
    latitude: 39.3088,
    longitude: -76.6501,
    population: 10500,
    medianIncome: 24500,
    fulfillmentGap: 0.91,
    demandScore: 0.76,
    status: "surveyed",
  },
];

// --- STORES ---
export const stores: Store[] = [
  {
    id: "s1",
    zoneId: "z1",
    zoneName: "East Flatbush",
    name: "DP-BK-001",
    address: "1435 Flatbush Ave, Brooklyn, NY 11210",
    sizeSqft: 2200,
    monthlyRent: 4500,
    maxSkus: 400,
    status: "active",
    ordersToday: 47,
    revenue30d: 28450,
  },
  {
    id: "s2",
    zoneId: "z1",
    zoneName: "East Flatbush",
    name: "DP-BK-002",
    address: "890 Utica Ave, Brooklyn, NY 11203",
    sizeSqft: 1800,
    monthlyRent: 3800,
    maxSkus: 300,
    status: "active",
    ordersToday: 31,
    revenue30d: 19200,
  },
  {
    id: "s3",
    zoneId: "z4",
    zoneName: "Third Ward",
    name: "DP-HOU-001",
    address: "3010 Emancipation Ave, Houston, TX 77004",
    sizeSqft: 3100,
    monthlyRent: 2900,
    maxSkus: 500,
    status: "active",
    ordersToday: 62,
    revenue30d: 41800,
  },
  {
    id: "s4",
    zoneId: "z2",
    zoneName: "Englewood",
    name: "DP-CHI-001",
    address: "6500 S Halsted St, Chicago, IL 60621",
    sizeSqft: 2600,
    monthlyRent: 2200,
    maxSkus: 450,
    status: "setup",
    ordersToday: 0,
    revenue30d: 0,
  },
  {
    id: "s5",
    zoneId: "z3",
    zoneName: "Watts",
    name: "DP-LA-001",
    address: "1820 E 103rd St, Los Angeles, CA 90002",
    sizeSqft: 2000,
    monthlyRent: 3400,
    maxSkus: 350,
    status: "planning",
    ordersToday: 0,
    revenue30d: 0,
  },
];

// --- PRODUCTS ---
export const products: Product[] = [
  { id: "p1", category: "Grocery", name: "Organic Whole Milk (1 gal)", sku: "GR-MLK-001", unitCost: 3.2, unitPrice: 5.99, shelfLifeDays: 14 },
  { id: "p2", category: "Grocery", name: "Sliced Wheat Bread", sku: "GR-BRD-001", unitCost: 1.8, unitPrice: 3.49, shelfLifeDays: 7 },
  { id: "p3", category: "Grocery", name: "Free Range Eggs (12-pk)", sku: "GR-EGG-001", unitCost: 2.5, unitPrice: 4.99, shelfLifeDays: 21 },
  { id: "p4", category: "Snacks", name: "Plantain Chips (6 oz)", sku: "SN-PLT-001", unitCost: 1.1, unitPrice: 2.99, shelfLifeDays: 180 },
  { id: "p5", category: "Snacks", name: "Hot Cheetos (8.5 oz)", sku: "SN-CHT-001", unitCost: 1.5, unitPrice: 3.49, shelfLifeDays: 120 },
  { id: "p6", category: "Beverages", name: "Tropical Punch (1 gal)", sku: "BV-TRP-001", unitCost: 1.8, unitPrice: 3.99, shelfLifeDays: 90 },
  { id: "p7", category: "Beverages", name: "Coconut Water (16 oz)", sku: "BV-COC-001", unitCost: 1.2, unitPrice: 2.99, shelfLifeDays: 180 },
  { id: "p8", category: "Personal Care", name: "Shea Butter Lotion (12 oz)", sku: "PC-SBL-001", unitCost: 3.0, unitPrice: 7.99, shelfLifeDays: 365 },
  { id: "p9", category: "Household", name: "All-Purpose Cleaner (32 oz)", sku: "HH-APC-001", unitCost: 2.0, unitPrice: 4.99, shelfLifeDays: 730 },
  { id: "p10", category: "Baby", name: "Diapers Size 3 (28-pk)", sku: "BB-DPR-003", unitCost: 6.0, unitPrice: 12.99, shelfLifeDays: 1095 },
  { id: "p11", category: "Trending", name: "Dubai Chocolate Bar", sku: "TR-DCB-001", unitCost: 4.5, unitPrice: 9.99, shelfLifeDays: 180 },
  { id: "p12", category: "Trending", name: "Buldak Ramen (4-pk)", sku: "TR-BDK-001", unitCost: 3.8, unitPrice: 7.49, shelfLifeDays: 365 },
];

// --- STORE INVENTORY ---
export const inventory: InventoryItem[] = [
  { id: "inv1", storeId: "s1", storeName: "DP-BK-001", product: products[0], quantity: 45, reorderPoint: 20, maxQuantity: 80, lastRestocked: "2026-02-12" },
  { id: "inv2", storeId: "s1", storeName: "DP-BK-001", product: products[1], quantity: 8, reorderPoint: 15, maxQuantity: 60, lastRestocked: "2026-02-10" },
  { id: "inv3", storeId: "s1", storeName: "DP-BK-001", product: products[2], quantity: 32, reorderPoint: 10, maxQuantity: 50, lastRestocked: "2026-02-11" },
  { id: "inv4", storeId: "s1", storeName: "DP-BK-001", product: products[3], quantity: 72, reorderPoint: 20, maxQuantity: 100, lastRestocked: "2026-02-08" },
  { id: "inv5", storeId: "s1", storeName: "DP-BK-001", product: products[10], quantity: 5, reorderPoint: 10, maxQuantity: 40, lastRestocked: "2026-02-12" },
  { id: "inv6", storeId: "s1", storeName: "DP-BK-001", product: products[11], quantity: 3, reorderPoint: 8, maxQuantity: 30, lastRestocked: "2026-02-12" },
  { id: "inv7", storeId: "s2", storeName: "DP-BK-002", product: products[0], quantity: 22, reorderPoint: 15, maxQuantity: 60, lastRestocked: "2026-02-11" },
  { id: "inv8", storeId: "s2", storeName: "DP-BK-002", product: products[7], quantity: 18, reorderPoint: 10, maxQuantity: 40, lastRestocked: "2026-02-09" },
  { id: "inv9", storeId: "s3", storeName: "DP-HOU-001", product: products[5], quantity: 55, reorderPoint: 15, maxQuantity: 80, lastRestocked: "2026-02-12" },
  { id: "inv10", storeId: "s3", storeName: "DP-HOU-001", product: products[9], quantity: 28, reorderPoint: 10, maxQuantity: 50, lastRestocked: "2026-02-10" },
  { id: "inv11", storeId: "s3", storeName: "DP-HOU-001", product: products[4], quantity: 64, reorderPoint: 20, maxQuantity: 100, lastRestocked: "2026-02-11" },
  { id: "inv12", storeId: "s3", storeName: "DP-HOU-001", product: products[10], quantity: 12, reorderPoint: 8, maxQuantity: 30, lastRestocked: "2026-02-13" },
];

// --- TREND SIGNALS ---
export const trends: TrendSignal[] = [
  { id: "t1", zoneName: "East Flatbush", source: "youtube", keyword: "Dubai chocolate bar", signalScore: 0.94, volume: 2400000, categoryHint: "Trending Snacks", capturedAt: "2026-02-13T08:00:00Z" },
  { id: "t2", zoneName: "East Flatbush", source: "brave_search", keyword: "plantain chips near me", signalScore: 0.88, volume: 14200, categoryHint: "Snacks", capturedAt: "2026-02-13T06:00:00Z" },
  { id: "t3", zoneName: "Third Ward", source: "youtube", keyword: "buldak ramen challenge", signalScore: 0.91, volume: 5800000, categoryHint: "Trending Food", capturedAt: "2026-02-13T07:30:00Z" },
  { id: "t4", zoneName: "Englewood", source: "google_maps", keyword: "grocery store", signalScore: 0.72, volume: 890, categoryHint: "Grocery Demand", capturedAt: "2026-02-13T05:00:00Z" },
  { id: "t5", zoneName: "Watts", source: "social", keyword: "affordable diapers LA", signalScore: 0.83, volume: 3200, categoryHint: "Baby Care", capturedAt: "2026-02-12T22:00:00Z" },
  { id: "t6", zoneName: "East Flatbush", source: "youtube", keyword: "shea butter skincare routine", signalScore: 0.79, volume: 890000, categoryHint: "Personal Care", capturedAt: "2026-02-12T20:00:00Z" },
  { id: "t7", zoneName: "Third Ward", source: "brave_search", keyword: "quick delivery Houston 77004", signalScore: 0.86, volume: 4500, categoryHint: "Delivery Demand", capturedAt: "2026-02-13T04:00:00Z" },
  { id: "t8", zoneName: "Sandtown-Winchester", source: "google_maps", keyword: "convenience store food desert", signalScore: 0.95, volume: 1200, categoryHint: "Food Access", capturedAt: "2026-02-13T03:00:00Z" },
  { id: "t9", zoneName: "Over-the-Rhine", source: "social", keyword: "need grocery delivery OTR Cincinnati", signalScore: 0.81, volume: 780, categoryHint: "Grocery Demand", capturedAt: "2026-02-12T18:00:00Z" },
  { id: "t10", zoneName: "East Flatbush", source: "youtube", keyword: "coconut water benefits", signalScore: 0.73, volume: 1200000, categoryHint: "Beverages", capturedAt: "2026-02-12T15:00:00Z" },
];

// --- KPI SUMMARIES ---
export const kpis = {
  activeStores: stores.filter((s) => s.status === "active").length,
  totalOrders: stores.reduce((sum, s) => sum + s.ordersToday, 0),
  revenue30d: stores.reduce((sum, s) => sum + s.revenue30d, 0),
  zonesIdentified: zones.length,
  avgFulfillmentGap: +(zones.reduce((sum, z) => sum + z.fulfillmentGap, 0) / zones.length).toFixed(2),
  lowStockAlerts: inventory.filter((i) => i.quantity <= i.reorderPoint).length,
  trendingItems: trends.filter((t) => t.signalScore >= 0.85).length,
};
