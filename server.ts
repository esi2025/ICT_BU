import express from "express";
import { createServer as createViteServer } from "vite";
import cors from "cors";
import db from "./db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const JWT_SECRET = process.env.JWT_SECRET || "it-assets-secret-key";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // --- Auth Middleware ---
  const authenticateToken = (req: any, res: any, next: any) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.sendStatus(401);

    jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
      if (err) return res.sendStatus(403);
      req.user = user;
      next();
    });
  };

  // --- Auth Routes ---
  app.post("/api/auth/login", (req, res) => {
    const { username, password } = req.body;
    const user: any = db.prepare("SELECT * FROM users WHERE username = ?").get(username);

    if (!user || !bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ message: "نام کاربری یا رمز عبور اشتباه است" });
    }

    const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET);
    res.json({ token, user: { id: user.id, username: user.username, role: user.role } });
  });

  // Seed admin user if not exists
  const adminExists = db.prepare("SELECT * FROM users WHERE username = 'admin'").get();
  if (!adminExists) {
    const hashedPassword = bcrypt.hashSync("admin", 10);
    db.prepare("INSERT INTO users (username, password, role) VALUES (?, ?, ?)").run("admin", hashedPassword, "admin");
  }

  // Seed some systems if empty
  const systemsCount: any = db.prepare("SELECT COUNT(*) as count FROM systems").get();
  if (systemsCount.count === 0) {
    db.prepare(`
      INSERT INTO systems (asset_code, it_code, processor, processor_gen, motherboard_brand, motherboard_model, power, full_name, personnel_code, unit, delivery_date, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run("PC-101", "IT-001", "Intel Core i7", "13th Gen", "ASUS", "ROG Strix", "750W", "علیرضا محمدی", "12345", "فناوری اطلاعات", "1402/05/10", "Active");
    
    db.prepare(`
      INSERT INTO systems (asset_code, it_code, processor, processor_gen, motherboard_brand, motherboard_model, power, full_name, personnel_code, unit, delivery_date, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run("PC-102", "IT-002", "Intel Core i5", "12th Gen", "MSI", "Pro Series", "550W", "سارا احمدی", "54321", "مالی", "1402/06/15", "Active");
  }

  // Seed some printers if empty
  const printersCount: any = db.prepare("SELECT COUNT(*) as count FROM printers").get();
  if (printersCount.count === 0) {
    db.prepare(`
      INSERT INTO printers (asset_code, it_code, device_type, brand, model, print_type, color, receiver, personnel_code, unit, delivery_date, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run("PR-201", "IT-P01", "چاپگر لیزری", "HP", "LaserJet Pro M404n", "لیزری", "تک‌رنگ", "رضا حسینی", "98765", "اداری", "1402/03/20", "Active");
  }

  // Seed some inventory if empty
  const inventoryCount: any = db.prepare("SELECT COUNT(*) as count FROM inventory").get();
  if (inventoryCount.count === 0) {
    db.prepare("INSERT INTO inventory (category, name, spec, stock, min_stock, price) VALUES (?, ?, ?, ?, ?, ?)").run("ram", "DDR4 16GB", "3200MHz Corsair", 15, 5, 2500000);
    db.prepare("INSERT INTO inventory (category, name, spec, stock, min_stock, price) VALUES (?, ?, ?, ?, ?, ?)").run("hdd", "SSD 512GB", "Samsung NVMe", 8, 3, 1800000);
    db.prepare("INSERT INTO inventory (category, name, spec, stock, min_stock, price) VALUES (?, ?, ?, ?, ?, ?)").run("toner", "HP 85A", "Black Toner", 2, 5, 850000);
  }

  // --- System Routes ---
  app.get("/api/systems", authenticateToken, (req, res) => {
    const systems = db.prepare("SELECT * FROM systems ORDER BY created_at DESC").all();
    res.json(systems);
  });

  app.post("/api/systems", authenticateToken, (req, res) => {
    const s = req.body;
    const info = db.prepare(`
      INSERT INTO systems (
        asset_code, it_code, processor, processor_gen, motherboard_brand, 
        motherboard_model, power, has_onboard_vga, onboard_vga, mouse, 
        keyboard, other_peripherals, full_name, personnel_code, position, 
        unit, delivery_date, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      s.asset_code, s.it_code, s.processor, s.processor_gen, s.motherboard_brand,
      s.motherboard_model, s.power, s.has_onboard_vga ? 1 : 0, s.onboard_vga, s.mouse,
      s.keyboard, s.other_peripherals, s.full_name, s.personnel_code, s.position,
      s.unit, s.delivery_date, s.status || 'Active'
    );
    res.json({ id: info.lastInsertRowid });
  });

  // --- Printer Routes ---
  app.get("/api/printers", authenticateToken, (req, res) => {
    const printers = db.prepare("SELECT * FROM printers ORDER BY created_at DESC").all();
    res.json(printers);
  });

  app.post("/api/printers", authenticateToken, (req, res) => {
    const p = req.body;
    const info = db.prepare(`
      INSERT INTO printers (
        asset_code, it_code, device_type, brand, model, print_type, 
        color, receiver, personnel_code, position, unit, delivery_date, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      p.asset_code, p.it_code, p.device_type, p.brand, p.model, p.print_type,
      p.color, p.receiver, p.personnel_code, p.position, p.unit, p.delivery_date, p.status || 'Active'
    );
    res.json({ id: info.lastInsertRowid });
  });

  // --- Inventory Routes ---
  app.get("/api/inventory", authenticateToken, (req, res) => {
    const items = db.prepare("SELECT * FROM inventory").all();
    res.json(items);
  });

  app.post("/api/inventory", authenticateToken, (req, res) => {
    const item = req.body;
    const info = db.prepare(`
      INSERT INTO inventory (category, name, spec, stock, min_stock, price)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(item.category, item.name, item.spec, item.stock, item.min_stock, item.price);
    res.json({ id: info.lastInsertRowid });
  });

  // --- Stats Route ---
  app.get("/api/stats", authenticateToken, (req, res) => {
    const totalSystems = db.prepare("SELECT COUNT(*) as count FROM systems").get() as any;
    const totalPrinters = db.prepare("SELECT COUNT(*) as count FROM printers").get() as any;
    const lowStock = db.prepare("SELECT COUNT(*) as count FROM inventory WHERE stock <= min_stock").get() as any;
    const activeRepairs = db.prepare("SELECT COUNT(*) as count FROM repairs WHERE status != 'completed'").get() as any;

    res.json({
      totalSystems: totalSystems.count,
      totalPrinters: totalPrinters.count,
      lowStock: lowStock.count,
      activeRepairs: activeRepairs.count
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
