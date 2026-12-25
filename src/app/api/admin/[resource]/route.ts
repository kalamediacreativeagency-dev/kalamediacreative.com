import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

const RESOURCE_CONFIG: Record<string, { columns: string[]; orderBy: string }> = {
  services: {
    columns: ["code", "title", "description", "tags", "image_url", "sort_order"],
    orderBy: "sort_order ASC, id ASC",
  },
  why_us: {
    columns: ["code", "title", "description", "points_json", "sort_order"],
    orderBy: "sort_order ASC, id ASC",
  },
  portfolios: {
    columns: ["title", "category", "image_url", "project_url", "sort_order"],
    orderBy: "sort_order ASC, id ASC",
  },
  pricing_packages: {
    columns: [
      "name",
      "group_type",
      "subtitle",
      "features_json",
      "price_label",
      "price_unit",
      "cta_text",
      "cta_url",
      "is_featured",
      "sort_order",
    ],
    orderBy: "group_type DESC, sort_order ASC, id ASC",
  },
  testimonials: {
    columns: ["rating", "quote", "client_name", "client_role", "is_active"],
    orderBy: "id DESC",
  },
  posts: {
    columns: ["slug", "title", "excerpt", "content", "author", "published_at", "is_published", "cover_image"],
    orderBy: "id DESC",
  },
  faqs: {
    columns: ["question", "answer", "sort_order"],
    orderBy: "sort_order ASC, id ASC",
  },
  clients: {
    columns: ["name", "logo_url", "style", "sort_order"],
    orderBy: "sort_order ASC, id ASC",
  },
  instagram_posts: {
    columns: ["post_url", "caption", "image_url", "sort_order"],
    orderBy: "sort_order ASC, id ASC",
  },
};

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ resource: string }> }
) {
  const { resource } = await context.params;
  const cfg = RESOURCE_CONFIG[resource];
  if (!cfg) return NextResponse.json({ error: "Resource tidak valid." }, { status: 404 });

  const db = getDb();
  const rows = db.prepare(`SELECT * FROM ${resource} ORDER BY ${cfg.orderBy}`).all();
  return NextResponse.json({ data: rows });
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ resource: string }> }
) {
  const user = await requireAdmin();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { resource } = await context.params;
  const cfg = RESOURCE_CONFIG[resource];
  if (!cfg) return NextResponse.json({ error: "Resource tidak valid." }, { status: 404 });

  try {
    const body = await req.json();
    const cols = cfg.columns.filter((c) => body[c] !== undefined);
    if (cols.length === 0) {
      return NextResponse.json({ error: "Tidak ada data yang dikirim." }, { status: 400 });
    }
    const placeholders = cols.map(() => "?").join(", ");
    const values = cols.map((c) => {
      const v = body[c];
      if (typeof v === "object" && v !== null) return JSON.stringify(v);
      return v;
    });
    const db = getDb();
    const res = db
      .prepare(`INSERT INTO ${resource} (${cols.join(", ")}) VALUES (${placeholders})`)
      .run(...values);
    const created = db.prepare(`SELECT * FROM ${resource} WHERE id = ?`).get(res.lastInsertRowid);
    return NextResponse.json({ ok: true, data: created }, { status: 201 });
  } catch (err) {
    console.error(`POST /api/admin/${resource} error:`, err);
    return NextResponse.json({ error: (err as Error).message || "Gagal menambah data." }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ resource: string }> }
) {
  const user = await requireAdmin();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { resource } = await context.params;
  const cfg = RESOURCE_CONFIG[resource];
  if (!cfg) return NextResponse.json({ error: "Resource tidak valid." }, { status: 404 });

  try {
    const body = await req.json();
    const id = Number(body.id);
    if (!id) return NextResponse.json({ error: "ID wajib diisi." }, { status: 400 });

    const cols = cfg.columns.filter((c) => body[c] !== undefined);
    if (cols.length === 0) {
      return NextResponse.json({ error: "Tidak ada field untuk diupdate." }, { status: 400 });
    }
    const setClause = cols.map((c) => `${c} = ?`).join(", ");
    const values = cols.map((c) => {
      const v = body[c];
      if (typeof v === "object" && v !== null) return JSON.stringify(v);
      return v;
    });
    const db = getDb();
    db.prepare(`UPDATE ${resource} SET ${setClause} WHERE id = ?`).run(...values, id);
    const updated = db.prepare(`SELECT * FROM ${resource} WHERE id = ?`).get(id);
    return NextResponse.json({ ok: true, data: updated });
  } catch (err) {
    console.error(`PUT /api/admin/${resource} error:`, err);
    return NextResponse.json({ error: (err as Error).message || "Gagal memperbarui data." }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ resource: string }> }
) {
  const user = await requireAdmin();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { resource } = await context.params;
  const cfg = RESOURCE_CONFIG[resource];
  if (!cfg) return NextResponse.json({ error: "Resource tidak valid." }, { status: 404 });

  try {
    const { searchParams } = new URL(req.url);
    const id = Number(searchParams.get("id"));
    if (!id) return NextResponse.json({ error: "ID wajib diisi." }, { status: 400 });

    const db = getDb();
    db.prepare(`DELETE FROM ${resource} WHERE id = ?`).run(id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(`DELETE /api/admin/${resource} error:`, err);
    return NextResponse.json({ error: (err as Error).message || "Gagal menghapus data." }, { status: 500 });
  }
}
