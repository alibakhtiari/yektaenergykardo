# CC-FULL-AUDIT — گزارش جامع ممیزی و تکمیل اصلاحات (25/25 Verified)
**پروژه:** یکتا انرژی سبز کاردو (`yektaenergykardo.ir`)  
**پشته فنی:** Astro 7.4.14 + Tailwind CSS v4 + Cloudflare Workers + D1 + KV + Email Routing  
**منبع حقیقت محتوایی:** `1.docx` + اسناد رسمی استخراج‌شده (`doc-statute.jpg`، `cert-establishment-license.png`، `cert-tech-park.png`، `cert-energy-award.jpg`، `brochure-turbines-clean.jpg`)  
**وضعیت گیت‌های کیفیت:** ۱۱/۱۱ تست واحد و امنیتی سبز (`npm test` روی Node 24) + بیلد تولیدی کامل Astro 7 بدون خطا (`npm run build` — ۱۴ مسیر استاتیک + Worker سرور + ۱۹ تصویر بهینه WebP/JPEG)

## محور ۱ — ممیزی محتوا و معماری اطلاعات (توازن دوقطبی «توربین» و «مهندسی برق صنعتی و قدرت»)

- [x] **C-01:** ایجاد صفحه دوزبانه اختصاصی **«مهندسی برق صنعتی و سیستم‌های قدرت»** در مسیرهای `/power-engineering` و `/en/power-engineering` (`src/components/views/PowerEngineeringView.astro`) شامل زنجیره یکپارچه ۳ مرحله‌ای (از ژنراتور سه‌فاز توربین تا تابلو حفاظت و شبکه توزیع کارخانه)، ۴ حوزه عملیاتی مستند به `1.docx` و ماده ۲ اساسنامه رسمی (`doc-statute.jpg`)، جدول ماتریس مشخصات مهندسی و فرآیند ۴ مرحله‌ای اجرا.
- [x] **C-02:** افزودن آیتم ناوبری «برق صنعتی و قدرت» / `Power Engineering` در `src/components/Header.astro` (دسکتاپ و موبایل) و `src/components/Footer.astro` هم‌تراز با «توربین‌ها».
- [x] **C-03:** بازتنظیم `src/components/views/HomeView.astro` و `src/i18n/content.ts` به ساختار متوازن دوگانه:
  - به‌روزرسانی `tagline` هدر، `meta.homeTitle`، دکمه سوم Hero (`خدمات برق صنعتی و قدرت`) و شاخص‌های ۴گانه.
  - ارتقای بخش خدمات صفحه اصلی به چیدمان هم‌تراز `۶ + ۶` برای دو محور اصلی («تولید انرژی و توربین‌ها» و «مهندسی برق صنعتی و قدرت») + نوار ۱۲ ستونی مشاوره ممیزی انرژی و طراحی مزارع.
  - افزودن بخش مستقل `#power-engineering` در صفحه اصلی با زنجیره فنی تولید تا توزیع و ۴ حوزه تخصصی برق صنعتی و قدرت.
  - بازنویسی `ctaBand` برای پوشش صریح پروژه‌های برق صنعتی و سیستم قدرت.
- [x] **C-04:** برش نوار اطلاعات تماس قدیمی از پایین تصویر کاتالوگ و تولید `src/assets/images/brochure-turbines-clean.jpg` به همراه توضیح شفاف ولتاژ `110V/220V/240V` برای مدل‌های ۵ تا ۲۰ کیلووات.
- [x] **C-05:** تفکیک دقیق موضوعات فرم تماس (`/contact`) به ۷ حوزه تخصصی (توربین بادی، مهندسی سیستم قدرت، تجهیزات برق صنعتی و تابلوهای نیروگاهی، مولد مقیاس کوچک DG/CHP، توربین آبی، ممیزی انرژی و BMS، طراحی مزارع) + پیش‌انتخاب خودکار از طریق Query String (`?topic=...&model=...`).

