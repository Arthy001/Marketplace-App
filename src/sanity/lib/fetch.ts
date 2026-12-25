import { client } from './client';
import {
  TEMPLATES_QUERY,
  TEMPLATE_BY_SLUG_QUERY,
  FAQS_QUERY,
  ARTICLES_QUERY,
  ARTICLE_BY_SLUG_QUERY,
} from './queries';
import { TEMPLATES_DATA } from '@/lib/data/templates';
import { Article, Template } from '@/types';

export async function getTemplates(): Promise<Template[]> {
  try {
    const sanityTemplates = await client.fetch<Template[]>(
      TEMPLATES_QUERY,
      {},
      { next: { revalidate: 60 } } // Revalidate cache every 60 seconds
    );

    if (sanityTemplates && sanityTemplates.length > 0) {
      return sanityTemplates;
    }
  } catch (error) {
    console.warn('Sanity fetch failed or not configured, using local fallback data:', error);
  }

  return TEMPLATES_DATA;
}

export async function getTemplateBySlug(slug: string): Promise<Template | undefined> {
  try {
    const sanityTemplate = await client.fetch<Template | null>(
      TEMPLATE_BY_SLUG_QUERY,
      { slug },
      { next: { revalidate: 60 } }
    );

    if (sanityTemplate && sanityTemplate.slug) {
      return sanityTemplate;
    }
  } catch (error) {
    console.warn(`Sanity fetch for slug "${slug}" failed, using local fallback data:`, error);
  }

  return TEMPLATES_DATA.find((t) => t.slug === slug);
}

export async function getFaqs() {
  const defaultFaqs = [
    {
      q: 'เมื่อซื้อแล้ว จะได้รับไฟล์อะไรบ้าง?',
      a: 'คุณจะได้รับ Uncompiled TypeScript Source Code ทั้งหมด, ไฟล์ Database Schema (.sql) และชุดข้อมูลจำลองสำหรับ Supabase, ระบบสลับภาษา (TH/EN), และเอกสารคู่มือการติดตั้ง (README & Setup Guide) แบบละเอียด'
    },
    {
      q: 'Car2Hand สามารถรันแบบ Offline โดยไม่เชื่อมต่อ Supabase ได้ไหม?',
      a: 'ได้แน่นอนครับ ตัวแอปมีระบบ Fallback ในตัวที่จำลองข้อมูลรถยนต์จริง 28 คัน ทำให้สามารถเปิดทดลองรัน, ค้นหา, กรองรถ EV, คำนวณสินเชื่อ, และทดลองจองได้ทันทีโดยไม่ต้องตั้งค่าฐานข้อมูลในครั้งแรก'
    },
    {
      q: 'สามารถนำไปรับงานทำให้ลูกค้า หรือปรับแต่งขายต่อได้หรือไม่?',
      a: 'ได้ 100% ครับ ทั้ง Standard License (1 ลูกค้า/1 เว็บไซต์) และ Extended License (ไม่จำกัดโปรเจกต์) อนุญาตให้นำไปพัฒนาต่อยอดและส่งมอบงานให้ลูกค้าได้อย่างถูกต้องตามกฎหมาย'
    },
    {
      q: 'วิธีการส่งมอบซอร์สโค้ดและการชำระเงินเป็นอย่างไร?',
      a: 'รองรับการโอนผ่านบัญชีธนาคาร / พร้อมเพย์ (PromptPay) หลังจากยืนยัน ทีมงานจะส่งมอบ GitHub Access หรือส่งไฟล์ ZIP ให้ดาวน์โหลดทันทีภายใน 15-30 นาทีครับ'
    }
  ];

  try {
    const sanityFaqs = await client.fetch<{ _id: string; question: string; answer: string }[]>(
      FAQS_QUERY,
      {},
      { next: { revalidate: 60 } }
    );

    if (sanityFaqs && sanityFaqs.length > 0) {
      return sanityFaqs.map((f) => ({ q: f.question, a: f.answer }));
    }
  } catch {
    // fallback
  }

  return defaultFaqs;
}

