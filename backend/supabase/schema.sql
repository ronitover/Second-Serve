CREATE TABLE donor_register (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  name TEXT,
  phno NUMERIC,
  email TEXT,
  pass TEXT,
  add TEXT,
  closeat TIME
);

CREATE TABLE donation_matches (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  donation_id BIGINT NOT NULL REFERENCES donor_donate(id) ON DELETE CASCADE,
  ngo_id INTEGER NOT NULL REFERENCES ngo_register(ngo_id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending',
  accepted_at TIMESTAMPTZ
);
