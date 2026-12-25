"use client";

import AdminShell from "@/components/AdminShell";
import AdminCrudManager from "@/components/AdminCrudManager";

export default function AdminPortfoliosPage() {
  return (
    <AdminShell title="Manajemen Portofolio" subtitle="CRUD Hasil Kerja Kita beserta upload gambar.">
      <AdminCrudManager
        resource="portfolios"
        singularName="Portofolio"
        displayColumns={[
          { key: "image_url", label: "Gambar" },
          { key: "title", label: "Judul Project" },
          { key: "category", label: "Kategori" },
          { key: "sort_order", label: "Urutan" },
        ]}
        fields={[
          { key: "title", label: "Judul Project", type: "text" },
          { key: "category", label: "Kategori", type: "text", placeholder: "Branding, Web Dev" },
          { key: "image_url", label: "Gambar Thumbnail", type: "image" },
          { key: "project_url", label: "Link Project", type: "text", defaultValue: "/portfolio" },
          { key: "sort_order", label: "Urutan", type: "number", defaultValue: 0 },
        ]}
      />
    </AdminShell>
  );
}
