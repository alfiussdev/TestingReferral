import db, { generateId } from './db';
import bcrypt from 'bcryptjs';

// Types
export interface Admin {
  id: string;
  username: string;
  password: string;
  created_at: string;
  updated_at: string;
}

export interface Settings {
  id: string;
  claude_api_key: string | null;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name_en: string;
  name_es: string;
  slug: string;
  description: string | null;
  parent_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  title_en: string;
  title_es: string;
  description_en: string;
  description_es: string;
  image_url: string;
  affiliate_link: string;
  price: number | null;
  currency: string;
  created_at: string;
  updated_at: string;
}

export interface ProductWithCategories extends Product {
  categories: Category[];
}

export interface Click {
  id: string;
  product_id: string;
  timestamp: string;
  user_agent: string | null;
  ip_address: string | null;
  country: string | null;
}

// Admin operations
export const AdminModel = {
  findByUsername(username: string): Admin | undefined {
    return db.prepare('SELECT * FROM admins WHERE username = ?').get(username) as Admin | undefined;
  },

  verifyPassword(password: string, hashedPassword: string): boolean {
    return bcrypt.compareSync(password, hashedPassword);
  },

  updatePassword(id: string, newPassword: string): void {
    const hashedPassword = bcrypt.hashSync(newPassword, 10);
    db.prepare('UPDATE admins SET password = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
      .run(hashedPassword, id);
  },

  updateUsername(id: string, username: string): void {
    db.prepare('UPDATE admins SET username = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
      .run(username, id);
  }
};

// Settings operations
export const SettingsModel = {
  get(): Settings | undefined {
    return db.prepare('SELECT * FROM settings LIMIT 1').get() as Settings | undefined;
  },

  updateClaudeApiKey(apiKey: string): void {
    const settings = this.get();
    if (settings) {
      db.prepare('UPDATE settings SET claude_api_key = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
        .run(apiKey, settings.id);
    }
  }
};

// Category operations
export const CategoryModel = {
  getAll(): Category[] {
    return db.prepare('SELECT * FROM categories ORDER BY name_en').all() as Category[];
  },

  getById(id: string): Category | undefined {
    return db.prepare('SELECT * FROM categories WHERE id = ?').get(id) as Category | undefined;
  },

  getBySlug(slug: string): Category | undefined {
    return db.prepare('SELECT * FROM categories WHERE slug = ?').get(slug) as Category | undefined;
  },

  getChildren(parentId: string | null): Category[] {
    if (parentId === null) {
      return db.prepare('SELECT * FROM categories WHERE parent_id IS NULL ORDER BY name_en').all() as Category[];
    }
    return db.prepare('SELECT * FROM categories WHERE parent_id = ? ORDER BY name_en').all(parentId) as Category[];
  },

  create(data: Omit<Category, 'id' | 'created_at' | 'updated_at'>): Category {
    const id = generateId();
    db.prepare(`
      INSERT INTO categories (id, name_en, name_es, slug, description, parent_id)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(id, data.name_en, data.name_es, data.slug, data.description, data.parent_id);

    return this.getById(id)!;
  },

  update(id: string, data: Partial<Omit<Category, 'id' | 'created_at' | 'updated_at'>>): void {
    const fields = [];
    const values = [];

    if (data.name_en !== undefined) {
      fields.push('name_en = ?');
      values.push(data.name_en);
    }
    if (data.name_es !== undefined) {
      fields.push('name_es = ?');
      values.push(data.name_es);
    }
    if (data.slug !== undefined) {
      fields.push('slug = ?');
      values.push(data.slug);
    }
    if (data.description !== undefined) {
      fields.push('description = ?');
      values.push(data.description);
    }
    if (data.parent_id !== undefined) {
      fields.push('parent_id = ?');
      values.push(data.parent_id);
    }

    if (fields.length > 0) {
      fields.push('updated_at = CURRENT_TIMESTAMP');
      values.push(id);
      db.prepare(`UPDATE categories SET ${fields.join(', ')} WHERE id = ?`).run(...values);
    }
  },

  delete(id: string): void {
    db.prepare('DELETE FROM categories WHERE id = ?').run(id);
  }
};

// Product operations
export const ProductModel = {
  getAll(): ProductWithCategories[] {
    const products = db.prepare('SELECT * FROM products ORDER BY created_at DESC').all() as Product[];
    return products.map(product => ({
      ...product,
      categories: this.getCategories(product.id)
    }));
  },

  getById(id: string): ProductWithCategories | undefined {
    const product = db.prepare('SELECT * FROM products WHERE id = ?').get(id) as Product | undefined;
    if (!product) return undefined;

    return {
      ...product,
      categories: this.getCategories(id)
    };
  },

  getByCategory(categoryId: string): ProductWithCategories[] {
    const products = db.prepare(`
      SELECT p.* FROM products p
      JOIN product_categories pc ON p.id = pc.product_id
      WHERE pc.category_id = ?
      ORDER BY p.created_at DESC
    `).all(categoryId) as Product[];

    return products.map(product => ({
      ...product,
      categories: this.getCategories(product.id)
    }));
  },

  getCategories(productId: string): Category[] {
    return db.prepare(`
      SELECT c.* FROM categories c
      JOIN product_categories pc ON c.id = pc.category_id
      WHERE pc.product_id = ?
    `).all(productId) as Category[];
  },

  search(query: string, locale: 'en' | 'es'): ProductWithCategories[] {
    const titleField = locale === 'en' ? 'title_en' : 'title_es';
    const descField = locale === 'en' ? 'description_en' : 'description_es';

    const products = db.prepare(`
      SELECT * FROM products
      WHERE ${titleField} LIKE ? OR ${descField} LIKE ?
      ORDER BY created_at DESC
    `).all(`%${query}%`, `%${query}%`) as Product[];

    return products.map(product => ({
      ...product,
      categories: this.getCategories(product.id)
    }));
  },

  create(data: Omit<Product, 'id' | 'created_at' | 'updated_at'>, categoryIds: string[]): ProductWithCategories {
    const id = generateId();

    db.prepare(`
      INSERT INTO products (id, title_en, title_es, description_en, description_es, image_url, affiliate_link, price, currency)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      data.title_en,
      data.title_es,
      data.description_en,
      data.description_es,
      data.image_url,
      data.affiliate_link,
      data.price,
      data.currency
    );

    // Add categories
    const stmt = db.prepare('INSERT INTO product_categories (product_id, category_id) VALUES (?, ?)');
    for (const categoryId of categoryIds) {
      stmt.run(id, categoryId);
    }

    return this.getById(id)!;
  },

  update(id: string, data: Partial<Omit<Product, 'id' | 'created_at' | 'updated_at'>>, categoryIds?: string[]): void {
    const fields = [];
    const values = [];

    if (data.title_en !== undefined) {
      fields.push('title_en = ?');
      values.push(data.title_en);
    }
    if (data.title_es !== undefined) {
      fields.push('title_es = ?');
      values.push(data.title_es);
    }
    if (data.description_en !== undefined) {
      fields.push('description_en = ?');
      values.push(data.description_en);
    }
    if (data.description_es !== undefined) {
      fields.push('description_es = ?');
      values.push(data.description_es);
    }
    if (data.image_url !== undefined) {
      fields.push('image_url = ?');
      values.push(data.image_url);
    }
    if (data.affiliate_link !== undefined) {
      fields.push('affiliate_link = ?');
      values.push(data.affiliate_link);
    }
    if (data.price !== undefined) {
      fields.push('price = ?');
      values.push(data.price);
    }
    if (data.currency !== undefined) {
      fields.push('currency = ?');
      values.push(data.currency);
    }

    if (fields.length > 0) {
      fields.push('updated_at = CURRENT_TIMESTAMP');
      values.push(id);
      db.prepare(`UPDATE products SET ${fields.join(', ')} WHERE id = ?`).run(...values);
    }

    // Update categories if provided
    if (categoryIds !== undefined) {
      db.prepare('DELETE FROM product_categories WHERE product_id = ?').run(id);
      const stmt = db.prepare('INSERT INTO product_categories (product_id, category_id) VALUES (?, ?)');
      for (const categoryId of categoryIds) {
        stmt.run(id, categoryId);
      }
    }
  },

  delete(id: string): void {
    db.prepare('DELETE FROM products WHERE id = ?').run(id);
  }
};

// Click operations
export const ClickModel = {
  create(data: Omit<Click, 'id' | 'timestamp'>): Click {
    const id = generateId();

    db.prepare(`
      INSERT INTO clicks (id, product_id, user_agent, ip_address, country)
      VALUES (?, ?, ?, ?, ?)
    `).run(id, data.product_id, data.user_agent, data.ip_address, data.country);

    return db.prepare('SELECT * FROM clicks WHERE id = ?').get(id) as Click;
  },

  getByProduct(productId: string): Click[] {
    return db.prepare('SELECT * FROM clicks WHERE product_id = ? ORDER BY timestamp DESC')
      .all(productId) as Click[];
  },

  countByProduct(productId: string): number {
    const result = db.prepare('SELECT COUNT(*) as count FROM clicks WHERE product_id = ?')
      .get(productId) as { count: number };
    return result.count;
  },

  getStats() {
    // Total clicks
    const totalClicks = db.prepare('SELECT COUNT(*) as count FROM clicks').get() as { count: number };

    // Clicks by product (top 10)
    const clicksByProduct = db.prepare(`
      SELECT
        p.id,
        p.title_en,
        p.title_es,
        COUNT(c.id) as clicks
      FROM products p
      LEFT JOIN clicks c ON p.id = c.product_id
      GROUP BY p.id
      ORDER BY clicks DESC
      LIMIT 10
    `).all();

    // Clicks by day (last 30 days)
    const clicksByDay = db.prepare(`
      SELECT
        DATE(timestamp) as date,
        COUNT(*) as clicks
      FROM clicks
      WHERE timestamp >= datetime('now', '-30 days')
      GROUP BY DATE(timestamp)
      ORDER BY date DESC
    `).all();

    return {
      totalClicks: totalClicks.count,
      clicksByProduct,
      clicksByDay
    };
  }
};
