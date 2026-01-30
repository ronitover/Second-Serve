const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

// Use Service Role Key for backend to bypass Row Level Security (RLS)
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

module.exports = supabase;