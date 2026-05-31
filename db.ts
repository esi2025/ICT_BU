import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database('it_assets.db');

// Initialize database tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT,
    role TEXT,
    permissions TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS systems (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    asset_code TEXT UNIQUE,
    it_code TEXT,
    processor TEXT,
    processor_gen TEXT,
    motherboard_brand TEXT,
    motherboard_model TEXT,
    power TEXT,
    has_onboard_vga BOOLEAN,
    onboard_vga TEXT,
    mouse TEXT,
    keyboard TEXT,
    other_peripherals TEXT,
    full_name TEXT,
    personnel_code TEXT,
    position TEXT,
    unit TEXT,
    delivery_date TEXT,
    status TEXT DEFAULT 'Active',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS printers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    asset_code TEXT UNIQUE,
    it_code TEXT,
    device_type TEXT,
    brand TEXT,
    model TEXT,
    print_type TEXT,
    color TEXT,
    receiver TEXT,
    personnel_code TEXT,
    position TEXT,
    unit TEXT,
    delivery_date TEXT,
    status TEXT DEFAULT 'Active',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS repairs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    device_id INTEGER,
    device_type TEXT, -- 'system' or 'printer'
    repair_date TEXT,
    completion_date TEXT,
    status TEXT DEFAULT 'pending',
    notes TEXT,
    pdf_path TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS inventory (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category TEXT, -- 'ram', 'hdd', 'vga', 'power', 'toner', 'paper'
    name TEXT,
    spec TEXT,
    stock INTEGER DEFAULT 0,
    min_stock INTEGER DEFAULT 5,
    price INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS inventory_transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    item_id INTEGER,
    type TEXT, -- 'in' or 'out'
    quantity INTEGER,
    device_code TEXT,
    description TEXT,
    date TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

export default db;
