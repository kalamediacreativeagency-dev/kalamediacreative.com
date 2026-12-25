"use client";

import AdminShell from "@/components/AdminShell";
import AdminCrudManager from "@/components/AdminCrudManager";

export default function AdminPostsPage() {
  return (
    <AdminShell title="Artikel Blog (Bagi-Bagi Ilmu)" subtitle="CRUD artikel lengkap dengan slug & cover image.">
      <AdminCrudManager
        resource="posts"
        singularName="Artikel"
        displayColumns={[
          { key: "cover_image", label: "Cover" },
          { key: "title", label: "Judul" },
          { key: "author", label: "Penulis" },
          { key: "published_at", label: "Tanggal" },
          { key: "is_published", label: "Status" },
        ]}
        fields={[
          { key: "title", label: "Judul Artikel", type: "text" },
          { key: "slug", label: "Slug URL", type: "text", placeholder: "judul-artikel-kamu" },
          { key: "excerpt", label: "Ringkasan Singkat", type: "textarea" },
          { key: "content", label: "Isi Artikel (Markdown ringan: ## Heading, ### Sub, - List)", type: "textarea" },
          { key: "cover_image", label: "Cover Image", type: "image" },
          { key: "author", label: "Penulis", type: "text", defaultValue: "admin-kmc" },
          { key: "published_at", label: "Tanggal Terbit", type: "text", defaultValue: "June 7, 2026" },
          { key: "is_published", label: "Publish (tampilkan di website)", type: "checkbox", defaultValue: 1 },
        ]}
      />
    </AdminShell>
  );
}
