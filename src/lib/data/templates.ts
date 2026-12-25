import { Template } from '@/types';

export const TEMPLATES_DATA: Template[] = [
  {
    id: 'prime-erp-suite',
    slug: 'prime-erp-suite',
    title: 'Prime ERP Suite - Enterprise Resource Planning & Smart POS',
    tagline: 'ระบบบริหารจัดการองค์กร ซัพพลายเชน การผลิต และหน้าร้าน POS แบบครบวงจร',
    description: 'แพลตฟอร์ม ERP ระดับองค์กรที่เชื่อมโยงงานขายหน้าร้าน (Smart POS), คลังสินค้าหลายสาขา (Multi-Warehouse), งานจัดซื้อ, การวางแผนผลิต (MRP & BOM), บัญชีภาษีตามเกณฑ์สรรพากร และระบบบุคคล HR ในระบบเดียว',
    detailedDescription: `Prime ERP Suite เป็นโซลูชันระบบบริหารจัดการองค์กรระดับโปรดักชันที่พัฒนาด้วย Next.js 15 (App Router), TypeScript, Tailwind CSS และระบบฐานข้อมูล Real-time ออกแบบมาเพื่อธุรกิจไทยที่ต้องการลดความซ้ำซ้อนของข้อมูล และเชื่อมต่อทุกแผนกเข้าด้วยกันอย่างแม่นยำ

โครงสร้างระบบถูกออกแบบให้รองรับสเกลระดับ Enterprise ทั้งระบบคลังสินค้าหลายสาขา (Multi-Warehouse, Goods Receipts, Cycle Count), ระบบแคชเชียร์หน้าร้าน (POS Shifts & Cash Drawer), ระบบวางแผนการผลิต (MRP, Work Orders, Bill of Materials - BOM), ระบบบัญชีครบวงจร (งบดุล, กระแสเงินสด, ภาษีหัก ณ ที่จ่าย, ใบกำกับภาษี) และระบบบริหารงานบุคคล (Attendance, Leaves, Payroll)`,
    category: 'saas-booking',
    categoryLabel: 'SaaS & Enterprise Solutions',
    priceStandardTHB: 39000,
    priceStandardUSD: 1190,
    priceExtendedTHB: 79900,
    priceExtendedUSD: 2390,
    status: 'available',
    isFeatured: true,
    isNew: true,
    version: '2.4.0 (Enterprise)',
    framework: 'Next.js 15 + React 19 + TypeScript',
    rating: 5.0,
    reviewsCount: 19,
    salesCount: 12,
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80'
    ],
    demoUrl: 'https://erp.primenexttech.solutions',
    keyFeatures: [
      '🏪 Smart POS & Shifts: ระบบแคชเชียร์หน้าร้าน คุมกะเงินสด พิมพ์ใบเสร็จ/บาร์โค้ด และรองรับ Online Orders',
      '📦 Multi-Warehouse Inventory: คลังสินค้าหลายสาขา, โอนย้ายสต็อก, ปรับยอด, ตรวจนับ Cycle Count และแจ้งเตือนสต็อกต่ำ/หมดอายุ',
      '🏭 Manufacturing & MRP: วางแผนความต้องการวัสดุ, สูตรการผลิต (BOM), ใบสั่งผลิต (Work Orders) และบันทึกของเสีย (Scrap)',
      '📑 Complete Accounting Hub: งบดุล, งบทดลอง, กระแสเงินสด, ภาษีหัก ณ ที่จ่าย และใบกำกับภาษีเต็มรูป',
      '👥 HRM & Payroll: บันทึกเวลาทำงาน (Attendance), จัดการวันลา (Leaves) และระบบคำนวณเงินเดือนพนักงาน',
      '📊 Real-time Executive Dashboard: กราฟวิเคราะห์รายรับ-รายจ่าย สรุปกำไรขาดทุน (P&L) แบบเรียลไทม์',
      '🔒 Enterprise Security & RBAC: กำหนดสิทธิ์การเข้าถึงเมนูตามตำแหน่งพนักงานอย่างละเอียด',
      '🛠️ Universal CRM & Field Service: ระบบติดตามโปรเจกต์ งานบริการภาคสนาม และตั๋วแจ้งซ่อมบำรุง (Maintenance Tickets)',
      '📄 Corporate A4 Quotations: ระบบออกใบเสนอราคา A4 รองรับการตั้งค่าภาษีสาขาและโหมดพิมพ์ประหยัดหมึก'
    ],
    techStack: [
      { name: 'Next.js 15', category: 'Frontend', badgeColor: 'bg-black text-white' },
      { name: 'React 19', category: 'Frontend', badgeColor: 'bg-cyan-900/60 text-cyan-300' },
      { name: 'TypeScript', category: 'Frontend', badgeColor: 'bg-blue-900/60 text-blue-300' },
      { name: 'Tailwind CSS', category: 'Styling', badgeColor: 'bg-teal-900/60 text-teal-300' },
      { name: 'PostgreSQL / Supabase', category: 'Database', badgeColor: 'bg-emerald-900/60 text-emerald-300' },
      { name: 'Recharts Analytics', category: 'Frontend', badgeColor: 'bg-amber-900/60 text-amber-300' }
    ],
    includedItems: [
      'Full Clean Source Code (Next.js 15 + React 19 + TypeScript)',
      'Complete Production Database Schema & Migration SQL',
      'Architecture Design & Enterprise Deployment Guide',
      'Single Organization Commercial License Protection',
      'Free Minor Version Updates'
    ],
    databaseSchemaInfo: [
      'Core Tables: Users, Roles, Permissions, Stores, Warehouses, Billers',
      'Inventory: Products, Categories, Brands, Units, Variants, Stock, Cycle Counts, Goods Receipts',
      'Sales & POS: POS Shifts, Orders, Sales Transactions, Quotations, Invoices, Billing Notes, AR Aging',
      'Purchasing: Suppliers, Purchase Orders, Goods Received, Purchase Returns',
      'Manufacturing: MRP Plans, Work Orders, Bill of Materials (BOM), Scrap & Recycling',
      'Accounting: General Ledger, Balance Sheet, Cash Flow, Withholding Tax (ภ.ง.ด.), Tax Invoices',
      'HRM: Employees, Departments, Attendance Logs, Leave Requests, Payroll Slips'
    ],
    requirements: [
      'Node.js 18.17+ or 20+ LTS / Node 22',
      'PostgreSQL 14+ / Supabase or MySQL 8.0+',
      'Modern Browser with JavaScript enabled'
    ],
    lastUpdated: 'มีนาคม 2026'
  },
  {
    id: 'car2hand',
    slug: 'car2hand',
    title: 'Car2Hand - Certified Used Car Showroom & Marketplace Platform',
    tagline: 'ระบบเว็บไซต์โชว์รูมและเต็นท์รถมือสองระดับพรีเมียม พร้อมระบบจัดการหลังบ้าน (Backoffice) และสิทธิ์พนักงาน (RBAC)',
    description: 'แพลตฟอร์มเว็บไซต์สำหรับเต็นท์รถมือสองและโชว์รูมรถยนต์ระดับพรีเมียม มีระบบสถานะรถยนต์ (พร้อมจำหน่าย/ติดจอง/ขายแล้ว), นัดหมายทดลองขับ, คำนวณค่างวดสินเชื่อ, ระบบหลังบ้านจัดการสต็อกพร้อมอัปโหลดรูปภาพ และระบบกำหนดสิทธิ์การทำงาน 3 ระดับ (Owner, Sales, Staff)',
    detailedDescription: `Car2Hand เป็นระบบเว็บไซต์และแพลตฟอร์มโชว์รูมรถยนต์มือสองระดับโปรดักชัน พัฒนาด้วย Next.js 16 (App Router), TypeScript, Tailwind CSS และฐานข้อมูล PostgreSQL ผ่าน Prisma ORM v6 เต็มรูปแบบ พร้อมรันด้วย Docker Compose

จุดเด่นของระบบคือการออกแบบมาเพื่อการดำเนินธุรกิจเต็นท์รถยนต์อย่างแท้จริง มีระบบบริหารจัดการหลังบ้าน (/admin) ด้วยความปลอดภัยระดับ JWT Cookie แบ่งสิทธิ์การทำงานตามบทบาท (Owner บริหารข้อมูลสาขาและผู้ใช้, Sales จัดการนัดหมายและสถานะรถ, Staff จัดการสต็อกและอัปโหลดรูปภาพรถยนต์) รองรับการตั้งค่าข้อมูลโชว์รูมและปุ่มติดต่อด่วนแบบไดนามิก`,
    category: 'automotive',
    categoryLabel: 'Automotive & Rentals',
    priceStandardTHB: 4900,
    priceStandardUSD: 149,
    priceExtendedTHB: 12900,
    priceExtendedUSD: 389,
    status: 'available',
    isFeatured: true,
    isNew: true,
    version: '2.0.0',
    framework: 'Next.js 16 + Prisma ORM + PostgreSQL',
    rating: 4.98,
    reviewsCount: 38,
    salesCount: 42,
    thumbnail: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80'
    ],
    demoUrl: 'https://car2hand.primenexttech.solutions/',
    githubUrl: 'https://github.com/Arthy001/car2hand',
    keyFeatures: [
      '⚡ Next.js 16 App Router & Server Actions ประสิทธิภาพสูง โหลดเร็วระดับเสี้ยววินาที',
      '🚦 3-Tier Car Status: ระบบสถานะรถยนต์ 3 ระดับ (Available พร้อมจำหน่าย / Reserved ติดจอง / Sold ขายแล้ว)',
      '🛡️ Admin Panel & RBAC: ระบบหลังบ้านพร้อมสิทธิ์ 3 ระดับ (👑 Owner, 🚗 Sales, 🛠️ Staff) ผ่าน JWT HttpOnly Cookie',
      '📸 Direct Image Upload: ระบบอัปโหลดรูปภาพรถยนต์ในตัว พร้อมตัวอย่างภาพ (Preview) ทันที',
      '🏢 Dynamic Showroom Settings: เจ้าของเต็นท์ตั้งค่าชื่อ, เบอร์โทรด่วน, LINE Official และเวลาทำการได้เองแบบเรียลไทม์',
      '💰 Financing & Loan Calculator: เครื่องคำนวณค่างวดต่อเดือน คำนวณดอกเบี้ยและเงินดาวน์แบบเรียลไทม์',
      '🚗 Test Drive & Booking System: ระบบนัดหมายดูรถและทดลองขับ พร้อมแดชบอร์ดฝ่ายขายจัดการคิว',
      '🔋 Smart EV & Vehicle Filtering: กรองตามประเภทตัวถัง (SUV, Sedan, EV, Coupe, Van), ระบบเกียร์, เชื้อเพลิง และช่วงราคา',
      '🌐 Bilingual Support (TH / EN): รองรับ 2 ภาษา สลับภาษาไทยและอังกฤษได้ทันที'
    ],
    techStack: [
      { name: 'Next.js 16', category: 'Frontend', badgeColor: 'bg-black text-white' },
      { name: 'TypeScript', category: 'Frontend', badgeColor: 'bg-blue-900/60 text-blue-300' },
      { name: 'Tailwind CSS', category: 'Styling', badgeColor: 'bg-teal-900/60 text-teal-300' },
      { name: 'Prisma ORM v6', category: 'Database', badgeColor: 'bg-indigo-900/60 text-indigo-300' },
      { name: 'PostgreSQL 16', category: 'Database', badgeColor: 'bg-cyan-900/60 text-cyan-300' },
      { name: 'JWT Auth (jose)', category: 'Auth', badgeColor: 'bg-amber-900/60 text-amber-300' },
      { name: 'Docker Compose', category: 'Deployment', badgeColor: 'bg-sky-900/60 text-sky-300' }
    ],
    includedItems: [
      'Full Clean Source Code (Next.js 16 App Router + TypeScript)',
      'Complete Prisma Schema & Seed Script (28 Cars & 3 Roles Accounts)',
      'Production Docker Compose Configuration',
      'Admin Backoffice & Direct Upload System',
      'Deployment Guide for VPS / Oracle Cloud / Self-Hosted'
    ],
    databaseSchemaInfo: [
      'Prisma Model: Car (id, slug, brand, model, subModel, year, price, mileage, fuelType, transmission, bodyType, isEv, images, status, specs, features)',
      'Prisma Model: Booking (id, carId, customerName, customerPhone, customerEmail, preferredDate, status, notes, createdAt)',
      'Prisma Model: User (id, username, passwordHash, name, role: OWNER | SALES | STAFF, isActive)',
      'Prisma Model: CompanySetting (id, companyName, phone, hotline, lineId, lineUrl, address, openHours)'
    ],
    requirements: [
      'Node.js 18.x or higher (Recommended Node 20+ / Node 22)',
      'PostgreSQL 14+ or Docker (for Docker Compose up -d)',
      'Modern Browser with JavaScript enabled'
    ],
    lastUpdated: 'มีนาคม 2026'
  },
  {
    id: 'house4sale',
    slug: 'house4sale',
    title: 'Housa (House4Sale) - Real Estate BYOS & Sanity CMS Platform',
    tagline: 'แพลตฟอร์มซื้อขายอสังหาริมทรัพย์ บ้านมือสอง และคอนโด พร้อมระบบจัดการประกาศผ่าน Sanity CMS และ Google OAuth',
    description: 'เทมเพลตเว็บไซต์อสังหาริมทรัพย์ยุคใหม่ (Bring Your Own Sanity) รองรับการลงประกาศขาย/เช่า แก้ไขและลบรายการด้วยระบบสมาชิก Google OAuth (NextAuth v5) พร้อมประสิทธิภาพระดับ Edge บน Cloudflare Workers',
    detailedDescription: `Housa (House4Sale) เป็นแพลตฟอร์มซื้อขายอสังหาริมทรัพย์ระดับโปรดักชัน พัฒนาด้วย Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 และ Sanity CMS รองรับการ Deploy บน Cloudflare Workers ผ่าน OpenNext

ระบบมาพร้อมการยืนยันตัวตนด้วย Google OAuth (NextAuth v5) ช่วยให้ผู้ใช้งานหรือเอเจนต์สามารถจัดการประกาศอสังหาริมทรัพย์ของตนเอง (สร้าง, แก้ไข, ลบรายการ) ได้อย่างปลอดภัยและรวดเร็ว`,
    category: 'real-estate',
    categoryLabel: 'Real Estate & Properties',
    priceStandardTHB: 5900,
    priceStandardUSD: 179,
    priceExtendedTHB: 14900,
    priceExtendedUSD: 449,
    status: 'available',
    isFeatured: true,
    isNew: true,
    version: '1.0.0',
    framework: 'Next.js 16 + Sanity CMS + Cloudflare OpenNext',
    rating: 4.95,
    reviewsCount: 14,
    salesCount: 8,
    thumbnail: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    demoUrl: 'https://house4sale.primenexttech.solutions/',
    keyFeatures: [
      '🏠 Real Estate Showcase & Filtering: หน้าแสดงรายการบ้านและอสังหาริมทรัพย์ พร้อมระบบค้นหาและกรองข้อมูล',
      '🔐 Google OAuth (NextAuth v5): ระบบเข้าสู่ระบบด้วยบัญชี Google ที่ปลอดภัยและใช้งานง่าย',
      '📝 Listing Management: ผู้ใช้งานสามารถเพิ่ม แก้ไข และลบประกาศอสังหาริมทรัพย์ของตนเองได้ทันที',
      '⚡ Sanity CMS Integration (BYOS): จัดการข้อมูลประกาศ รูปภาพ และเนื้อหาแบบ Real-time ผ่าน Sanity Studio',
      '☁️ Cloudflare Workers Ready: ปรับแต่งสำหรับการ Deploy บน Cloudflare Edge ด้วย @opennextjs/cloudflare'
    ],
    techStack: [
      { name: 'Next.js 16', category: 'Frontend', badgeColor: 'bg-black text-white' },
      { name: 'React 19', category: 'Frontend', badgeColor: 'bg-cyan-900/60 text-cyan-300' },
      { name: 'TypeScript', category: 'Frontend', badgeColor: 'bg-blue-900/60 text-blue-300' },
      { name: 'Tailwind CSS v4', category: 'Styling', badgeColor: 'bg-teal-900/60 text-teal-300' },
      { name: 'Sanity CMS', category: 'Database', badgeColor: 'bg-rose-900/60 text-rose-300' },
      { name: 'NextAuth v5', category: 'Auth', badgeColor: 'bg-amber-900/60 text-amber-300' },
      { name: 'Cloudflare OpenNext', category: 'Deployment', badgeColor: 'bg-orange-900/60 text-orange-300' }
    ],
    includedItems: [
      'Full Clean Source Code (Next.js 16 App Router + TypeScript)',
      'Sanity CMS Schema & Studio Configuration',
      'NextAuth v5 Google OAuth Setup',
      'Cloudflare OpenNext Deployment Configuration'
    ],
    requirements: [
      'Node.js 20+ / Node 22',
      'Sanity.io Project (Free Tier Supported)',
      'Google Cloud OAuth Credentials',
      'Cloudflare Account (for Workers Deployment)'
    ],
    lastUpdated: 'มีนาคม 2026'
  },
  {
    id: 'estatesphere',
    slug: 'estatesphere',
    title: 'EstateSphere - Luxury Real Estate & Villa Portal',
    tagline: 'แพลตฟอร์มซื้อขายและเช่าอสังหาริมทรัพย์ คอนโดหรู และพูลวิลล่า พร้อมระบบ Virtual Tour & Maps',
    description: 'เทมเพลตระบบจัดการและแสดงรายการอสังหาริมทรัพย์ระดับไฮเอนด์ รองรับระบบค้นหาตามทำเลและสถานีรถไฟฟ้า, ฟอร์มนัดหมายชมโครงการ, และระบบเปรียบเทียบคุณสมบัติบ้าน',
    detailedDescription: `EstateSphere พัฒนาขึ้นมาเพื่อเอเจนซี่อสังหาริมทรัพย์และผู้พัฒนาโครงการบ้าน/คอนโด ที่ต้องการหน้าเว็บระดับสากล ดูหรูหรา และมีฟังก์ชันค้นหาพิกัดแผนที่แบบ Interactive`,
    category: 'real-estate',
    categoryLabel: 'Real Estate & Properties',
    priceStandardTHB: 5900,
    priceStandardUSD: 179,
    priceExtendedTHB: 14900,
    priceExtendedUSD: 449,
    status: 'coming_soon',
    isFeatured: false,
    isNew: true,
    version: '1.0.0 (Coming Soon)',
    framework: 'Next.js 15 + MapLibre GL',
    rating: 5.0,
    reviewsCount: 12,
    salesCount: 0,
    thumbnail: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    keyFeatures: [
      '🗺️ Interactive Property Map Integration ปักหมุดแผนที่และสิ่งอำนวยความสะดวกใกล้เคียง',
      '🏡 Floor Plan & 3D Virtual Tour Viewer ระบบแสดงแปลนห้องและภาพมุมกว้าง',
      '📊 Mortgage & Installment Estimation ระบบประมาณการสินเชื่อบ้านรายเดือน',
      '📅 Schedule a Visit ระบบจองคิวนัดหมายเข้าชมบ้านตัวอย่าง',
      '📱 Filter by BTS / MRT / Location กรองอสังหาฯ ตามแนวรถไฟฟ้าและโซนทำเลทอง'
    ],
    techStack: [
      { name: 'Next.js 15', category: 'Frontend', badgeColor: 'bg-black text-white' },
      { name: 'TypeScript', category: 'Frontend', badgeColor: 'bg-blue-900/60 text-blue-300' },
      { name: 'Tailwind CSS v4', category: 'Styling', badgeColor: 'bg-teal-900/60 text-teal-300' },
      { name: 'Supabase', category: 'Database', badgeColor: 'bg-emerald-900/60 text-emerald-300' },
      { name: 'MapLibre GL', category: 'Frontend', badgeColor: 'bg-amber-900/60 text-amber-300' }
    ],
    includedItems: [
      'Complete Next.js Source Code',
      'Supabase Database Schema for Properties & Agents',
      'Interactive Map Integration Components',
      'Documentation & Deployment Guide'
    ],
    lastUpdated: 'ตุลาคม 2026'
  },
  {
    id: 'novashop',
    slug: 'novashop',
    title: 'NovaShop - Headless E-Commerce & Brand Storefront',
    tagline: 'ร้านค้าออนไลน์ประสิทธิภาพสูง ดีไซน์มินิมอล พร้อมระบบตะกร้าสินค้าและ Checkout',
    description: 'เว็บร้านค้าออนไลน์สำหรับแบรนด์และสินค้าแฟชั่น/ไลฟ์สไตล์ ดีไซน์ทันสมัย โหลดเร็วระดับเสี้ยววินาที รองรับการเชื่อมต่อ Payment Gateway และระบบจัดการสต็อก',
    detailedDescription: `NovaShop ออกแบบมาเพื่อมอบประสบการณ์การช้อปปิ้งที่ลื่นไหลที่สุด อัตรา Bounce Rate ต่ำ เพิ่ม Conversion Rate สูงสุด ด้วยระบบ Server-Side Rendering และ Optimistic UI`,
    category: 'ecommerce',
    categoryLabel: 'E-Commerce & Retail',
    priceStandardTHB: 5400,
    priceStandardUSD: 169,
    priceExtendedTHB: 13900,
    priceExtendedUSD: 419,
    status: 'coming_soon',
    isFeatured: false,
    isNew: false,
    version: '1.0.0 (Coming Soon)',
    framework: 'Next.js 15 + Stripe / PromptPay Ready',
    rating: 4.95,
    reviewsCount: 19,
    salesCount: 0,
    thumbnail: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80'
    ],
    keyFeatures: [
      '🛍️ Fast Slide-over Cart & Mini Cart Drawer ตะกร้าสินค้าแบบสไลด์พร้อมคำนวณส่วนลด',
      '💳 Multi-Payment Ready เตรียมพร้อมสำหรับ Stripe, PromptPay และโอนเงินผ่านสลิป',
      '🔍 Instant Live Search & Variant Selector ระบบเลือกสี/ไซส์แบบเรียลไทม์',
      '⚡ SEO & Core Web Vitals 100/100 เพื่อติดอันดับ Google ได้ง่ายขึ้น'
    ],
    techStack: [
      { name: 'Next.js 15', category: 'Frontend', badgeColor: 'bg-black text-white' },
      { name: 'Zustand', category: 'Frontend', badgeColor: 'bg-orange-900/60 text-orange-300' },
      { name: 'Tailwind CSS', category: 'Styling', badgeColor: 'bg-teal-900/60 text-teal-300' },
      { name: 'Stripe API', category: 'Backend', badgeColor: 'bg-indigo-900/60 text-indigo-300' }
    ],
    includedItems: [
      'Full Storefront Source Code',
      'Product Schema & Inventory Sample Data',
      'Cart & Checkout State Management Setup'
    ],
    lastUpdated: 'พฤศจิกายน 2026'
  },
  {
    id: 'luxestay',
    slug: 'luxestay',
    title: 'LuxeStay - Boutique Hotel & Resort Booking System',
    tagline: 'ระบบจองห้องพักโรงแรม รีสอร์ต และวิลล่า พร้อมปฏิทินเลือกวันเข้าพักแบบไดนามิก',
    description: 'เทมเพลตเว็บไซต์สำหรับธุรกิจโรงแรมและรีสอร์ต มีระบบเช็คห้องว่างตามช่วงวันเข้าพัก (Date Range Picker), ระบบคำนวณราคาตามฤดูกาล, และหน้าแสดงรายละเอียดสิ่งอำนวยความสะดวก',
    detailedDescription: `LuxeStay มอบภาพลักษณ์ระดับ 5 ดาวให้กับธุรกิจที่พัก รองรับการจองตรงโดยไม่ต้องเสียค่าคอมมิชชันให้แพลตฟอร์มอื่น`,
    category: 'saas-booking',
    categoryLabel: 'Hospitality & Booking',
    priceStandardTHB: 5900,
    priceStandardUSD: 179,
    priceExtendedTHB: 14900,
    priceExtendedUSD: 449,
    status: 'coming_soon',
    isFeatured: false,
    isNew: false,
    version: '1.0.0 (Coming Soon)',
    framework: 'Next.js 15 + Supabase',
    rating: 4.92,
    reviewsCount: 15,
    salesCount: 0,
    thumbnail: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80'
    ],
    keyFeatures: [
      '📅 Interactive Date Picker & Availability Calendar เช็คห้องว่างตามวันที่เลือก',
      '🏊 Amenities & Room Type Showcase นำเสนอรูปห้องพักและสิ่งอำนวยความสะดวก',
      '📑 Instant Booking Confirmation สรุปรายละเอียดและยืนยันการจองผ่านอีเมล'
    ],
    techStack: [
      { name: 'Next.js 15', category: 'Frontend', badgeColor: 'bg-black text-white' },
      { name: 'Supabase', category: 'Database', badgeColor: 'bg-emerald-900/60 text-emerald-300' },
      { name: 'Tailwind CSS', category: 'Styling', badgeColor: 'bg-teal-900/60 text-teal-300' }
    ],
    includedItems: [
      'Full Source Code & Booking Engine',
      'Supabase Database Schema for Rooms & Bookings',
      'Setup Guide'
    ],
    lastUpdated: 'ธันวาคม 2026'
  }
];

