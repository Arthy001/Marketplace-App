import { defineField, defineType } from 'sanity';

export const articleType = defineType({
  name: 'article',
  title: 'Articles & Insights (บทความ)',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title (หัวข้อบทความ)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL ประจำบทความ)',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category (หมวดหมู่)',
      type: 'string',
      options: {
        list: [
          { title: 'Enterprise & ERP', value: 'Enterprise & ERP' },
          { title: 'Tech Architecture', value: 'Tech Architecture' },
          { title: 'Case Study & Insights', value: 'Case Study' },
          { title: 'Tutorials & Guides', value: 'Tutorials' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt (บทคัดย่อสั้นๆ)',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'readTime',
      title: 'Reading Time (เช่น 5 นาที)',
      type: 'string',
      initialValue: '5 นาที',
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published Date (วันที่เผยแพร่)',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image (ภาพหน้าปก - Upload)',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'coverImageUrl',
      title: 'Cover Image URL (ภาพหน้าปกแบบลิงก์)',
      type: 'url',
    }),
    defineField({
      name: 'authorName',
      title: 'Author Name (ชื่อผู้เขียน - E-E-A-T)',
      type: 'string',
      initialValue: 'ทีมวิศวกรซอฟต์แวร์ PRIME NEXT TECH',
    }),
    defineField({
      name: 'relatedTemplateSlug',
      title: 'Related Product / Template (สินค้าที่เกี่ยวข้อง)',
      type: 'string',
      options: {
        list: [
          { title: 'Prime ERP Suite', value: 'prime-erp-suite' },
          { title: 'Car2Hand (Used Car Showroom)', value: 'car2hand' },
          { title: 'Housa (House4Sale BYOS)', value: 'house4sale' },
        ],
      },
    }),
    defineField({
      name: 'seoTitle',
      title: 'SEO Title (หัวข้อสำหรับ Google ไม่เกิน 60 ตัวอักษร)',
      type: 'string',
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO Meta Description (คำอธิบายสำหรับ Google ไม่เกิน 160 ตัวอักษร)',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'focusKeyword',
      title: 'Focus Keyword (คีย์เวิร์ดหลัก)',
      type: 'string',
    }),
    defineField({
      name: 'keywords',
      title: 'SEO Keywords (คีย์เวิร์ดรอง)',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'directAnswer',
      title: 'Direct Answer / TL;DR (สรุปคำตอบสั้น 40-60 คำสำหรับ AEO / AI Overviews)',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'keyTakeaways',
      title: 'Key Takeaways (สรุปประเด็นสำคัญสำหรับ GEO)',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'faqs',
      title: 'FAQs (คำถามที่พบบ่อยสำหรับ FAQPage JSON-LD / AEO)',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'question', title: 'Question', type: 'string' },
            { name: 'answer', title: 'Answer', type: 'text', rows: 3 },
          ],
        },
      ],
    }),
    defineField({
      name: 'bodyMarkdown',
      title: 'Content Markdown (เนื้อหาแบบ Markdown สำหรับระบบอัตโนมัติ)',
      type: 'text',
      rows: 12,
    }),
    defineField({
      name: 'content',
      title: 'Content (เนื้อหาบทความ)',
      type: 'array',
      of: [
        { type: 'block' },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'alt', title: 'Alt Text', type: 'string' }],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'category',
      media: 'coverImage',
    },
  },
});