export const FALLBACK_ARTICLES: Article[] = [
  {
    id: 'fallback-1',
    slug: 'how-to-choose-erp-for-sme',
    title: 'เจาะลึกการเลือกระบบ ERP สำหรับธุรกิจ SME: ซื้อสำเร็จรูป VS ซื้อซอร์สโค้ด แบบไหนคุ้มกว่า?',
    category: 'Enterprise & ERP',
    excerpt:
      'เปรียบเทียบข้อดี-ข้อจำกัด ค่าใช้จ่ายแฝง และระยะเวลาคืนทุน (ROI) ระหว่างการเช่าระบบ ERP รายเดือนกับการเป็นเจ้าของซอร์สโค้ดที่ปรับแต่งได้เอง',
    readTime: '6 นาที',
    publishedAt: '2026-11-05T02:00:00.000Z',
    coverImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    authorName: 'ทีมวิศวกรซอฟต์แวร์ PRIME NEXT TECH',
    relatedTemplateSlug: 'prime-erp-suite',
    seoTitle: 'วิธีเลือกระบบ ERP สำหรับ SME ไทย: เช่ารายเดือน vs ซื้อซอร์สโค้ด',
    seoDescription: 'เปรียบเทียบระบบ ERP สำหรับธุรกิจ SME ไทย ครบทั้ง POS, คลังสินค้าหลายสาขา, ภาษี, และ CRM พร้อมแนวทางลดต้นทุนระยะยาว',
    focusKeyword: 'ระบบ ERP สำหรับ SME',
    keywords: ['ระบบ ERP ไทย', 'POS คลังสินค้า', 'ซอร์สโค้ด ERP', 'Prime ERP Suite'],
    directAnswer:
      'สำหรับธุรกิจ SME ที่มีหลายสาขาหรือมีขั้นตอนการทำงานเฉพาะตัว การเลือกใช้ซอร์สโค้ด ERP ที่เป็นเจ้าของเองจะช่วยประหยัดค่ารายเดือนต่อผู้ใช้ (Per-Seat Fee) ในระยะยาวได้ 50-70% และสามารถปรับแต่งฟีเจอร์ เช่น ใบเสนอราคา A4, ภาษีไทย และ CRM ให้เข้ากับองค์กรได้ 100%',
    keyTakeaways: [
      'ระบบ ERP แบบเช่ารายเดือนมักมีค่าใช้จ่ายแฝงเมื่อเพิ่มจำนวนพนักงานหรือสาขา',
      'การเป็นเจ้าของซอร์สโค้ด (One-time License) ช่วยให้ควบคุมข้อมูลและฐานข้อมูลได้ 100%',
      'ระบบ ERP ยุคใหม่ควรเชื่อม POS, สต็อกหลายคลัง, บัญชีภาษี และ CRM ไว้ในที่เดียว',
    ],
    faqs: [
      {
        question: 'ธุรกิจขนาดเล็กควรเริ่มใช้ระบบ ERP เมื่อไหร่?',
        answer: 'ควรเริ่มเมื่อเริ่มมีสินค้ามากกว่า 100 รายการ มีหน้าร้านมากกว่า 1 จุด หรือเริ่มเกิดปัญหาสต็อกไม่ตรงกับยอดขายและบัญชี',
      },
      {
        question: 'ซื้อซอร์สโค้ด ERP ไปติดตั้งเองต้องใช้งบ Server เดือนละเท่าไหร่?',
        answer: 'สามารถติดตั้งบน VPS หรือ Oracle Cloud / Cloudflare ได้ด้วยงบประมาณเริ่มต้นเพียง 300-1,500 บาทต่อเดือนเท่านั้น',
      },
    ],
    bodyMarkdown: `## ทำไมธุรกิจ SME ไทยถึงต้องวางระบบ ERP ตั้งแต่วันนี้

เมื่อธุรกิจเติบโตขึ้น การใช้ Excel หรือโปรแกรมแยกส่วนระหว่างหน้าร้าน POS, คลังสินค้า และบัญชี มักทำให้เกิดปัญหาข้อมูลไม่ตรงกัน สต็อกขาด-เกิน และเสียเวลาทำรายงานปลายเดือน

## เปรียบเทียบ: เช่า ERP รายเดือน vs เป็นเจ้าของซอร์สโค้ด

- **แบบเช่ารายเดือน (SaaS):** เริ่มต้นง่าย แต่เมื่อเพิ่มพนักงาน เพิ่มคลังสินค้า หรืออยากปรับแบบฟอร์มใบกำกับภาษี/ใบเสนอราคา มักทำไม่ได้หรือมีค่าใช้จ่ายสูงขึ้นทุกปี
- **แบบเป็นเจ้าของซอร์สโค้ด (Source Code License):** จ่ายครั้งเดียว ติดตั้งบน Server ขององค์กรเอง ไม่จำกัดจำนวนผู้ใช้ และปรับแต่งโมดูลได้อิสระ

## ฟีเจอร์หลักที่ระบบ ERP สำหรับธุรกิจไทยต้องมี

1. **Smart POS & Shifts** — เปิด-ปิดกะเงินสด พิมพ์ใบเสร็จ และตัดสต็อกเรียลไทม์
2. **Multi-Warehouse Inventory** — โอนย้ายสินค้าระหว่างสาขา และแจ้งเตือนสต็อกต่ำ
3. **Quotations & Tax Invoices** — ออกใบเสนอราคา A4 และเอกสารภาษีตามเกณฑ์สรรพากร
4. **CRM & Field Service** — ติดตามดีลลูกค้า โปรเจกต์ติดตั้ง และงานซ่อมบำรุง`,
  },
  {
    id: 'fallback-2',
    slug: 'car-marketplace-architecture-deep-dive',
    title: 'สถาปัตยกรรมเว็บไซต์โชว์รูมรถมือสอง (Car2Hand) ที่รองรับการค้นหาและระบบหลังบ้าน RBAC',
    category: 'Case Study',
    excerpt:
      'เจาะลึกการออกแบบเว็บไซต์เต็นท์รถมือสองด้วย Next.js 16, Prisma ORM และ PostgreSQL พร้อมระบบคำนวณค่างวดและสิทธิ์พนักงาน 3 ระดับ',
    readTime: '5 นาที',
    publishedAt: '2026-10-28T02:00:00.000Z',
    coverImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
    authorName: 'ทีมวิศวกรซอฟต์แวร์ PRIME NEXT TECH',
    relatedTemplateSlug: 'car2hand',
    seoTitle: 'สร้างเว็บโชว์รูมรถมือสองด้วย Next.js + PostgreSQL และระบบ RBAC',
    seoDescription: 'แนวทางการพัฒนาแพลตฟอร์มขายรถมือสอง พร้อมระบบสถานะรถ, นัดหมายทดลองขับ, คำนวณค่างวด และระบบหลังบ้านแยกสิทธิ์พนักงาน',
    focusKeyword: 'เว็บไซต์โชว์รูมรถมือสอง',
    keywords: ['เว็บเต็นท์รถมือสอง', 'Car2Hand', 'Next.js Prisma PostgreSQL'],
    directAnswer:
      'เว็บไซต์โชว์รูมรถมือสองที่ปิดการขายได้ดีต้องมี 4 องค์ประกอบหลักคือ ตัวกรองรถที่รวดเร็ว (รุ่น/ปี/EV/ราคา), เครื่องคำนวณค่างวดแบบเรียลไทม์, ระบบสถานะรถ (พร้อมจำหน่าย/ติดจอง/ขายแล้ว) และระบบหลังบ้านแบ่งสิทธิ์ Owner, Sales, Staff',
    keyTakeaways: [
      'การใช้ PostgreSQL + Prisma ORM ช่วยให้จัดการสต็อกรถและคิวนัดหมายได้อย่างแม่นยำ',
      'ระบบ RBAC แยกสิทธิ์ Owner, Sales และ Staff ลดความผิดพลาดในการแก้ไขราคาและข้อมูลรถ',
      'ปุ่มติดต่อด่วน LINE OA และฟอร์มนัดดูรถช่วยเพิ่มอัตราการทักของลูกค้าได้ชัดเจน',
    ],
    faqs: [
      {
        question: 'เว็บไซต์เต็นท์รถจำเป็นต้องมีระบบคำนวณค่างวดหรือไม่?',
        answer: 'จำเป็นมากครับ เพราะลูกค้าส่วนใหญ่ตัดสินใจจากค่างวดต่อเดือน การมีเครื่องคำนวณบนหน้าเว็บช่วยให้ลูกค้าประเมินงบประมาณและทักนัดดูรถได้เร็วขึ้น',
      },
    ],
    bodyMarkdown: `## โจทย์สำคัญของธุรกิจเต็นท์รถมือสองยุคดิจิทัล

ลูกค้าที่ค้นหารถมือสองบน Google ต้องการเห็นข้อมูลครบถ้วนตั้งแต่ครั้งแรก ทั้งราคา เงินดาวน์ ค่างวดต่อเดือน สภาพรถ และสถานะว่าคันนั้นยังว่างอยู่หรือไม่

## โครงสร้างระบบที่แนะนำ

- **Frontend:** Next.js App Router + Tailwind CSS โหลดไว รองรับ SEO และเปิดดูบนมือถือได้ลื่นไหล
- **Database:** PostgreSQL + Prisma ORM แยกตาราง Cars, Bookings, Users และ CompanySettings
- **Backoffice RBAC:** แยกสิทธิ์ชัดเจนระหว่างเจ้าของโชว์รูม ฝ่ายขาย และทีมอัปเดตสต็อก`,
  },
  {
    id: 'fallback-3',
    slug: 'real-estate-byos-sanity-cms-guide',
    title: 'ทำไมเว็บอสังหาฯ ยุคใหม่ถึงนิยมสถาปัตยกรรม BYOS (Bring Your Own Sanity) บน Cloudflare Edge',
    category: 'Tech Architecture',
    excerpt:
      'ทำความรู้จักแนวคิด BYOS สำหรับเว็บไซต์นายหน้าและโครงการอสังหาริมทรัพย์ ที่ช่วยให้เจ้าของเว็บเป็นเจ้าของข้อมูล 100% พร้อม Deploy ฟรีบน Cloudflare',
    readTime: '5 นาที',
    publishedAt: '2026-10-15T02:00:00.000Z',
    coverImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    authorName: 'ทีมวิศวกรซอฟต์แวร์ PRIME NEXT TECH',
    relatedTemplateSlug: 'house4sale',
    seoTitle: 'สร้างเว็บอสังหาริมทรัพย์ด้วย Sanity CMS และ Cloudflare Workers (BYOS)',
    seoDescription: 'แนวทางการสร้างเว็บซื้อขายบ้านและคอนโดด้วย Next.js, Sanity CMS และ Google OAuth พร้อมหน้าแชร์ลิงก์รายหลังและระบบ Contact Us',
    focusKeyword: 'เว็บไซต์อสังหาริมทรัพย์ Sanity CMS',
    keywords: ['เว็บขายบ้าน', 'House4Sale', 'Sanity CMS', 'Cloudflare OpenNext'],
    directAnswer:
      'สถาปัตยกรรม BYOS (Bring Your Own Sanity) ช่วยให้เอเจนซี่อสังหาริมทรัพย์สามารถเชื่อมต่อฐานข้อมูล Sanity ของตนเองได้ทันทีโดยไม่ต้องจ้างเขียนระบบหลังบ้านใหม่ ประหยัดค่าโฮสติ้งด้วย Cloudflare Workers และรองรับการลงประกาศ/อัปโหลดรูปภาพได้ทันที',
    keyTakeaways: [
      'เจ้าของเว็บควบคุมข้อมูลบ้านและรูปภาพใน Sanity Project ของตนเองได้ 100%',
      'แยก URL หน้าบ้านรายหลัง (/properties/[slug]) ช่วยให้แชร์ลง Facebook และ LINE ได้สะดวก',
      'ตั้งค่าข้อมูลบริษัทและอีเมลรับเรื่อง Contact Us ได้จากหน้าเว็บโดยไม่ต้องแก้โค้ด',
    ],
    faqs: [
      {
        question: 'Sanity CMS มีค่าใช้จ่ายรายเดือนหรือไม่?',
        answer: 'Sanity มีแพ็กเกจ Free Tier ที่รองรับรายการอสังหาริมทรัพย์และรูปภาพได้จำนวนมาก เพียงพอสำหรับเอเจนซี่และธุรกิจเริ่มต้นโดยไม่มีค่าใช้จ่ายรายเดือน',
      },
    ],
    bodyMarkdown: `## จุดเด่นของแนวคิด BYOS สำหรับเว็บไซต์อสังหาริมทรัพย์

BYOS (Bring Your Own Sanity) ทำให้เทมเพลตเว็บอสังหาริมทรัพย์สามารถนำไปใช้งานได้ทันที เพียงกรอก Sanity Project ID และ API Token ก็พร้อมจัดการประกาศซื้อ-ขาย-เช่า และอัปโหลดรูปภาพขึ้น Sanity Assets ได้เลย

## ฟีเจอร์ที่ช่วยปิดการขายได้จริง

1. **หน้าแยกรายหลัง (\`/properties/[slug]\`)** พร้อมปุ่มแชร์ Facebook, LINE และ X
2. **ระบบ Contact Us ในตัว** ส่งข้อความจากลูกค้าเข้าอีเมลบริษัททันที
3. **Google OAuth Login** ช่วยให้ทีมนายหน้าล็อกอินเข้ามาเพิ่ม/แก้ไขประกาศของตนเองได้อย่างปลอดภัย`,
  },
];

export async function getArticles(): Promise<Article[]> {
  try {
    const sanityArticles = await client.fetch<Article[]>(
      ARTICLES_QUERY,
      {},
      { next: { revalidate: 60 } }
    );

    if (sanityArticles && sanityArticles.length > 0) {
      return sanityArticles;
    }
  } catch (error) {
    console.warn('Sanity articles fetch failed, using fallback articles:', error);
  }

  return FALLBACK_ARTICLES;
}

export async function getArticleBySlug(slug: string): Promise<Article | undefined> {
  try {
    const sanityArticle = await client.fetch<Article | null>(
      ARTICLE_BY_SLUG_QUERY,
      { slug },
      { next: { revalidate: 60 } }
    );

    if (sanityArticle && sanityArticle.slug) {
      return sanityArticle;
    }
  } catch (error) {
    console.warn(`Sanity article fetch for slug "${slug}" failed, using fallback:`, error);
  }

  return FALLBACK_ARTICLES.find((a) => a.slug === slug);
}
