import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getDb, getSettingsMap } from "@/lib/db";
import type { PostItem } from "@/lib/types";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const dynamic = "force-dynamic";

function renderContent(content: string) {
  const blocks = content.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return blocks.map((block, i) => {
    if (block.startsWith("## ")) {
      return (
        <h2 key={i} className="mt-10 font-heading text-2xl font-bold text-white md:text-3xl">
          {block.slice(3)}
        </h2>
      );
    }
    if (block.startsWith("### ")) {
      return (
        <h3 key={i} className="mt-8 font-heading text-xl font-bold text-[#b89c6f]">
          {block.slice(4)}
        </h3>
      );
    }
    if (block.startsWith("- ")) {
      return (
        <li key={i} className="ml-5 list-disc text-base leading-relaxed text-[#ADADAD]">
          {block.slice(2)}
        </li>
      );
    }
    return (
      <p key={i} className="text-base leading-relaxed text-[#ADADAD] md:text-lg">
        {block}
      </p>
    );
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = getDb();
  const s = getSettingsMap();
  const post = db.prepare("SELECT * FROM posts WHERE slug = ?").get(slug) as PostItem | undefined;

  if (!post) notFound();

  return (
    <div className="min-h-screen bg-[#03040C] text-white">
      <Navbar settings={s} />
      <main id="content" className="mx-auto max-w-4xl px-5 py-16 md:px-8 md:py-24">
        <Link
          href="/#blog"
          className="inline-flex items-center gap-2 font-ui text-sm text-[#998058] transition hover:text-[#b89c6f]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Beranda</span>
        </Link>

        <div className="mt-8 flex items-center gap-3 font-ui text-xs text-[#998058]">
          <span>{post.author}</span>
          <span className="text-white/30">•</span>
          <span className="text-[#ADADAD]">{post.published_at || "June 7, 2026"}</span>
        </div>

        <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-white md:text-5xl">
          {post.title}
        </h1>

        {post.cover_image && (
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-3xl border border-white/10 bg-[#0b0d17]">
            <Image src={post.cover_image} alt={post.title} fill className="object-cover" priority />
          </div>
        )}

        <article className="mt-10 space-y-5">{renderContent(post.content)}</article>

        <div className="mt-14 rounded-3xl border border-[#998058]/40 bg-[#998058]/10 p-8">
          <h2 className="font-heading text-2xl font-bold">Siap Bikin Bisnismu Naik Kelas?</h2>
          <p className="mt-2 text-sm text-[#ADADAD]">
            Konsultasikan strategi konten, iklan, dan website bisnis kamu bareng tim Kala Media Creative.
          </p>
          <a
            href={`https://wa.me/${s.whatsapp_number || "628881124215"}?text=${encodeURIComponent(
              "Halo Kala Media! Mau tanya strategi scale-up bisnis dong"
            )}`}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#998058] px-6 py-3 font-ui text-sm font-bold text-white hover:bg-[#b89c6f]"
          >
            <span>Ngobrol Yuk!</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </main>
      <Footer settings={s} />
    </div>
  );
}