## محور ۲ — ممیزی امنیت و مرزهای اعتماد (Security & Webmail/Worker Audit)

- [x] **S-01 [High]:** مقاوم‌سازی `checkRateLimit` در `src/lib/webmail-auth.ts` با لایه اول حافظه Isolate (حذف Race Condition موازی)، حفظ پنجره زمانی ثابت در KV بدون تمدید کاذب TTL، توقف عملیات `kv.put` پس از رسیدن به سقف مجاز (محافظت از سهمیه روزانه نوشتن KV)، محدودسازی دوگانه IP و اکانت در `/api/webmail/login` و رفتار `failClosed: true` هنگام خطای KV.
- [x] **S-02 [Medium-High]:** افزودن سپر دوگانه حریم خصوصی در `src/scripts/webmail-dom.ts` و `src/lib/webmail-db.ts` (مسدودسازی پیش‌فرض تصاویر ردیاب خارجی با متاتگ `Content-Security-Policy` و حذف ویژگی `src` خارجی + دکمه اختیاری «نمایش تصاویر خارجی» در نوار بالای پیام) و بازنویسی امن لینک‌ها با `target="_blank" rel="noopener noreferrer"` روی `sandbox="allow-popups allow-popups-to-escape-sandbox"`.
- [x] **S-03 [Medium]:** افزودن برچسب نسخه رمز عبور (`pvh` مبتنی بر HMAC هش رمز فعلی) و شناسه یکتا (`jti`) به توکن نشست در `src/lib/webmail-auth.ts`، ابطال فوری تمام نشست‌های قدیمی به محض تغییر رمز عبور + چرخش خودکار کوکی نشست فعلی در `src/pages/api/webmail/settings.ts` و ثبت ابطال سمت سرور هنگام خروج در `src/pages/api/webmail/logout.ts`.
- [x] **S-04 [Medium]:** جلوگیری از جعل آدرس فرستنده در `src/pages/api/contact.ts` با ثبت فرستنده ثابت `website-form@yektaenergykardo.ir` در پوشه ورودی D1، اعتبارسنجی دقیق ایمیل کاربر برای `Reply-To` و استخراج هوشمند آدرس پاسخ در دکمه Reply وب‌میل (`extractReplyRecipient`).
- [x] **S-05 [Medium]:** افزودن بررسی لیست مجاز صندوق‌های دامنه (`isAllowedInboundMailbox`) در `src/worker.ts` برای رد ایمیل‌های ارسالی به گیرندگان نامعتبر در حالت Catch-All، و پاکسازی و کوتیشن‌گذاری RFC 5322 در `formatRfc5322FromHeader` (`src/lib/webmail-email.ts`).
- [x] **S-06 [Medium]:** تزریق هدرهای امنیتی سراسری (`Strict-Transport-Security`, `X-Content-Type-Options`, `Permissions-Policy`, `X-Frame-Options`, `Referrer-Policy`) روی پاسخ‌های Worker در `src/worker.ts` و Escape کامل کوتیشن‌ها (`"` و `'`) در `escapeHtml`.

## محور ۳ — ممیزی سئو فنی، دوزبانگی و موتورهای هوش مصنوعی (SEO / GEO / AEO)

