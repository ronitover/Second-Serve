import dotenv from 'dotenv';

// 👇 MUST be absolute path-safe
dotenv.config({ path: '.env' });

import app from './app.js';

const PORT = process.env.PORT || 5000;

console.log('SUPABASE_URL:', process.env.SUPABASE_URL); // TEMP DEBUG

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
