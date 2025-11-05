import Database from 'better-sqlite3';
import { join } from 'path';
import bcrypt from 'bcryptjs';

const dbPath = join(process.cwd(), 'data.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Initialize database schema
export function initDB() {
  // Admin table
  db.exec(`
    CREATE TABLE IF NOT EXISTS admins (
      id TEXT PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Settings table
  db.exec(`
    CREATE TABLE IF NOT EXISTS settings (
      id TEXT PRIMARY KEY,
      claude_api_key TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Categories table
  db.exec(`
    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      name_en TEXT NOT NULL,
      name_es TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      description TEXT,
      parent_id TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (parent_id) REFERENCES categories(id) ON DELETE CASCADE
    )
  `);

  // Products table
  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      title_en TEXT NOT NULL,
      title_es TEXT NOT NULL,
      description_en TEXT NOT NULL,
      description_es TEXT NOT NULL,
      image_url TEXT NOT NULL,
      affiliate_link TEXT NOT NULL,
      price REAL,
      currency TEXT DEFAULT 'USD',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Product-Category junction table
  db.exec(`
    CREATE TABLE IF NOT EXISTS product_categories (
      product_id TEXT NOT NULL,
      category_id TEXT NOT NULL,
      PRIMARY KEY (product_id, category_id),
      FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
      FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
    )
  `);

  // Clicks table
  db.exec(`
    CREATE TABLE IF NOT EXISTS clicks (
      id TEXT PRIMARY KEY,
      product_id TEXT NOT NULL,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      user_agent TEXT,
      ip_address TEXT,
      country TEXT,
      FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
    )
  `);

  // Create indexes
  db.exec(`CREATE INDEX IF NOT EXISTS idx_clicks_product ON clicks(product_id)`);
  db.exec(`CREATE INDEX IF NOT EXISTS idx_clicks_timestamp ON clicks(timestamp)`);
  db.exec(`CREATE INDEX IF NOT EXISTS idx_categories_parent ON categories(parent_id)`);
  db.exec(`CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories(slug)`);

  // Check if admin exists, if not create default one
  const adminExists = db.prepare('SELECT COUNT(*) as count FROM admins').get() as { count: number };
  if (adminExists.count === 0) {
    const defaultUsername = process.env.ADMIN_USERNAME || 'admin';
    const defaultPassword = process.env.ADMIN_PASSWORD || 'changeme123';
    const hashedPassword = bcrypt.hashSync(defaultPassword, 10);
    const id = generateId();

    db.prepare('INSERT INTO admins (id, username, password) VALUES (?, ?, ?)')
      .run(id, defaultUsername, hashedPassword);

    console.log('✅ Default admin created');
    console.log(`Username: ${defaultUsername}`);
    console.log(`Password: ${defaultPassword}`);
    console.log('⚠️  Please change these credentials!');
  }

  // Check if settings exists, if not create default one
  const settingsExists = db.prepare('SELECT COUNT(*) as count FROM settings').get() as { count: number };
  if (settingsExists.count === 0) {
    const id = generateId();
    db.prepare('INSERT INTO settings (id, claude_api_key) VALUES (?, ?)')
      .run(id, process.env.CLAUDE_API_KEY || null);
  }

  console.log('✅ Database initialized');
}

// Helper function to generate IDs
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Export the database instance
export default db;
