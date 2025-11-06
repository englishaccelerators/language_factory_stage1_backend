
CREATE TABLE IF NOT EXISTS reason_registry (
  id SERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bc_registry (
  id SERIAL PRIMARY KEY,
  reason_slug TEXT NOT NULL,
  bKey TEXT NOT NULL,
  bVal TEXT,
  cVal TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS sequence_registry (
  id SERIAL PRIMARY KEY,
  reason_slug TEXT NOT NULL,
  tokens JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS identifier_aliases (
  id SERIAL PRIMARY KEY,
  reason_slug TEXT NOT NULL,
  old_identifier TEXT NOT NULL,
  new_identifier TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);
