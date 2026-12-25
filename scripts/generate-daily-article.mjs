/**
 * Daily Auto-Blog Generator (SEO + AEO + GEO) -> Sanity CMS -> Cloudflare Deploy Hook
 * Requires Node 20+ (built-in fetch).
 *
 * Required Env Vars:
 *   GEMINI_API_KEY
 *   SANITY_PROJECT_ID (or NEXT_PUBLIC_SANITY_PROJECT_ID)
 *   SANITY_DATASET (default: production)
 *   SANITY_API_TOKEN (Editor write token)
 *
 * Optional Env Vars:
 *   AUTO_PUBLISH (default: "true"; set "false" to create as Sanity draft)
 *   CLOUDFLARE_DEPLOY_HOOK_URL (triggers Cloudflare Pages rebuild after publish)
 *   GEMINI_MODEL (default: "gemini-2.5-flash")
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const SANITY_PROJECT_ID = process.env.SANITY_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const SANITY_DATASET = process.env.SANITY_DATASET || process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const SANITY_API_TOKEN = process.env.SANITY_API_TOKEN;
const AUTO_PUBLISH = (process.env.AUTO_PUBLISH ?? 'true').toLowerCase() !== 'false';
const CLOUDFLARE_DEPLOY_HOOK_URL = process.env.CLOUDFLARE_DEPLOY_HOOK_URL;
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

function assertEnv() {
  const missing = [];
  if (!GEMINI_API_KEY) missing.push('GEMINI_API_KEY');
  if (!SANITY_PROJECT_ID) missing.push('SANITY_PROJECT_ID');
  if (!SANITY_API_TOKEN) missing.push('SANITY_API_TOKEN');
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
}

async function fetchExistingArticles() {
  const query = encodeURIComponent('*[_type == "article"]{title, "slug": slug.current, focusKeyword}');
  const url = `https://${SANITY_PROJECT_ID}.api.sanity.io/v2024-01-01/data/query/${SANITY_DATASET}?query=${query}`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${SANITY_API_TOKEN}` },
  });
  if (!res.ok) {
    throw new Error(`Sanity query failed: ${res.status} ${await res.text()}`);
  }
  const data = await res.json();
  return data.result || [];
}

function pickNextTopic(existingArticles) {
  const topicsPath = path.join(__dirname, 'content-topics.json');
  const queue = JSON.parse(fs.readFileSync(topicsPath, 'utf-8'));

  const existingText = existingArticles
    .map((a) => `${a.title || ''} ${a.focusKeyword || ''} ${a.slug || ''}`.toLowerCase())
    .join(' ');

  for (const item of queue) {
    const kw = (item.focusKeyword || '').toLowerCase();
    if (kw && !existingText.includes(kw)) {
      return item;
    }
  }

  // Fallback: let Gemini propose a fresh topic rotating across the 3 flagship products
  const products = [
    {
      category: 'Enterprise & ERP',
      relatedTemplateSlug: 'prime-erp-suite',
      coverImageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    },
    {
      category: 'Case Study',
      relatedTemplateSlug: 'car2hand',
      coverImageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
    },
    {
      category: 'Tech Architecture',
      relatedTemplateSlug: 'house4sale',
      coverImageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    },
  ];
  const pick = products[existingArticles.length % products.length];
  return {
    topic: `คิดหัวข้อบทความใหม่ที่ไม่ซ้ำกับบทความเดิม เกี่ยวกับ ${pick.category} และซอฟต์แวร์ธุรกิจไทย`,
    focusKeyword: '',
    ...pick,
  };
}

async function generateArticleWithGemini(topicItem, existingTitles) {
  const prompt = `คุณคือ Senior Tech Writer และผู้เชี่ยวชาญด้าน SEO, AEO (Answer Engine Optimization) และ GEO ของ PRIME NEXT TECH & SOLUTIONS (ผู้พัฒนาซอร์สโค้ด Prime ERP Suite, Car2Hand เว็บโชว์รูมรถมือสอง, และ House4Sale เว็บอสังหาฯ BYOS Sanity CMS)

จงเขียนบทความภาษาไทยคุณภาพสูงระดับ E-E-A-T สำหรับผู้ประกอบการและนักพัฒนาไทย
- หัวข้อเป้าหมาย: ${topicItem.topic}
- หมวดหมู่: ${topicItem.category}
- คีย์เวิร์ดหลัก: ${topicItem.focusKeyword || '(กำหนดคีย์เวิร์ดภาษาไทยที่มีคนค้นหาจริง)'}
- สินค้าที่เกี่ยวข้อง: ${topicItem.relatedTemplateSlug}
- หัวข้อที่มีอยู่แล้ว (ห้ามซ้ำ): ${existingTitles.slice(0, 30).join(' | ') || 'ยังไม่มี'}

ข้อกำหนดโครงสร้าง (ต้องตอบกลับเป็น JSON เท่านั้น):
{
  "title": "หัวข้อบทความภาษาไทยที่น่าคลิก ชัดเจน มีคีย์เวิร์ดหลัก",
  "slug": "english-kebab-case-slug-only-lowercase-a-z-0-9-and-hyphens",
  "category": "${topicItem.category}",
  "excerpt": "บทคัดย่อ 2 ประโยค ชวนอ่าน",
  "readTime": "6 นาที",
  "seoTitle": "SEO Title ไม่เกิน 60 ตัวอักษร",
  "seoDescription": "Meta Description ไม่เกิน 155 ตัวอักษร",
  "focusKeyword": "คีย์เวิร์ดหลักภาษาไทย",
  "keywords": ["คีย์เวิร์ด 1", "คีย์เวิร์ด 2", "คีย์เวิร์ด 3", "คีย์เวิร์ด 4"],
  "directAnswer": "สรุปคำตอบตรงประเด็น 40-60 คำ เพื่อให้ Google AI Overviews และ AI Search นำไปอ้างอิงได้ทันที",
  "keyTakeaways": ["ประเด็นสำคัญข้อ 1", "ประเด็นสำคัญข้อ 2", "ประเด็นสำคัญข้อ 3", "ประเด็นสำคัญข้อ 4"],
  "faqs": [
    { "question": "คำถามที่คนไทยมักค้นหาข้อ 1", "answer": "คำตอบที่ชัดเจนและมีประโยชน์" },
    { "question": "คำถามที่คนไทยมักค้นหาข้อ 2", "answer": "คำตอบที่ชัดเจนและมีประโยชน์" },
    { "question": "คำถามที่คนไทยมักค้นหาข้อ 3", "answer": "คำตอบที่ชัดเจนและมีประโยชน์" }
  ],
  "bodyMarkdown": "เนื้อหาบทความแบบ Markdown ความยาว 900-1400 คำ แบ่งหัวข้อด้วย ## และ ### มีรายการแบบ - หรือ 1. 2. 3. อ้างอิงบริบทธุรกิจไทยจริง ให้ความรู้เชิงลึกที่ใช้ได้จริง ไม่เขียนน้ำท่วมทุ่ง"
}`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.7,
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!res.ok) {
    throw new Error(`Gemini API failed: ${res.status} ${await res.text()}`);
  }

  const data = await res.json();
  const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) {
    throw new Error('Gemini returned empty response');
  }

  const parsed = JSON.parse(rawText);
  // Quality gate & sanitization
  const cleanSlug = String(parsed.slug || '')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/(^-|-$)/g, '');

  if (!parsed.title || !cleanSlug || !parsed.bodyMarkdown || !Array.isArray(parsed.faqs) || parsed.faqs.length < 2) {
    throw new Error('Generated article failed quality gate validation');
  }

  return {
    ...parsed,
    slug: cleanSlug,
    relatedTemplateSlug: topicItem.relatedTemplateSlug,
    coverImageUrl: topicItem.coverImageUrl,
  };
}

async function publishToSanity(article) {
  const docId = `${AUTO_PUBLISH ? '' : 'drafts.'}article-${article.slug}`;
  const doc = {
    _id: docId,
    _type: 'article',
    title: article.title,
    slug: { _type: 'slug', current: article.slug },
    category: article.category,
    excerpt: article.excerpt,
    readTime: article.readTime || '6 นาที',
    publishedAt: new Date().toISOString(),
    coverImageUrl: article.coverImageUrl,
    authorName: 'ทีมวิศวกรซอฟต์แวร์ PRIME NEXT TECH',
    relatedTemplateSlug: article.relatedTemplateSlug,
    seoTitle: article.seoTitle,
    seoDescription: article.seoDescription,
    focusKeyword: article.focusKeyword,
    keywords: article.keywords || [],
    directAnswer: article.directAnswer,
    keyTakeaways: article.keyTakeaways || [],
    faqs: (article.faqs || []).map((f, idx) => ({
      _key: `faq-${idx}`,
      question: f.question,
      answer: f.answer,
    })),
    bodyMarkdown: article.bodyMarkdown,
  };

  const url = `https://${SANITY_PROJECT_ID}.api.sanity.io/v2024-01-01/data/mutate/${SANITY_DATASET}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${SANITY_API_TOKEN}`,
    },
    body: JSON.stringify({
      mutations: [{ createOrReplace: doc }],
    }),
  });

  if (!res.ok) {
    throw new Error(`Sanity mutate failed: ${res.status} ${await res.text()}`);
  }
  return docId;
}

async function triggerCloudflareDeploy() {
  if (!CLOUDFLARE_DEPLOY_HOOK_URL) {
    console.log('CLOUDFLARE_DEPLOY_HOOK_URL not set; skipping rebuild trigger.');
    return;
  }
  const res = await fetch(CLOUDFLARE_DEPLOY_HOOK_URL, { method: 'POST' });
  if (!res.ok) {
    throw new Error(`Cloudflare deploy hook failed: ${res.status} ${await res.text()}`);
  }
  console.log('Triggered Cloudflare Pages rebuild successfully.');
}

async function main() {
  assertEnv();
  console.log('Fetching existing articles from Sanity...');
  const existing = await fetchExistingArticles();
  const existingTitles = existing.map((a) => a.title).filter(Boolean);

  const topicItem = pickNextTopic(existing);
  console.log(`Selected topic: ${topicItem.topic}`);

  console.log(`Generating SEO/AEO/GEO article with ${GEMINI_MODEL}...`);
  const article = await generateArticleWithGemini(topicItem, existingTitles);

  console.log(`Saving to Sanity (${AUTO_PUBLISH ? 'PUBLISHED' : 'DRAFT'}): ${article.slug}`);
  const docId = await publishToSanity(article);
  console.log(`Saved document: ${docId}`);

  if (AUTO_PUBLISH) {
    await triggerCloudflareDeploy();
  }
  console.log('Done!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
