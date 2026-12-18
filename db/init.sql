
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS products (
    productid      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    productname    VARCHAR(255)  NOT NULL,
    price          NUMERIC(10,2) NOT NULL CHECK (price >= 0),
    stock_quantity INTEGER       NOT NULL DEFAULT 0 CHECK (stock_quantity >= 0),
    unit           VARCHAR(100),
    category_id    UUID,
    image_url      VARCHAR(500),
    is_available   BOOLEAN       NOT NULL DEFAULT TRUE,
    description    VARCHAR(1000) NOT NULL DEFAULT '',
    created_at     TIMESTAMP     NOT NULL DEFAULT NOW(),
    updated_at     TIMESTAMP     NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS transactions (
    transactionid UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    productid     UUID    NOT NULL REFERENCES products(productid) ON DELETE CASCADE,
    type          VARCHAR(3) NOT NULL CHECK (type IN ('IN', 'OUT')),
    quantity      INTEGER NOT NULL CHECK (quantity > 0),
    note          VARCHAR(255),
    created_at    TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_transactions_created ON transactions (created_at DESC);


INSERT INTO products (productname, price, stock_quantity, unit, description) VALUES
 ('Hog Feed',          1850, 40, '50kg sack', 'Complete feed for growing hogs'),
 ('Chicken Feed',       950, 8,  '25kg sack', 'Layer feed for chickens'),
 ('Cattle Feed',       2400, 0,  '100kg sack','High-fiber cattle ration'),
 ('Fish Pellets',       420, 25, '10kg bag',  'Floating pellets for tilapia');
