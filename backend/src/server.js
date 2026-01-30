import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '..', '.env') });

import app from './app.js';

const PORT = process.env.PORT || 5001;

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
  console.error(
    'Missing env: SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required.\n' +
    'Copy backend/.env.example to backend/.env and set your Supabase credentials.'
  );
  process.exit(1);
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
