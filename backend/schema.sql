CREATE TABLE IF NOT EXISTS recharge_orders (
  order_id TEXT PRIMARY KEY,
  operator TEXT NOT NULL,
  target_number TEXT NOT NULL,
  amount_inr INTEGER NOT NULL,
  amount_paise INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'PENDING',
  payment_mode TEXT NOT NULL DEFAULT 'SETUP_REQUIRED',
  gateway_order_id TEXT,
  gateway_payment_id TEXT,
  provider_ref TEXT,
  error_message TEXT,
  customer_note TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_orders_gateway ON recharge_orders(gateway_order_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON recharge_orders(status);
