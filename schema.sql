-- ============================================
-- DarkPulse — Inventory & Orchestration Schema
-- ============================================

-- Zones: geographic areas with density/demand data
CREATE TABLE zones (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name            VARCHAR(255) NOT NULL,
    city            VARCHAR(100) NOT NULL,
    state           VARCHAR(50) NOT NULL,
    zip_code        VARCHAR(10),
    latitude        DECIMAL(10, 7) NOT NULL,
    longitude       DECIMAL(10, 7) NOT NULL,
    radius_km       DECIMAL(5, 2) DEFAULT 1.0,
    population      INTEGER,
    median_income   INTEGER,
    fulfillment_gap DECIMAL(3, 2) DEFAULT 0.00,  -- 0.00 to 1.00 (higher = more underserved)
    demand_score    DECIMAL(3, 2) DEFAULT 0.00,   -- 0.00 to 1.00 (composite demand signal)
    status          VARCHAR(20) DEFAULT 'identified' CHECK (status IN ('identified', 'surveyed', 'approved', 'active')),
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Stores: individual dark store / micro-fulfillment centers
CREATE TABLE stores (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    zone_id         UUID NOT NULL REFERENCES zones(id) ON DELETE CASCADE,
    name            VARCHAR(255) NOT NULL,
    address         TEXT NOT NULL,
    latitude        DECIMAL(10, 7) NOT NULL,
    longitude       DECIMAL(10, 7) NOT NULL,
    size_sqft       INTEGER,
    monthly_rent    DECIMAL(10, 2),
    max_skus        INTEGER DEFAULT 500,
    status          VARCHAR(20) DEFAULT 'planning' CHECK (status IN ('planning', 'setup', 'active', 'paused', 'closed')),
    owner_id        UUID,
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Categories: product categories
CREATE TABLE categories (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name            VARCHAR(100) NOT NULL UNIQUE,
    slug            VARCHAR(100) NOT NULL UNIQUE,
    icon            VARCHAR(50),
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Products: master product catalog
CREATE TABLE products (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category_id     UUID REFERENCES categories(id) ON DELETE SET NULL,
    name            VARCHAR(255) NOT NULL,
    sku             VARCHAR(50) NOT NULL UNIQUE,
    description     TEXT,
    unit_cost       DECIMAL(10, 2) NOT NULL,
    unit_price      DECIMAL(10, 2) NOT NULL,
    weight_grams    INTEGER,
    shelf_life_days INTEGER,
    image_url       TEXT,
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Store Inventory: per-store stock levels
CREATE TABLE store_inventory (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    store_id        UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
    product_id      UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    quantity         INTEGER DEFAULT 0,
    reorder_point   INTEGER DEFAULT 10,
    max_quantity    INTEGER DEFAULT 100,
    last_restocked  TIMESTAMPTZ,
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(store_id, product_id)
);

-- Trend Signals: captured from YouTube/Brave/social sources
CREATE TABLE trend_signals (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    zone_id         UUID REFERENCES zones(id) ON DELETE SET NULL,
    source          VARCHAR(50) NOT NULL CHECK (source IN ('youtube', 'brave_search', 'social', 'google_maps', 'manual')),
    keyword         VARCHAR(255) NOT NULL,
    signal_score    DECIMAL(5, 2) DEFAULT 0.00,  -- relevance/strength score
    volume          INTEGER,                      -- search volume or view count
    category_hint   VARCHAR(100),                 -- suggested product category
    raw_data        JSONB,                        -- full API response for audit
    captured_at     TIMESTAMPTZ DEFAULT NOW(),
    expires_at      TIMESTAMPTZ
);

-- Orders: customer orders fulfilled from dark stores
CREATE TABLE orders (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    store_id        UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
    customer_name   VARCHAR(255),
    customer_address TEXT,
    status          VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'picking', 'packed', 'dispatched', 'delivered', 'cancelled')),
    total_amount    DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    item_count      INTEGER DEFAULT 0,
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Order Items: line items in an order
CREATE TABLE order_items (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id        UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id      UUID NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
    quantity        INTEGER NOT NULL DEFAULT 1,
    unit_price      DECIMAL(10, 2) NOT NULL,
    total_price     DECIMAL(10, 2) NOT NULL
);

-- Density Snapshots: periodic geo-density captures for heatmap
CREATE TABLE density_snapshots (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    zone_id         UUID NOT NULL REFERENCES zones(id) ON DELETE CASCADE,
    population_density  DECIMAL(10, 2),  -- people per sq km
    foot_traffic_index  DECIMAL(5, 2),   -- relative foot traffic score
    competitor_count    INTEGER DEFAULT 0,
    nearest_store_km    DECIMAL(5, 2),
    snapshot_date       DATE NOT NULL,
    raw_data            JSONB,
    created_at          TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_stores_zone ON stores(zone_id);
CREATE INDEX idx_stores_status ON stores(status);
CREATE INDEX idx_store_inventory_store ON store_inventory(store_id);
CREATE INDEX idx_store_inventory_product ON store_inventory(product_id);
CREATE INDEX idx_trend_signals_zone ON trend_signals(zone_id);
CREATE INDEX idx_trend_signals_keyword ON trend_signals(keyword);
CREATE INDEX idx_trend_signals_captured ON trend_signals(captured_at);
CREATE INDEX idx_orders_store ON orders(store_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_density_zone_date ON density_snapshots(zone_id, snapshot_date);
CREATE INDEX idx_zones_fulfillment_gap ON zones(fulfillment_gap DESC);
CREATE INDEX idx_zones_demand_score ON zones(demand_score DESC);
