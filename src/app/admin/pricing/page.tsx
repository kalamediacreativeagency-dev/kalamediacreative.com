"use client";

import AdminShell from "@/components/AdminShell";
import AdminCrudManager from "@/components/AdminCrudManager";

export default function AdminPricingPage() {
  return (
    <AdminShell
      title="Manajemen Paket Harga"
      subtitle="Kelola paket utama (RINTISAN, GASKEUN, JURAGAN) & add-on."
    >
      <AdminCrudManager
        resource="pricing_packages"
        singularName="Paket"
        displayColumns={[
          { key: "name", label: "Nama Paket" },
          { key: "group_type", label: "Grup" },
          { key: "price_label", label: "Harga" },
          { key: "price_unit", label: "Unit" },
          { key: "sort_order", label: "Urutan" },
        ]}
        fields={[
          { key: "name", label: "Nama Paket", type: "text", placeholder: "GASKEUN" },
          {
            key: "group_type",
            label: "Grup Paket",
            type: "select",
            defaultValue: "main",
            options: [
              { value: "main", label: "Paket Utama (Bulanan)" },
              { value: "addon", label: "Tambahan Amunisi (Add-On)" },
            ],
          },
          { key: "subtitle", label: "Subtitle", type: "text" },
          { key: "features_json", label: "Daftar Fitur (Dapat apa aja sih?:)", type: "json-list" },
          { key: "price_label", label: "Label Harga", type: "text", placeholder: "IDR 3,5Jt" },
          { key: "price_unit", label: "Unit Harga", type: "text", defaultValue: "/Bln" },
          { key: "cta_text", label: "Teks Tombol CTA", type: "text", defaultValue: "Gas Paket Ini" },
          { key: "cta_url", label: "Link CTA / WhatsApp", type: "text" },
          { key: "is_featured", label: "Tandai sebagai Paling Laris", type: "checkbox", defaultValue: 0 },
          { key: "sort_order", label: "Urutan", type: "number", defaultValue: 0 },
        ]}
      />
    </AdminShell>
  );
}