export const LICENSE_TIERS: { [key: string]: { name: string; description: string; features: string[] } } = {
  standard: {
    name: 'Standard License',
    description: 'เหมาะสำหรับธุรกิจเดี่ยว หรือใช้สร้าง 1 เว็บไซต์โปรเจกต์',
    features: [
      'Full Source Code (Clean TypeScript & Next.js 15)',
      'ใช้งานได้สำหรับ 1 โดเมนโปรดักชัน (Single End Product)',
      'รวมไฟล์ Database Schema และ Mock Data ทั้งหมด',
      'คู่มือติดตั้งและเชื่อมต่อ Supabase อย่างละเอียด',
      'รับสิทธิ์อัปเดตฟรีตลอดชีพสำหรับเวอร์ชันย่อย (Minor Updates)',
      'การซัพพอร์ตช่วยเหลือตอบคำถามด้านเทคนิคเบื้องต้น'
    ]
  },
  extended: {
    name: 'Extended / Unlimited License',
    description: 'สำหรับฟรีแลนซ์ เอเจนซี่ หรือผู้พัฒนาที่ต้องการนำไปสร้างหลายโปรเจกต์',
    features: [
      'Full Source Code (Clean TypeScript & Next.js 15)',
      'สิทธิ์ใช้งานแบบไม่จำกัดโดเมน (Unlimited Projects / Multi-Client)',
      'สามารถนำไปปรับแต่งและขายต่อเป็นบริการสำเร็จรูปให้ลูกค้าได้',
      'รวมไฟล์ Figma Design System (ถ้ามี) & Assets คุณภาพสูง',
      'รวมไฟล์ Database Schema และระบบ Seed ข้อมูลอัตโนมัติ',
      'การซัพพอร์ตแบบสิทธิ์พิเศษลำดับแรก (Priority Technical Support)',
      'คู่มือแนะนำสถาปัตยกรรมและการขยายฟีเจอร์เพิ่มเติม (Architecture Guide)'
    ]
  }
};
