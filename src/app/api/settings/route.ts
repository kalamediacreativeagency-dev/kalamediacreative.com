import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const db = getDb();
  const rows = db.prepare("SELECT key, value, group_name FROM site_settings ORDER BY group_name, key").all();
  return NextResponse.json({ data: rows });
}

export async function PUT(req: NextRequest) {
  const user = await requireAdmin();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const items = Array.isArray(body.items) ? body.items : [];
    const db = getDb();
    const stmt = db.prepare(
      "INSERT OR REPLACE INTO site_settings (key, value, group_name) VALUES (?, ?, COALESCE((SELECT group_name FROM site_settings WHERE key = ?), ?))"
    );
    const tx = db.transaction(() => {
      for (const item of items) {
        if (!item?.key) continue;
        stmt.run(String(item.key), String(item.value ?? ""), String(item.key), String(item.group_name || "general"));
      }
    });
    tx();
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Settings PUT error:", err);
    return NextResponse.json({ error: "Gagal menyimpan pengaturan." }, { status: 500 });
  }
}
