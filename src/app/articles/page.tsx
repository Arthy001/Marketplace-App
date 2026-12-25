import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getArticles } from '@/sanity/lib/fetch';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ArrowUpRight, BookOpen, Calendar, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'บทความเทคโนโลยี ERP, Next.js และธุรกิจดิจิทัล | PRIME NEXT TECH',
  description:
    'คลังความรู้ด้านระบบ ERP, เว็บไซต์โชว์รูมรถมือสอง, แพลตฟอร์มอสังหาริมทรัพย์ BYOS และสถาปัตยกรรมซอฟต์แวร์ระดับโปรดักชัน',
  alternates: {
    canonical: 'https://primenexttech.solutions/articles',
  },
};

function formatThaiDate(isoDate?: string) {
  if (!isoDate) return '';
  try {
    return new Intl.DateTimeFormat('th-TH', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(isoDate));
  } catch {
    return isoDate;
  }
}

export default async function ArticlesIndexPage() {
  const articles = await getArticles();

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-[#090a0f] text-zinc-900 dark:text-zinc-100 font-sans transition-colors">
      <Navbar />

      <main className="flex-1 py-16">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-xs font-mono font-medium">
              <BookOpen className="w-3.5 h-3.5" />
              <span>PRIME NEXT TECH INSIGHTS</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
              บทความและคลังความรู้ด้านเทคโนโลยี
            </h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              เจาะลึกการวางระบบ ERP, แพลตฟอร์ม Marketplace, SEO/AEO และสถาปัตยกรรม Next.js ระดับโปรดักชัน
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.map((article) => (
              <Link
                key={article.id}
                href={`/articles/${article.slug}`}
                className="p-6 rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#0f111a] hover:border-zinc-400 dark:hover:border-zinc-700 transition-all flex flex-col justify-between group shadow-2xs"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
                    <span className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300">
                      {article.category}
                    </span>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{article.readTime || '5 นาที'}</span>
                    </div>
                  </div>

                  <h2 className="text-base font-bold text-zinc-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug">
                    {article.title}
                  </h2>

                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-zinc-100 dark:border-white/[0.04] flex items-center justify-between text-xs font-medium">
                  <div className="flex items-center gap-1.5 text-zinc-500 text-[11px]">
                    <Calendar className="w-3 h-3" />
                    <span>{formatThaiDate(article.publishedAt)}</span>
                  </div>
                  <span className="text-zinc-900 dark:text-white group-hover:translate-x-1 transition-transform inline-flex items-center gap-1 font-semibold text-xs">
                    <span>อ่านต่อ</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
