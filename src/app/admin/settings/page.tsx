"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import AdminShell from "@/components/AdminShell";

interface SettingRow {
  key: string;
  value: string;
  group_name: string;
}

const GROUP_LABELS: Record<string, string> = {
  header: "Header & Navigasi",
  hero: "Hero & Klien",
  value: "Value Proposition",
  stats: "Counter Statistik",
  sections: "Judul Section & Instagram Feed",
  marquee: "Running Text (Marquee — pisahkan dengan |)",
  social: "Sosial Media & WhatsApp",
  footer: "Footer & Kontak",
};

export default function AdminSettingsPage() {
  const [items, setItems] = useState<SettingRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((j) => {
        setItems(Array.isArray(j.data) ? j.data : []);
        setLoading(false);
      });
  }, []);

  function updateValue(key: string, value: string) {
    setItems((prev) => prev.map((it) => (it.key === key ? { ...it, value } : it)));
  }

  async function handleSave() {
    setSaving(true);
    setMessage(null);
    const res = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    });
    setSaving(false);
    if (res.ok) {
      setMessage("Semua pengaturan beranda berhasil disimpan.");
    } else {
      setMessage("Gagal menyimpan pengaturan.");
    }
  }

  const grouped = items.reduce<Record<string, SettingRow[]>>((acc, row) => {
    const g = row.group_name || "general";
    if (!acc[g]) acc[g] = [];
    acc[g].push(row);
    return acc;
  }, {});

  return (
    <AdminShell
      title="Konten Beranda & Kontak"
      subtitle="Edit teks Hero, statistik counter, marquee, sosial media, dan informasi kontak."
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        {message ? (
          <p className="rounded-xl border border-[#998058]/40 bg-[#998058]/10 px-4 py-2 text-sm text-[#b89c6f]">
            {message}
          </p>
        ) : (
          <p className="text-sm text-[#ADADAD]">Klik Simpan setelah melakukan perubahan.</p>
        )}
        <button
          type="button"
          onClick={handleSave}
          disabled={saving || loading}
          className="inline-flex items-center gap-2 rounded-full bg-[#998058] px-6 py-2.5 font-ui text-sm font-bold text-white transition hover:bg-[#b89c6f] disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? "Menyimpan..." : "Simpan Perubahan"}</span>
        </button>
      </div>

      {loading ? (
        <p className="text-sm text-[#ADADAD]">Memuat pengaturan...</p>
      ) : (
        <div className="space-y-8">
          {Object.entries(grouped).map(([group, rows]) => (
            <section
              key={group}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8"
            >
              <h2 className="mb-5 font-heading text-xl font-bold text-white">
                {GROUP_LABELS[group] || group}
              </h2>
              <div className="grid gap-5 md:grid-cols-2">
                {rows.map((row) => {
                  const isLong = row.value.length > 90 || row.key.includes("description") || row.key.includes("banner") || row.key.includes("marquee");
                  return (
                    <div key={row.key} className={isLong ? "md:col-span-2" : ""}>
                      <label className="mb-1.5 block font-ui text-xs font-semibold uppercase tracking-wider text-[#998058]">
                        {row.key}
                      </label>
                      {isLong ? (
                        <textarea
                          rows={2}
                          value={row.value}
                          onChange={(e) => updateValue(row.key, e.target.value)}
                          className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#998058]"
                        />
                      ) : (
                        <input
                          type="text"
                          value={row.value}
                          onChange={(e) => updateValue(row.key, e.target.value)}
                          className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#998058]"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </AdminShell>
  );
}
