"use client";

import AdminShell from "@/components/AdminShell";
import AdminCrudManager from "@/components/AdminCrudManager";

export default function AdminFaqsPage() {
  return (
    <AdminShell title="FAQ's" subtitle="Kelola pertanyaan yang sering ditanyakan di halaman /faqs.">
      <AdminCrudManager
        resource="faqs"
        singularName="FAQ"
        displayColumns={[
          { key: "question", label: "Pertanyaan" },
          { key: "sort_order", label: "Urutan" },
        ]}
        fields={[
          { key: "question", label: "Pertanyaan", type: "text" },
          { key: "answer", label: "Jawaban", type: "textarea" },
          { key: "sort_order", label: "Urutan", type: "number", defaultValue: 0 },
        ]}
      />
    </AdminShell>
  );
}
