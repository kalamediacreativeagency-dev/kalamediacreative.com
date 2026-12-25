"use client";

import AdminShell from "@/components/AdminShell";
import AdminCrudManager from "@/components/AdminCrudManager";

export default function AdminClientsPage() {
  return (
    <AdminShell title="Logo Klien" subtitle="Kelola daftar logo brand di section Klien Kita.">
      <AdminCrudManager
        resource="clients"
        singularName="Klien"
        displayColumns={[
          { key: "logo_url", label: "Logo" },
          { key: "name", label: "Nama Brand" },
          { key: "style", label: "Gaya" },
          { key: "sort_order", label: "Urutan" },
        ]}
        fields={[
          { key: "name", label: "Nama Brand", type: "text" },
          { key: "logo_url", label: "File Logo", type: "image" },
          {
            key: "style",
            label: "Gaya Tampil",
            type: "select",
            defaultValue: "bw",
            options: [
              { value: "bw", label: "Monokrom Putih (BW)" },
              { value: "square", label: "Square Berwarna" },
            ],
          },
          { key: "sort_order", label: "Urutan", type: "number", defaultValue: 0 },
        ]}
      />
    </AdminShell>
  );
}
