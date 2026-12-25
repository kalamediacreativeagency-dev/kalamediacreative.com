import Database from "better-sqlite3";
import bcrypt from "bcryptjs";
import path from "path";
import fs from "fs";
import {
  DEFAULT_CLIENTS,
  DEFAULT_FAQS,
  DEFAULT_IG_POSTS,
  DEFAULT_PORTFOLIOS,
  DEFAULT_PRICING,
  DEFAULT_SERVICES,
  DEFAULT_SETTINGS,
  DEFAULT_TESTIMONIALS,
  DEFAULT_WHY_US,
} from "./seed-data";
import postsSeed from "./posts-seed.json";

export const DB_PATH = path.join(process.cwd(), "kala.db");

declare global {
  // eslint-disable-next-line no-var
  var __kalaDb: Database.Database | undefined;
}

function createSchema(db: Database.Database) {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      name TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      expires_at INTEGER NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      group_name TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      tags TEXT DEFAULT 'Social Media, Graphic Design',
      image_url TEXT,
      sort_order INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS why_us (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      points_json TEXT NOT NULL,
      sort_order INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS portfolios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      image_url TEXT,
      project_url TEXT,
      sort_order INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS pricing_packages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      group_type TEXT DEFAULT 'main', -- 'main' | 'addon'
      subtitle TEXT NOT NULL,
      features_json TEXT NOT NULL,
      price_label TEXT NOT NULL,
      price_unit TEXT DEFAULT '/Bln',
      cta_text TEXT DEFAULT 'Gas Paket Ini',
      cta_url TEXT,
      is_featured INTEGER DEFAULT 0,
      sort_order INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      rating TEXT DEFAULT '4.9 / 5',
      quote TEXT NOT NULL,
      client_name TEXT,
      client_role TEXT,
      is_active INTEGER DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      excerpt TEXT,
      content TEXT NOT NULL,
      author TEXT DEFAULT 'admin-kmc',
      published_at TEXT,
      is_published INTEGER DEFAULT 1,
      cover_image TEXT
    );

    CREATE TABLE IF NOT EXISTS clients (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      logo_url TEXT NOT NULL,
      style TEXT DEFAULT 'bw', -- 'bw' | 'square'
      sort_order INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS faqs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      sort_order INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS instagram_posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      post_url TEXT NOT NULL,
      caption TEXT NOT NULL,
      image_url TEXT,
      sort_order INTEGER DEFAULT 0
    );
  `);
}

export function seedIfEmpty(db: Database.Database) {
  const userCount = (db.prepare("SELECT COUNT(*) as c FROM users").get() as { c: number }).c;
  if (userCount === 0) {
    const adminEmail = (process.env.ADMIN_EMAIL || "admin@kalamediacreative.com").trim();
    const adminPassword = (process.env.ADMIN_PASSWORD || "kalaadmin2026").trim();
    const hash = bcrypt.hashSync(adminPassword, 10);
    db.prepare("INSERT INTO users (email, password_hash, name) VALUES (?, ?, ?)").run(
      adminEmail,
      hash,
      "Admin KMC"
    );
  }

  const settingCount = (db.prepare("SELECT COUNT(*) as c FROM site_settings").get() as { c: number }).c;
  if (settingCount === 0) {
    const ins = db.prepare("INSERT OR REPLACE INTO site_settings (key, value, group_name) VALUES (?, ?, ?)");
    const tx = db.transaction(() => {
      for (const s of DEFAULT_SETTINGS) ins.run(s.key, s.value, s.group_name);
    });
    tx();
  }

  const serviceCount = (db.prepare("SELECT COUNT(*) as c FROM services").get() as { c: number }).c;
  if (serviceCount === 0) {
    const ins = db.prepare(
      "INSERT INTO services (code, title, description, tags, image_url, sort_order) VALUES (?, ?, ?, ?, ?, ?)"
    );
    const tx = db.transaction(() => {
      for (const s of DEFAULT_SERVICES) {
        ins.run(s.code, s.title, s.description, s.tags, s.image_url, s.sort_order);
      }
    });
    tx();
  }

  const whyCount = (db.prepare("SELECT COUNT(*) as c FROM why_us").get() as { c: number }).c;
  if (whyCount === 0) {
    const ins = db.prepare(
      "INSERT INTO why_us (code, title, description, points_json, sort_order) VALUES (?, ?, ?, ?, ?)"
    );
    const tx = db.transaction(() => {
      for (const w of DEFAULT_WHY_US) {
        ins.run(w.code, w.title, w.description, JSON.stringify(w.points), w.sort_order);
      }
    });
    tx();
  }

  const portCount = (db.prepare("SELECT COUNT(*) as c FROM portfolios").get() as { c: number }).c;
  if (portCount === 0) {
    const ins = db.prepare(
      "INSERT INTO portfolios (title, category, image_url, project_url, sort_order) VALUES (?, ?, ?, ?, ?)"
    );
    const tx = db.transaction(() => {
      for (const p of DEFAULT_PORTFOLIOS) {
        ins.run(p.title, p.category, p.image_url, p.project_url, p.sort_order);
      }
    });
    tx();
  }

  const pricingCount = (db.prepare("SELECT COUNT(*) as c FROM pricing_packages").get() as { c: number }).c;
  if (pricingCount === 0) {
    const ins = db.prepare(
      `INSERT INTO pricing_packages
        (name, group_type, subtitle, features_json, price_label, price_unit, cta_text, cta_url, is_featured, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    const tx = db.transaction(() => {
      for (const p of DEFAULT_PRICING) {
        ins.run(
          p.name,
          p.group_type,
          p.subtitle,
          JSON.stringify(p.features),
          p.price_label,
          p.price_unit,
          p.cta_text,
          p.cta_url,
          p.is_featured,
          p.sort_order
        );
      }
    });
    tx();
  }

  const testCount = (db.prepare("SELECT COUNT(*) as c FROM testimonials").get() as { c: number }).c;
  if (testCount === 0) {
    const ins = db.prepare(
      "INSERT INTO testimonials (rating, quote, client_name, client_role, is_active) VALUES (?, ?, ?, ?, ?)"
    );
    const tx = db.transaction(() => {
      for (const t of DEFAULT_TESTIMONIALS) {
        ins.run(t.rating, t.quote, t.client_name, t.client_role, t.is_active);
      }
    });
    tx();
  }

  const postCount = (db.prepare("SELECT COUNT(*) as c FROM posts").get() as { c: number }).c;
  if (postCount === 0) {
    const ins = db.prepare(
      "INSERT INTO posts (slug, title, excerpt, content, author, published_at, is_published, cover_image) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    );
    const tx = db.transaction(() => {
      for (const p of postsSeed) {
        ins.run(p.slug, p.title, p.excerpt, p.content, p.author, p.published_at, 1, p.cover_image);
      }
    });
    tx();
  }

  const clientCount = (db.prepare("SELECT COUNT(*) as c FROM clients").get() as { c: number }).c;
  if (clientCount === 0) {
    const ins = db.prepare("INSERT INTO clients (name, logo_url, style, sort_order) VALUES (?, ?, ?, ?)");
    const tx = db.transaction(() => {
      for (const c of DEFAULT_CLIENTS) ins.run(c.name, c.logo_url, c.style, c.sort_order);
    });
    tx();
  }

  const faqCount = (db.prepare("SELECT COUNT(*) as c FROM faqs").get() as { c: number }).c;
  if (faqCount === 0) {
    const ins = db.prepare("INSERT INTO faqs (question, answer, sort_order) VALUES (?, ?, ?)");
    const tx = db.transaction(() => {
      for (const f of DEFAULT_FAQS) ins.run(f.question, f.answer, f.sort_order);
    });
    tx();
  }

  const igCount = (db.prepare("SELECT COUNT(*) as c FROM instagram_posts").get() as { c: number }).c;
  if (igCount === 0) {
    const ins = db.prepare(
      "INSERT INTO instagram_posts (post_url, caption, image_url, sort_order) VALUES (?, ?, ?, ?)"
    );
    const tx = db.transaction(() => {
      for (const item of DEFAULT_IG_POSTS) {
        ins.run(item.post_url, item.caption, item.image_url, item.sort_order);
      }
    });
    tx();
  }
}

export function getDb(): Database.Database {
  if (!global.__kalaDb) {
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    const db = new Database(DB_PATH);
    createSchema(db);
    seedIfEmpty(db);
    global.__kalaDb = db;
  }
  return global.__kalaDb;
}

export function getSettingsMap(): Record<string, string> {
  const db = getDb();
  const rows = db.prepare("SELECT key, value FROM site_settings").all() as { key: string; value: string }[];
  const map: Record<string, string> = {};
  for (const r of rows) map[r.key] = r.value;
  return map;
}
