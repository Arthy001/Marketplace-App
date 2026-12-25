import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getArticles, getArticleBySlug, getTemplateBySlug } from '@/sanity/lib/fetch';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ArrowLeft, ArrowUpRight, Calendar, Clock, Sparkles, CheckCircle2, HelpCircle } from 'lucide-react';

const SITE_URL = 'https://primenexttech.solutions';

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) {
    return { title: 'ไม่พบบทความ | PRIME NEXT TECH' };
  }

  const title = article.seoTitle || `${article.title} | PRIME NEXT TECH`;
  const description = article.seoDescription || article.excerpt;
  const canonicalUrl = `${SITE_URL}/articles/${article.slug}`;

  return {
    title,
    description,
    keywords: article.keywords,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: 'article',
      publishedTime: article.publishedAt,
      images: article.coverImage ? [{ url: article.coverImage, alt: article.title }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: article.coverImage ? [article.coverImage] : undefined,
    },
  };
}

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

function renderMarkdownBlocks(markdown: string) {
  return markdown
    .split(/\n\n+/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block, index) => {
      if (block.startsWith('### ')) {
        return (
          <h3 key={index} className="text-lg font-bold text-zinc-900 dark:text-white pt-4">
            {block.replace(/^###\s+/, '')}
          </h3>
        );
      }
      if (block.startsWith('## ')) {
        return (
          <h2 key={index} className="text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white pt-6">
            {block.replace(/^##\s+/, '')}
          </h2>
        );
      }
      if (block.startsWith('- ') || /^\d+\.\s/.test(block)) {
        const lines = block.split('\n').filter(Boolean);
        return (
          <ul key={index} className="space-y-2 pl-5 list-disc text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
            {lines.map((line, i) => (
              <li key={i}>{line.replace(/^(-|\d+\.)\s+/, '').replace(/\*\*/g, '')}</li>
            ))}
          </ul>
        );
      }
      return (
        <p key={index} className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
          {block.replace(/\*\*/g, '')}
        </p>
      );
    });
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const relatedTemplate = article.relatedTemplateSlug
    ? await getTemplateBySlug(article.relatedTemplateSlug)
    : undefined;

  const articleUrl = `${SITE_URL}/articles/${article.slug}`;

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: article.title,
    description: article.seoDescription || article.excerpt,
    image: article.coverImage,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    author: {
      '@type': 'Organization',
      name: article.authorName || 'PRIME NEXT TECH & SOLUTIONS',
    },
    publisher: {
      '@type': 'Organization',
      name: 'PRIME NEXT TECH & SOLUTIONS',
      url: SITE_URL,
    },
    mainEntityOfPage: articleUrl,
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Articles', item: `${SITE_URL}/articles` },
      { '@type': 'ListItem', position: 3, name: article.title, item: articleUrl },
    ],
  };

  const faqJsonLd =
    article.faqs && article.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: article.faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.answer,
            },
          })),
        }
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-[#090a0f] text-zinc-900 dark:text-zinc-100 font-sans transition-colors">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}

      <Navbar />

      <main className="flex-1 py-12 sm:py-16">
        <article className="max-w-3xl mx-auto px-5 sm:px-8 space-y-8">
          <Link
            href="/articles"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>กลับหน้ารวมบทความ</span>
          </Link>

          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-500">
              <span className="px-2.5 py-0.5 rounded bg-zinc-200/80 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {formatThaiDate(article.publishedAt)}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {article.readTime || '5 นาที'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-tight">
              {article.title}
            </h1>

            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {article.excerpt}
            </p>
          </header>

          {article.coverImage && (
            <div className="rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/[0.08] bg-zinc-100 dark:bg-zinc-900">
              <img src={article.coverImage} alt={article.title} className="w-full h-64 sm:h-96 object-cover" />
            </div>
          )}

          {/* AEO / GEO Direct Answer Box */}
          {article.directAnswer && (
            <section className="p-5 sm:p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400 uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Quick Answer / สรุปคำตอบด่วน</span>
              </div>
              <p className="text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">
                {article.directAnswer}
              </p>
            </section>
          )}

          {/* Key Takeaways */}
          {article.keyTakeaways && article.keyTakeaways.length > 0 && (
            <section className="p-5 sm:p-6 rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#0f111a] space-y-3">
              <h2 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wide">
                ประเด็นสำคัญที่ควรรู้ (Key Takeaways)
              </h2>
              <ul className="space-y-2">
                {article.keyTakeaways.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Main Body */}
          <div className="space-y-4">
            {article.bodyMarkdown
              ? renderMarkdownBlocks(article.bodyMarkdown)
              : article.content?.map((block, idx) => {
                  const text = block.children?.map((c) => c.text || '').join('') || '';
                  if (!text) return null;
                  if (block.style === 'h2') {
                    return (
                      <h2 key={idx} className="text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white pt-6">
                        {text}
                      </h2>
                    );
                  }
                  if (block.style === 'h3') {
                    return (
                      <h3 key={idx} className="text-lg font-bold text-zinc-900 dark:text-white pt-4">
                        {text}
                      </h3>
                    );
                  }
                  return (
                    <p key={idx} className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {text}
                    </p>
                  );
                })}
          </div>

          {/* AEO FAQ Section */}
          {article.faqs && article.faqs.length > 0 && (
            <section className="pt-6 border-t border-zinc-200 dark:border-white/[0.08] space-y-4">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-emerald-500" />
                <h2 className="text-xl font-extrabold text-zinc-900 dark:text-white">
                  คำถามที่พบบ่อย (FAQ)
                </h2>
              </div>
              <div className="space-y-3">
                {article.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#0f111a] space-y-2"
                  >
                    <h3 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white">
                      {faq.question}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Related Product CTA Card */}
          {relatedTemplate && (
            <section className="p-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 space-y-3">
              <div className="text-xs font-mono uppercase text-emerald-700 dark:text-emerald-400 font-bold">
                โซลูชันพร้อมใช้งานจาก PRIME NEXT TECH
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white">
                {relatedTemplate.title}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                {relatedTemplate.tagline}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href={`/templates/${relatedTemplate.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  <span>ดูรายละเอียดและราคา License</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                {relatedTemplate.demoUrl && (
                  <a
                    href={relatedTemplate.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:border-zinc-900 dark:hover:border-white transition-colors"
                  >
                    <span>ทดลองเล่น Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </section>
          )}
        </article>
      </main>

      <Footer />
    </div>
  );
}
