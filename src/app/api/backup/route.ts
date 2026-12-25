import { NextResponse } from "next/server";
import fs from "fs";
import { DB_PATH, getDb } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const user = await requireAdmin();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  getDb(); // Ensure initialized
  if (!fs.existsSync(DB_PATH)) {
    return NextResponse.json({ error: "Database tidak ditemukan." }, { status: 404 });
  }

  const buffer = fs.readFileSync(DB_PATH);
  const dateStr = new Date().toISOString().slice(0, 10);
  return new NextResponse(buffer, {
    status: 200,
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Disposition": `attachment; filename="kala-backup-${dateStr}.db"`,
      "Cache-Control": "no-store",
    },
  });
}
