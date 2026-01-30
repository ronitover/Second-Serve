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