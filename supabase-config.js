// ============================================
// ตั้งค่าการเชื่อมต่อ Supabase
// ไปที่ Supabase Dashboard > Settings > API
// แล้วนำค่า Project URL และ anon public key มาใส่ด้านล่างนี้
// ============================================
const SUPABASE_URL = "https://npuzsabkauraksgqpxjm.supabase.co"; // เดาจาก URL ในหน้าจอที่แนบมา ตรวจสอบให้ตรงกับของจริง
const SUPABASE_ANON_KEY = "sb_publishable_DyGFv2FHVhLZds3_hjfxXg_NTLQyza-"; // <-- ต้องแก้ตรงนี้!

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
