"use client";

import AdminShell from "@/components/AdminShell";
import AdminCrudManager from "@/components/AdminCrudManager";

export default function AdminWhyUsPage() {
  return (
    <AdminShell title="Kenapa Harus Kita?" subtitle="Kelola poin keunggulan beserta bullet list.">
      <AdminCrudManager
        resource="why_us"
        singularName="Keunggulan"
        displayColumns={[
          { key: "code", label: "Kode" },
          { key: "title", label: "Judul" },
          { key: "sort_order", label: "Urutan" },
        ]}
        fields={[
          { key: "code", label: "Kode", type: "text", placeholder: "[001]" },
          { key: "title", label: "Judul", type: "text" },
          { key: "description", label: "Deskripsi", type: "textarea" },
          { key: "points_json", label: "Daftar Poin Bullet", type: "json-list" },
          { key: "sort_order", label: "Urutan", type: "number", defaultValue: 0 },
        ]}
      />
    </AdminShell>
  );
}
