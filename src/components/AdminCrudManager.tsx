"use client";

import { useEffect, useState } from "react";
import { Pencil, Plus, Trash2, Upload, X } from "lucide-react";

export interface FieldConfig {
  key: string;
  label: string;
  type: "text" | "textarea" | "number" | "select" | "checkbox" | "json-list" | "image";
  placeholder?: string;
  options?: { value: string; label: string }[];
  defaultValue?: string | number;
}

interface AdminCrudManagerProps {
  resource: string;
  fields: FieldConfig[];
  displayColumns: { key: string; label: string }[];
  singularName: string;
}

type RecordData = Record<string, string | number | null | undefined>;

function parseList(raw: unknown): string[] {
  if (Array.isArray(raw)) return raw.map(String);
  if (typeof raw === "string") {
    try {
      const p = JSON.parse(raw);
      return Array.isArray(p) ? p.map(String) : [];
    } catch {
      return raw ? raw.split("\n").filter(Boolean) : [];
    }
  }
  return [];
}

export default function AdminCrudManager({
  resource,
  fields,
  displayColumns,
  singularName,
}: AdminCrudManagerProps) {
  const [rows, setRows] = useState<RecordData[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<RecordData | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    const res = await fetch(`/api/admin/${resource}`);
    const json = await res.json();
    setRows(Array.isArray(json.data) ? json.data : []);
    setLoading(false);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resource]);

  useEffect(() => {
    if (!editing) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setEditing(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [editing]);

  function openNew() {
    const draft: RecordData = {};
    for (const f of fields) {
      if (f.type === "json-list") draft[f.key] = JSON.stringify([]);
      else if (f.type === "checkbox") draft[f.key] = Number(f.defaultValue ?? 1);
      else if (f.type === "number") draft[f.key] = Number(f.defaultValue ?? 0);
      else draft[f.key] = f.defaultValue ?? "";
    }
    setIsNew(true);
    setEditing(draft);
    setMessage(null);
  }

  function openEdit(row: RecordData) {
    setIsNew(false);
    setEditing({ ...row });
    setMessage(null);
  }

  async function handleUpload(fieldKey: string, file: File) {
    setUploadingKey(fieldKey);
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const json = await res.json();
    setUploadingKey(null);
    if (json.ok && json.url) {
      setEditing((prev) => (prev ? { ...prev, [fieldKey]: json.url } : prev));
    } else {
      alert(json.error || "Upload gagal.");
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    const method = isNew ? "POST" : "PUT";
    const res = await fetch(`/api/admin/${resource}`, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editing),
    });
    const json = await res.json();
    setSaving(false);
    if (!res.ok) {
      setMessage(json.error || "Gagal menyimpan.");
      return;
    }
    setEditing(null);
    setMessage(`${singularName} berhasil disimpan.`);
    await load();
  }

  async function handleDelete(id: number) {
    if (!confirm(`Hapus ${singularName.toLowerCase()} ini?`)) return;
    const res = await fetch(`/api/admin/${resource}?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      setMessage(`${singularName} berhasil dihapus.`);
      await load();
    } else {
      alert("Gagal menghapus data.");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        {message ? (
          <p className="rounded-xl border border-[#998058]/40 bg-[#998058]/10 px-4 py-2 text-sm text-[#b89c6f]">
            {message}
          </p>
        ) : (
          <p className="text-sm text-[#ADADAD]">Total: {rows.length} data</p>
        )}
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-full bg-[#998058] px-5 py-2.5 font-ui text-sm font-semibold text-white transition hover:bg-[#b89c6f]"
        >
          <Plus className="h-4 w-4" />
          <span>Tambah {singularName}</span>
        </button>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-white/10 bg-white/[0.04] font-ui text-xs uppercase tracking-wider text-[#ADADAD]">
              <tr>
                {displayColumns.map((col) => (
                  <th key={col.key} className="px-5 py-3.5">
                    {col.label}
                  </th>
                ))}
                <th className="px-5 py-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading ? (
                <tr>
                  <td colSpan={displayColumns.length + 1} className="px-5 py-10 text-center text-[#ADADAD]">
                    Memuat data...
                  </td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td colSpan={displayColumns.length + 1} className="px-5 py-10 text-center text-[#ADADAD]">
                    Belum ada data.
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <tr key={String(row.id)} className="hover:bg-white/[0.02]">
                    {displayColumns.map((col) => {
                      const val = row[col.key];
                      if (col.key.includes("image") || col.key.includes("logo")) {
                        return (
                          <td key={col.key} className="px-5 py-3">
                            {val ? (
                              <img
                                src={String(val)}
                                alt=""
                                className="h-10 w-14 rounded-lg border border-white/10 bg-black/40 object-cover"
                              />
                            ) : (
                              <span className="text-xs text-white/30">—</span>
                            )}
                          </td>
                        );
                      }
                      return (
                        <td key={col.key} className="max-w-xs truncate px-5 py-3.5 text-white/90">
                          {val === null || val === undefined || val === "" ? "—" : String(val)}
                        </td>
                      );
                    })}
                    <td className="px-5 py-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(row)}
                          className="rounded-lg border border-white/10 bg-white/5 p-2 text-white/80 transition hover:border-[#998058] hover:text-[#998058]"
                          aria-label="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(Number(row.id))}
                          className="rounded-lg border border-white/10 bg-white/5 p-2 text-red-400 transition hover:border-red-500/50 hover:bg-red-500/10"
                          aria-label="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Editor (click outside or press Esc to close) */}
      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setEditing(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0b0d17] p-6 shadow-2xl md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-heading text-xl font-bold text-white">
                {isNew ? `Tambah ${singularName}` : `Edit ${singularName}`}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-full p-2 text-[#ADADAD] hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-5">
              {fields.map((field) => {
                const value = editing[field.key];

                if (field.type === "checkbox") {
                  return (
                    <label key={field.key} className="flex items-center gap-3 text-sm text-white">
                      <input
                        type="checkbox"
                        checked={Number(value) === 1}
                        onChange={(e) =>
                          setEditing({ ...editing, [field.key]: e.target.checked ? 1 : 0 })
                        }
                        className="h-4 w-4 accent-[#998058]"
                      />
                      <span>{field.label}</span>
                    </label>
                  );
                }

                if (field.type === "json-list") {
                  const list = parseList(value);
                  return (
                    <div key={field.key}>
                      <label className="mb-2 block font-ui text-xs font-semibold uppercase tracking-wider text-[#998058]">
                        {field.label}
                      </label>
                      <div className="space-y-2">
                        {list.map((item, idx) => (
                          <div key={idx} className="flex gap-2">
                            <input
                              type="text"
                              value={item}
                              onChange={(e) => {
                                const next = [...list];
                                next[idx] = e.target.value;
                                setEditing({ ...editing, [field.key]: JSON.stringify(next) });
                              }}
                              className="flex-1 rounded-xl border border-white/15 bg-black/40 px-3.5 py-2 text-sm text-white outline-none focus:border-[#998058]"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const next = list.filter((_, i) => i !== idx);
                                setEditing({ ...editing, [field.key]: JSON.stringify(next) });
                              }}
                              className="rounded-xl border border-red-500/30 px-3 text-xs text-red-400 hover:bg-red-500/10"
                            >
                              Hapus
                            </button>
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() => {
                            const next = [...list, ""];
                            setEditing({ ...editing, [field.key]: JSON.stringify(next) });
                          }}
                          className="rounded-xl border border-dashed border-[#998058]/50 px-3.5 py-2 text-xs font-semibold text-[#b89c6f] hover:bg-[#998058]/10"
                        >
                          + Tambah Poin
                        </button>
                      </div>
                    </div>
                  );
                }

                if (field.type === "image") {
                  return (
                    <div key={field.key}>
                      <label className="mb-2 block font-ui text-xs font-semibold uppercase tracking-wider text-[#998058]">
                        {field.label}
                      </label>
                      <div className="flex flex-wrap gap-2">
                        <input
                          type="text"
                          value={String(value ?? "")}
                          placeholder={field.placeholder || "/images/... atau URL"}
                          onChange={(e) => setEditing({ ...editing, [field.key]: e.target.value })}
                          className="flex-1 rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#998058]"
                        />
                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#998058]/50 bg-[#998058]/15 px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#998058]/30">
                          <Upload className="h-3.5 w-3.5" />
                          <span>{uploadingKey === field.key ? "Uploading..." : "Upload"}</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) handleUpload(field.key, file);
                            }}
                          />
                        </label>
                      </div>
                      {value && (
                        <img
                          src={String(value)}
                          alt="Preview"
                          className="mt-2 h-24 rounded-xl border border-white/10 object-cover"
                        />
                      )}
                    </div>
                  );
                }

                return (
                  <div key={field.key}>
                    <label className="mb-2 block font-ui text-xs font-semibold uppercase tracking-wider text-[#998058]">
                      {field.label}
                    </label>
                    {field.type === "textarea" ? (
                      <textarea
                        rows={field.key === "content" ? 8 : 3}
                        value={String(value ?? "")}
                        placeholder={field.placeholder}
                        onChange={(e) => setEditing({ ...editing, [field.key]: e.target.value })}
                        className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#998058]"
                      />
                    ) : field.type === "select" ? (
                      <select
                        value={String(value ?? field.defaultValue ?? "")}
                        onChange={(e) => setEditing({ ...editing, [field.key]: e.target.value })}
                        className="w-full rounded-xl border border-white/15 bg-[#03040C] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#998058]"
                      >
                        {field.options?.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={field.type === "number" ? "number" : "text"}
                        value={String(value ?? "")}
                        placeholder={field.placeholder}
                        onChange={(e) =>
                          setEditing({
                            ...editing,
                            [field.key]:
                              field.type === "number" ? Number(e.target.value) : e.target.value,
                          })
                        }
                        className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#998058]"
                      />
                    )}
                  </div>
                );
              })}

              <div className="flex justify-end gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-full border border-white/15 px-5 py-2.5 text-sm text-[#ADADAD] hover:text-white"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-full bg-[#998058] px-6 py-2.5 font-ui text-sm font-bold text-white transition hover:bg-[#b89c6f] disabled:opacity-60"
                >
                  {saving ? "Menyimpan..." : "Simpan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
