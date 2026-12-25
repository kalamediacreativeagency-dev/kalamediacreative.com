"use client";

import AdminShell from "@/components/AdminShell";
import AdminCrudManager from "@/components/AdminCrudManager";

export default function AdminTestimonialsPage() {
  return (
    <AdminShell title="Manajemen Testimoni" subtitle="Kelola kutipan testimoni dan rating klien.">
      <AdminCrudManager
        resource="testimonials"
        singularName="Testimoni"
        displayColumns={[
          { key: "rating", label: "Rating" },
          { key: "client_name", label: "Nama Klien" },
          { key: "quote", label: "Kutipan" },
          { key: "is_active", label: "Aktif" },
        ]}
        fields={[
          { key: "rating", label: "Rating", type: "text", defaultValue: "4.9 / 5" },
          { key: "quote", label: "Kutipan Testimoni", type: "textarea" },
          { key: "client_name", label: "Nama Klien", type: "text" },
          { key: "client_role", label: "Role / Brand", type: "text" },
          { key: "is_active", label: "Tampilkan di Website", type: "checkbox", defaultValue: 1 },
        ]}
      />
    </AdminShell>
  );
}
