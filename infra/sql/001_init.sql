-- Address Advisors PIP — initial schema (PostgreSQL + PostGIS)
CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Append-only audit (no UPDATE/DELETE grants for app role)
CREATE TABLE IF NOT EXISTS audit_events (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  occurred_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  actor_id        UUID,
  actor_email     TEXT NOT NULL,
  action          TEXT NOT NULL,
  resource_type   TEXT NOT NULL,
  resource_id     TEXT,
  ip              INET,
  device_id       TEXT,
  user_agent      TEXT,
  before_state    JSONB,
  after_state     JSONB,
  reason          TEXT,
  risk_score      INT NOT NULL DEFAULT 0
);

CREATE INDEX idx_audit_occurred ON audit_events (occurred_at DESC);
CREATE INDEX idx_audit_actor ON audit_events (actor_email);
CREATE INDEX idx_audit_action ON audit_events (action);

CREATE TABLE IF NOT EXISTS developers (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL UNIQUE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS properties (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_code       TEXT NOT NULL UNIQUE,
  building_name       TEXT NOT NULL,
  property_name       TEXT,
  developer_id        UUID REFERENCES developers(id),
  address_line        TEXT,
  city                TEXT NOT NULL,
  state               TEXT,
  country             TEXT NOT NULL DEFAULT 'India',
  micro_market        TEXT,
  property_type       TEXT NOT NULL,
  building_grade      TEXT,
  location            GEOGRAPHY(POINT, 4326),
  total_area_sqft     NUMERIC(14,2),
  available_area_sqft NUMERIC(14,2),
  floors              INT,
  parking_slots       INT,
  rent_psf            NUMERIC(12,2),
  sale_psf            NUMERIC(14,2),
  occupancy_pct       NUMERIC(5,2),
  status              TEXT NOT NULL DEFAULT 'Available',
  amenities           JSONB NOT NULL DEFAULT '[]'::jsonb,
  attributes          JSONB NOT NULL DEFAULT '{}'::jsonb,
  version             INT NOT NULL DEFAULT 1,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
  is_deleted          BOOLEAN NOT NULL DEFAULT FALSE
) PARTITION BY LIST (city);

-- Example partitions (extend per market)
CREATE TABLE IF NOT EXISTS properties_bengaluru PARTITION OF properties FOR VALUES IN ('Bengaluru');
CREATE TABLE IF NOT EXISTS properties_hyderabad PARTITION OF properties FOR VALUES IN ('Hyderabad');
CREATE TABLE IF NOT EXISTS properties_mumbai PARTITION OF properties FOR VALUES IN ('Mumbai');
CREATE TABLE IF NOT EXISTS properties_chennai PARTITION OF properties FOR VALUES IN ('Chennai');
CREATE TABLE IF NOT EXISTS properties_other PARTITION OF properties DEFAULT;

CREATE INDEX idx_properties_code ON properties (property_code);
CREATE INDEX idx_properties_micro ON properties (micro_market);
CREATE INDEX idx_properties_status ON properties (status);
CREATE INDEX idx_properties_gin_attrs ON properties USING GIN (attributes);
CREATE INDEX idx_properties_geo ON properties USING GIST (location);

CREATE TABLE IF NOT EXISTS import_batches (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  batch_code      TEXT NOT NULL UNIQUE,
  file_name       TEXT NOT NULL,
  format          TEXT NOT NULL,
  object_key      TEXT NOT NULL,
  size_bytes      BIGINT,
  status          TEXT NOT NULL,
  rows_total      BIGINT DEFAULT 0,
  rows_valid      BIGINT DEFAULT 0,
  rows_error      BIGINT DEFAULT 0,
  duplicates      BIGINT DEFAULT 0,
  uploaded_by     TEXT NOT NULL,
  uploaded_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  approved_by     TEXT,
  approved_at     TIMESTAMPTZ,
  rolled_back_at  TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS import_staging_rows (
  id              BIGSERIAL PRIMARY KEY,
  batch_id        UUID NOT NULL REFERENCES import_batches(id),
  row_number      BIGINT NOT NULL,
  payload         JSONB NOT NULL,
  validation_errors JSONB,
  is_duplicate    BOOLEAN DEFAULT FALSE,
  promoted_property_id UUID
);

CREATE INDEX idx_staging_batch ON import_staging_rows (batch_id);

CREATE TABLE IF NOT EXISTS proposals (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  proposal_code   TEXT NOT NULL UNIQUE,
  title           TEXT NOT NULL,
  template_id     TEXT NOT NULL,
  branding        TEXT NOT NULL,
  property_ids    UUID[] NOT NULL,
  status          TEXT NOT NULL DEFAULT 'Draft',
  created_by      TEXT NOT NULL,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS proposal_artifacts (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  proposal_id     UUID NOT NULL REFERENCES proposals(id),
  format          TEXT NOT NULL,
  object_key      TEXT NOT NULL,
  checksum_sha256 TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- App role: DML on business tables; INSERT-only on audit
DO $$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'pip_app') THEN
    CREATE ROLE pip_app LOGIN PASSWORD 'pip_app_change_me';
  END IF;
END$$;

GRANT CONNECT ON DATABASE pip TO pip_app;
GRANT USAGE ON SCHEMA public TO pip_app;
GRANT SELECT, INSERT, UPDATE ON ALL TABLES IN SCHEMA public TO pip_app;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO pip_app;
REVOKE UPDATE, DELETE ON audit_events FROM pip_app;
GRANT INSERT, SELECT ON audit_events TO pip_app;
