"use client";

import AdminShell from "@/components/AdminShell";
import AdminCrudManager from "@/components/AdminCrudManager";

export default function AdminServicesPage() {
  return (
    <AdminShell title="Manajemen Layanan" subtitle="Kelola item section Layanan Kita ([001] - [004]).">
      <AdminCrudManager
        resource="services"
        singularName="Layanan"
        displayColumns={[
          { key: "code", label: "Kode" },
          { key: "image_url", label: "Gambar" },
          { key: "title", label: "Judul" },
          { key: "tags", label: "Tag" },
          { key: "sort_order", label: "Urutan" },
        ]}
        fields={[
          { key: "code", label: "Kode", type: "text", placeholder: "[001]" },
          { key: "title", label: "Judul Layanan", type: "text" },
          { key: "description", label: "Deskripsi", type: "textarea" },
          { key: "tags", label: "Tag Kategori", type: "text", placeholder: "Social Media, Graphic Design" },
          { key: "image_url", label: "Gambar Preview", type: "image" },
          { key: "sort_order", label: "Urutan", type: "number", defaultValue: 0 },
        ]}
      />
    </AdminShell>
  );
}