- [x] **SEO-01 [High]:** تولید خودکار `/robots.txt` در `src/pages/robots.txt.ts` همراه با معرفی مسیر `/sitemap-index.xml`.
- [x] **SEO-02 [High]:** تنظیم `trailingSlash: 'never'` در `astro.config.mjs` و نرمال‌سازی مسیرها با `normalizePathname` در `src/i18n/config.ts` و `BaseLayout.astro` (انطباق ۱۰۰٪ بین `sitemap-0.xml`، `canonical`، `hreflang` و لینک‌های داخلی).
- [x] **SEO-03 [High]:** پیاده‌سازی ساختار `@graph` بومی هر زبان در `src/layouts/BaseLayout.astro` شامل `Organization` (با `logo`، هر دو شماره تماس، `knowsAbout` و ۳ مجوز رسمی `hasCredential`)، `WebSite`، `BreadcrumbList` در صفحات داخلی، `Service`/`OfferCatalog` در `/power-engineering` و `ItemList`/`Product` در `/turbines`.
- [x] **SEO-04 [Medium]:** افزودن ریدایرکت `301` تک‌مرحله‌ای از پروتکل غیرامن و زیردامنه `www` به دامنه اصلی در `src/worker.ts` و دوزبانه‌سازی هوشمند صفحه `src/pages/404.astro` برای مسیرهای `/en/*`.
- [x] **SEO-05 [Medium]:** ساخت بنر افقی استاندارد `1200x630` از تصاویر واقعی پروژه‌ها و لوگوی رسمی (`src/assets/images/og-cover.jpg`) و افزودن `og:image:width`، `og:image:height`، `og:image:alt` و `og:locale:alternate`.
- [x] **SEO-06 [Medium]:** به‌روزرسانی کامل `public/llms.txt` با هر دو محور تخصصی، جدول پارامترهای ۶ مدل توربین بادی و نقشه مسیرهای دوزبانه جدید.

## محور ۴ — ممیزی رابط کاربری، دسترسی‌پذیری (WCAG / RTL) و `DESIGN.md`

- [x] **UI-01 [High]:** تکمیل الگوی WAI-ARIA Tabs در `src/components/WindTurbineExplorer.astro` (`role="tabpanel"`, `aria-controls`, `aria-labelledby`, `tabindex` پویا، کلیدهای جهت‌نما منطبق با RTL/LTR به همراه `Home`/`End`، دکمه انتخاب فوکوس‌پذیر در ردیف‌های جدول و لینک استعلام پویا `/contact?topic=wind-turbine&model=...`).
- [x] **UI-02 [Medium]:** قرار دادن تصویر کاتالوگ فنی داخل `<button data-open-zoom>` در `TurbinesView.astro` برای دسترسی کامل کیبورد و صفحه‌خوان به لایت‌باکس تمام‌صفحه.
- [x] **UI-03 [Medium]:** بستن منوی موبایل با کلید `Escape` و کلیک بیرون در `Header.astro` و افزودن حاشیه امن پایینی موبایل (`pb-24 sm:pb-16`) در `Footer.astro` برای جلوگیری از هم‌پوشانی دکمه‌های شناور.
- [x] **UI-04 [Low-Medium]:** حذف تمام اندازه‌های فونت زیر ۱۲ پیکسل (`text-[11px]`) و افزایش سطح لمس کنترل‌های لیست در وب‌میل، حذف پرش گرید شاخص‌ها در `HomeView.astro` و چیدمان نامتقارن صنعتی در `ProjectsView.astro`.

## محور ۵ — معماری کد، کارایی و تست خودکار

- [x] **ENG-01 [High]:** ماژولارسازی فایل ۹۹۵ خطی `webmail.astro` به ماژول‌های خوش‌ساخت (`src/pages/webmail.astro` در ۴۷ خط، `WebmailLoginCard.astro`، `WebmailWorkspace.astro`، `WebmailDialogs.astro`، `webmail-dom.ts`، `webmail-modals.ts` و `webmail-client.ts`).
- [x] **ENG-02 [High]:** ایجاد مجموعه ۱۱ تست خودکار با اجرای مستقیم TypeScript در Node (`tests/webmail-auth.test.ts`، `tests/email-security.test.ts`، `tests/i18n-content.test.ts`) و اسکریپت `npm test`.
- [x] **ENG-03 [Medium]:** بهینه‌سازی LCP در Hero صفحه اصلی (تغییر دو تصویر فرعی به `loading="lazy"`) و افزودن `densities={[1, 2]}` به لوگوی هدر برای نمایشگرهای Retina.
- [x] **ENG-04 [Low]:** پاکسازی فایل‌های `.DS_Store` و به‌روزرسانی `README.md`.
