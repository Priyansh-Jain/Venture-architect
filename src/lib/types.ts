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

export type Kpis = {
  activeStores: number;
  totalOrders: number;
  revenue30d: number;
  zonesIdentified: number;
  avgFulfillmentGap: number;
  lowStockAlerts: number;
  trendingItems: number;
};
