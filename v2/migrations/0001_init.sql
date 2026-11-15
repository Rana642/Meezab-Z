-- Meezab Z V2: initial schema (Cloudflare D1 / SQLite)

CREATE TABLE principals (
  slug          TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  legal_name    TEXT,
  country       TEXT,
  city          TEXT,
  certification TEXT
);

-- Products are synced from the ABS knowledge base (approved data only).
-- JSON columns hold arrays: composition, indications, benefits, dosage, urdu.
CREATE TABLE products (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  slug            TEXT NOT NULL UNIQUE,
  name            TEXT NOT NULL,
  category        TEXT,
  principal_slug  TEXT NOT NULL REFERENCES principals(slug),
  tagline         TEXT,
  form            TEXT,
  packing         TEXT,
  storage         TEXT,
  withdrawal      TEXT,
  per_basis       TEXT,
  composition     TEXT NOT NULL DEFAULT '[]',
  indications     TEXT NOT NULL DEFAULT '[]',
  benefits        TEXT NOT NULL DEFAULT '[]',
  dosage          TEXT NOT NULL DEFAULT '[]',
  urdu            TEXT,
  drap_enlistment TEXT,
  photo_url       TEXT,
  featured        INTEGER NOT NULL DEFAULT 0,
  sort            INTEGER NOT NULL DEFAULT 100,
  status          TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('published','draft')),
  kb_source       TEXT,
  kb_synced_at    TEXT,
  kb_notes        TEXT
);
CREATE INDEX idx_products_status_sort ON products(status, sort);

CREATE TABLE news (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  slug         TEXT NOT NULL UNIQUE,
  title        TEXT NOT NULL,
  excerpt      TEXT,
  body         TEXT,
  cover_url    TEXT,
  category     TEXT,
  published_at TEXT,
  status       TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('published','draft')),
  created_at   TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at   TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX idx_news_status_date ON news(status, published_at);

CREATE TABLE jobs (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  slug         TEXT NOT NULL UNIQUE,
  title        TEXT NOT NULL,
  location     TEXT,
  job_type     TEXT,
  department   TEXT,
  summary      TEXT,
  description  TEXT,
  apply_email  TEXT,
  status       TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('open','closed','draft')),
  posted_at    TEXT,
  closes_at    TEXT,
  created_at   TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at   TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX idx_jobs_status ON jobs(status, posted_at);

CREATE TABLE contacts (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT NOT NULL,
  phone      TEXT,
  whatsapp   TEXT,
  email      TEXT,
  city       TEXT,
  organisation TEXT,
  type       TEXT NOT NULL DEFAULT 'other' CHECK (type IN ('distributor','farmer','vet','supplier','candidate','other')),
  notes      TEXT,
  consent_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX idx_contacts_phone ON contacts(phone);
CREATE INDEX idx_contacts_email ON contacts(email);

CREATE TABLE inquiries (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  contact_id   INTEGER REFERENCES contacts(id),
  source       TEXT NOT NULL DEFAULT 'contact_form' CHECK (source IN ('contact_form','distributor_form','product_page','career_form','whatsapp','other')),
  name         TEXT,
  phone        TEXT,
  email        TEXT,
  city         TEXT,
  product_slug TEXT,
  message      TEXT,
  status       TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','replied','closed')),
  notified_at  TEXT,
  created_at   TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX idx_inquiries_status ON inquiries(status, created_at);

CREATE TABLE leads (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  contact_id     INTEGER REFERENCES contacts(id),
  inquiry_id     INTEGER REFERENCES inquiries(id),
  stage          TEXT NOT NULL DEFAULT 'new' CHECK (stage IN ('new','contacted','interested','won','lost')),
  source         TEXT,
  owner          TEXT,
  notes          TEXT,
  next_follow_up TEXT,
  created_at     TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at     TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX idx_leads_stage ON leads(stage, next_follow_up);
