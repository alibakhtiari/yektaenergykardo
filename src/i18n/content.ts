import type { Locale } from './config';

export interface WindTurbineModel {
  model: string;
  ratedPower: string;
  maxPower: string;
  diameter: string;
  bladeHeight: string;
  bladeCount: string;
  cutInSpeed: string;
  ratedWindSpeed: string;
  survivalWindSpeed: string;
  maxRpm: string;
  outputVoltage: string;
  weightWithoutTower: string;
  bladeMaterial: string;
}

export interface ContactTopicOption {
  key: string;
  label: string;
}

export const windTurbineModels: WindTurbineModel[] = [
  {
    model: 'WT-1K',
    ratedPower: '1 kW',
    maxPower: '1.2 kW',
    diameter: '2.5 m',
    bladeHeight: '2 m',
    bladeCount: '12',
    cutInSpeed: '1.5 m/s',
    ratedWindSpeed: '12 m/s',
    survivalWindSpeed: '35 m/s',
    maxRpm: '500 r/min',
    outputVoltage: '48 V',
    weightWithoutTower: '350 kg',
    bladeMaterial: 'Aluminum - Steel',
  },
  {
    model: 'WT-2K',
    ratedPower: '2 kW',
    maxPower: '2.2 kW',
    diameter: '3.2 m',
    bladeHeight: '2 m',
    bladeCount: '12',
    cutInSpeed: '1.5 m/s',
    ratedWindSpeed: '12 m/s',
    survivalWindSpeed: '35 m/s',
    maxRpm: '500 r/min',
    outputVoltage: '48 V',
    weightWithoutTower: '450 kg',
    bladeMaterial: 'Aluminum - Steel',
  },
  {
    model: 'WT-3K',
    ratedPower: '3 kW',
    maxPower: '3.5 kW',
    diameter: '4 m',
    bladeHeight: '2 m',
    bladeCount: '12',
    cutInSpeed: '1.5 m/s',
    ratedWindSpeed: '12 m/s',
    survivalWindSpeed: '35 m/s',
    maxRpm: '500 r/min',
    outputVoltage: '96 V / 120 V',
    weightWithoutTower: '700 kg',
    bladeMaterial: 'Aluminum - Steel',
  },
  {
    model: 'WT-5K',
    ratedPower: '5 kW',
    maxPower: '5.5 kW',
    diameter: '6.2 m',
    bladeHeight: '2.5 m',
    bladeCount: '12',
    cutInSpeed: '1.5 m/s',
    ratedWindSpeed: '12 m/s',
    survivalWindSpeed: '35 m/s',
    maxRpm: '500 r/min',
    outputVoltage: '110 V / 220 V / 240 V',
    weightWithoutTower: '1000 kg',
    bladeMaterial: 'Aluminum - Steel',
  },
  {
    model: 'WT-10K',
    ratedPower: '10 kW',
    maxPower: '12 kW',
    diameter: '7 m',
    bladeHeight: '3.2 m',
    bladeCount: '12',
    cutInSpeed: '1.5 m/s',
    ratedWindSpeed: '12 m/s',
    survivalWindSpeed: '35 m/s',
    maxRpm: '500 r/min',
    outputVoltage: '110 V / 220 V / 240 V',
    weightWithoutTower: '1300 kg',
    bladeMaterial: 'Aluminum - Steel',
  },
  {
    model: 'WT-20K',
    ratedPower: '20 kW',
    maxPower: '23 kW',
    diameter: '9 m',
    bladeHeight: '5 m',
    bladeCount: '16',
    cutInSpeed: '1.5 m/s',
    ratedWindSpeed: '12 m/s',
    survivalWindSpeed: '35 m/s',
    maxRpm: '500 r/min',
    outputVoltage: '110 V / 220 V / 240 V',
    weightWithoutTower: '1500 kg',
    bladeMaterial: 'Aluminum - Steel',
  },
];

export const sharedCompany = {
  domain: 'yektaenergykardo.ir',
  url: 'https://yektaenergykardo.ir',
  email: 'info@yektaenergykardo.ir',
  phoneHref: 'tel:+988733666710',
  mobileHref: 'tel:+989177612985',
} as const;

export const content = {
  fa: {
    siteName: 'یکتا انرژی سبز کاردو',
    fullName: 'شرکت یکتا انرژی سبز کاردو (با مسئولیت محدود)',
    tagline: 'توربین‌های تجدیدپذیر و مهندسی برق صنعتی و قدرت',
    registrationNo: '۱۰۵۲۸',
    nationalId: '۱۴۰۰۶۱۳۶۶۶۲',
    foundedYear: '۱۳۹۵',
    yearsActive: '۱۰',
    address: 'سنندج، دوشان، خیابان مشاهیر کرد، جنب مدرسه ابتدایی',
    phoneDisplay: '۰۸۷۳۳۶۶۶۷۱۰',
    mobileDisplay: '۰۹۱۷۷۶۱۲۹۸۵',
    copyrightYear: '۱۴۰۵',
    skipToContent: 'پرش به محتوای اصلی',
    switchLangLabel: 'EN',
    switchLangAria: 'Switch language to English',
    nav: {
      home: 'صفحه اصلی',
      turbines: 'توربین‌ها',
      power: 'برق صنعتی و قدرت',
      projects: 'پروژه‌ها',
      about: 'معرفی شرکت',
      contact: 'تماس با ما',
      webmail: 'وب‌میل سازمانی',
      cta: 'مشاوره مهندسی',
      mobileCta: 'درخواست مشاوره مهندسی',
      phoneLabel: 'تلفن ثابت',
      openMenu: 'باز کردن منوی ناوبری',
      closeMenu: 'بستن منوی ناوبری',
    },
    meta: {
      homeTitle: 'یکتا انرژی سبز کاردو | توربین‌های بادی و آبی و مهندسی برق صنعتی و قدرت',
      homeDescription:
        'شرکت یکتا انرژی سبز کاردو از سال ۱۳۹۵ با ۱۰ سال سابقه تخصصی در طراحی و تولید توربین‌های بادی و آبی، مهندسی برق صنعتی و سیستم‌های قدرت (تولید، انتقال، توزیع و نیروگاهی) و مشاوره بهینه‌سازی مصرف انرژی فعالیت می‌کند.',
      turbinesTitle: 'توربین‌های بادی محور عمودی و توربین‌های آبی',
      turbinesDescription:
        'مشخصات فنی توربین‌های بادی محور عمودی ۱ تا ۲۰ کیلووات (WT-1K تا WT-20K) و توربین‌های آبی شرکت یکتا انرژی سبز کاردو.',
      powerTitle: 'مهندسی برق صنعتی و سیستم‌های قدرت',
      powerDescription:
        'طراحی، مطالعات و اجرای سیستم‌های قدرت (تولید، انتقال و توزیع برق)، تابلوها و تجهیزات برق صنعتی، الکتریکال نیروگاهی، مولدهای مقیاس کوچک (DG/CHP) و ممیزی انرژی صنعتی در یکتا انرژی سبز کاردو.',
      projectsTitle: 'پروژه‌های اجراشده و در دست اقدام',
      projectsDescription:
        'پروژه نیروگاه آبی ۳۰ کیلوواتی، ۳ دستگاه توربین بادی اجراشده، ۱۰ دستگاه توربین بادی در دست اقدام و توانمندی اجرایی برق صنعتی یکتا انرژی سبز کاردو.',
      aboutTitle: 'معرفی شرکت، اساسنامه و گواهینامه‌ها',
      aboutDescription:
        'معرفی شرکت یکتا انرژی سبز کاردو، اساسنامه رسمی، ساختار سازمانی، مجوز پارک علم و فناوری کردستان، جواز تاسیس وزارت صمت و نشان برنز وزارت نفت.',
      contactTitle: 'تماس با ما و استعلام فنی',
      contactDescription:
        'اطلاعات تماس، نشانی دفتر سنندج و فرم استعلام توربین‌های بادی و آبی و پروژه‌های مهندسی برق صنعتی و قدرت شرکت یکتا انرژی سبز کاردو.',
      notFoundTitle: 'صفحه مورد نظر یافت نشد',
    },
    hero: {
      title: 'طراحی و تولید توربین‌های بادی و آبی و مهندسی برق صنعتی و قدرت',
      description:
        'شرکت یکتا انرژی سبز کاردو از سال ۱۳۹۵ با ۱۰ سال سابقه تخصصی در سنندج، بر دو محور مکمل فعالیت می‌کند: طراحی و ساخت بومی توربین‌های بادی محور عمودی و توربین‌های آبی، و مهندسی برق صنعتی و سیستم‌های قدرت شامل شبکه‌های تولید، انتقال و توزیع، تجهیزات الکتریکی نیروگاهی و ممیزی مصرف انرژی.',
      primaryCta: 'درخواست مشاوره مهندسی',
      secondaryCta: 'مشخصات توربین‌ها',
      tertiaryCta: 'خدمات برق صنعتی و قدرت',
      photoCaption:
        'تصاویر واقعی از توربین‌های بادی محور عمودی و نیروگاه آبی ۳۰ کیلوواتی به همراه ژنراتور و سیستم انتقال توان اجراشده توسط یکتا انرژی سبز کاردو',
    },
    metrics: [
      { value: '۱۰ سال', label: 'سابقه فعالیت مهندسی', detail: 'از سال ۱۳۹۵ در کردستان' },
      { value: '۳۰ کیلووات', label: 'پروژه نیروگاه آبی', detail: '۱ واحد اجراشده با ژنراتور صنعتی' },
      { value: '۳ + ۱۰', label: 'توربین بادی (نصب / جاری)', detail: '۳ دستگاه نصب‌شده و ۱۰ دستگاه در دست اقدام' },
      { value: '۱۰۰ دستگاه', label: 'ظرفیت جواز تولید سالیانه', detail: 'جواز تاسیس وزارت صمت و مهندسی قدرت' },
    ],
    servicesSection: {
      title: 'دو محور تخصصی و خدمات مهندسی شرکت',
      description:
        'ساختار مهندسی یکتا انرژی سبز کاردو پیوند مستقیم میان ساخت تجهیزات تولید انرژی تجدیدپذیر و اجرای زیرساخت‌های برق صنعتی و سیستم قدرت در مقیاس کارگاهی، صنعتی و نیروگاهی برقرار می‌کند.',
      items: [
        {
          id: 'power-generation',
          title: 'محور اول: تولید انرژی و توربین‌ها',
          subtitle: 'طراحی، مهندسی و ساخت بومی توربین‌های بادی و آبی',
          description:
            'طراحی آیرودینامیکی، مکانیکی و تولید توربین‌های بادی محور عمودی و توربین‌های آبی به همراه ژنراتورها و تجهیزات الکتریکی مرتبط با تولید انرژی پاک، متناسب با رژیم باد و آب ساختگاه.',
          highlights: [
            'طراحی و تولید توربین‌های بادی محور عمودی از ۱ تا ۲۰ کیلووات (WT-1K تا WT-20K)',
            'طراحی و ساخت توربین‌های آبی پلتون (شامل پروژه اجراشده ۳۰ کیلوواتی)',
            'تامین ژنراتورهای سنکرون آهنربای دائم سه‌فاز و تجهیزات الکتریکی تولید',
          ],
          ctaLabel: 'مشاهده کاتالوگ و مشخصات توربین‌ها',
          ctaHref: '/turbines',
          tone: 'accent' as const,
        },
        {
          id: 'electrical-engineering',
          title: 'محور دوم: مهندسی برق صنعتی و قدرت',
          subtitle: 'مطالعات سیستم قدرت، تولید، انتقال، توزیع و تجهیزات نیروگاهی',
          description:
            'طراحی، مطالعات و اجرای سیستم‌های تولید، انتقال و توزیع برق، تامین و راه‌اندازی تابلوها و تجهیزات برق صنعتی، مولدهای مقیاس کوچک (DG/CHP) و زیرساخت الکتریکی پروژه‌های نیروگاهی.',
          highlights: [
            'طراحی، اجرا و مطالعات سیستم قدرت در بخش تولید، انتقال و توزیع برق',
            'تجهیزات برق صنعتی، تابلوهای توزیع، کنترل، حفاظت و الکتریکال نیروگاهی',
            'مهندسی مولدهای مقیاس کوچک (DG)، تولید همزمان (CHP) و اتصال به شبکه صنعتی',
          ],
          ctaLabel: 'بررسی خدمات مهندسی برق صنعتی و قدرت',
          ctaHref: '/power-engineering',
          tone: 'hydro' as const,
        },
        {
          id: 'energy-consulting',
          title: 'مشاوره بهینه‌سازی مصرف انرژی، ممیزی انرژی و طراحی مزارع',
          subtitle: 'پیوند ممیزی انرژی صنعتی با طراحی مزارع تجدیدپذیر و سیستم‌های مدیریت هوشمند',
          description:
            'ارائه خدمات مشاوره تخصصی جهت کاهش تلفات الکتریکی و بهینه‌سازی مصرف انرژی در صنایع و ساختمان‌ها، طراحی سیستم‌های مدیریت هوشمند ساختمان (BMS) و امکان‌سنجی و طراحی مهندسی مزارع بادی و آبی.',
          highlights: [
            'ممیزی انرژی و کاهش مصرف با تولید پراکنده و انرژی‌های تجدیدپذیر',
            'امکان‌سنجی، مکان‌یابی و طراحی الکتریکال مزارع بادی، آبی و فتوولتائیک',
            'دارنده نشان برنز رتبه‌بندی تخصصی مدیریت بهینه‌سازی مصرف انرژی وزارت نفت',
          ],
          ctaLabel: 'درخواست ممیزی انرژی یا امکان‌سنجی مزرعه',
          ctaHref: '/contact?topic=energy-audit',
          tone: 'neutral' as const,
        },
      ],
    },
    powerSection: {
      homeTitle: 'مهندسی برق صنعتی، سیستم‌های قدرت و الکتریکال نیروگاهی',
      homeSubtitle:
        'مبتنی بر موضوع فعالیت مصوب در ماده ۲ اساسنامه رسمی شرکت و واحد تخصصی مهندسی برق صنعتی و قدرت، خدمات الکتریکال از مطالعات شبکه تا اجرای تابلوها و اتصال مولدها به بار صنعتی ارائه می‌شود.',
      viewFullPage: 'صفحه تخصصی برق صنعتی و قدرت',
      inquirePowerCta: 'استعلام پروژه برق صنعتی',
      pageTitle: 'مهندسی برق صنعتی و سیستم‌های قدرت',
      pageIntro:
        'واحد مهندسی برق صنعتی و قدرت شرکت یکتا انرژی سبز کاردو، طراحی، مطالعات و اجرای سیستم‌های تولید، انتقال و توزیع برق، تجهیزات برق صنعتی، زیرساخت الکتریکی نیروگاه‌ها و مولدهای مقیاس کوچک (DG/CHP) را مطابق استانداردهای مهندسی قدرت انجام می‌دهد.',
      bridgeTitle: 'زنجیره یکپارچه از شفت توربین و مولد تا شینه برق صنعتی',
      bridgeDescription:
        'تولید انرژی در توربین‌های بادی محور عمودی (خروجی سه‌فاز ۴۸ تا ۲۴۰ ولت) یا ژنراتورهای آبی ۳۰ کیلوواتی، بدون مهندسی دقیق الکترونیک قدرت، تابلوهای حفاظت، تثبیت ولتاژ/فرکانس و طراحی شبکه توزیع کارخانه قابل بهره‌برداری صنعتی نیست. تیم برق صنعتی شرکت هر دو بخش «مولد» و «شبکه قدرت و بار صنعتی» را به‌صورت یکپارچه مهندسی و اجرا می‌کند.',
      bridgeSteps: [
        {
          step: '۰۱',
          title: 'مولد و ژنراتور سه‌فاز',
          detail: 'ژنراتورهای سنکرون آهنربای دائم (PM)، مولدهای آبی پلتون و واحدهای مقیاس کوچک (DG / CHP).',
        },
        {
          step: '۰۲',
          title: 'تبدیل توان و تابلوهای حفاظت',
          detail: 'مبدل‌های توان، تابلوهای کنترل دور و ولتاژ، رله‌های حفاظتی، کلیدزنی و بانک ذخیره‌ساز صنعتی.',
        },
        {
          step: '۰۳',
          title: 'انتقال، توزیع و مدیریت بار',
          detail: 'شبکه توزیع داخلی کارخانه یا سایت، اصلاح توان، مدیریت هوشمند انرژی (BMS) و پایش بازده.',
        },
      ],
      domainsTitle: 'چهار حوزه عملیاتی مهندسی برق صنعتی و قدرت',
      domainsSubtitle:
        'تمامی خدمات زیر مستقیماً بر پایه بندهای رسمی موضوع فعالیت شرکت در اساسنامه ثبت‌شده (شماره ثبت ۱۰۵۲۸) و ساختار فنی شرکت تعریف شده‌اند.',
      domains: [
        {
          id: 'power-systems',
          topicKey: 'power-systems',
          title: 'طراحی، اجرا و مطالعات سیستم‌های قدرت',
          scope: 'تولید، انتقال و توزیع برق',
          description:
            'انجام مطالعات مهندسی سیستم قدرت، طراحی و اجرای شبکه‌های تولید، انتقال و توزیع برق برای سایت‌های صنعتی، کشاورزی و پروژه‌های تولید پراکنده با بهره‌گیری از نرم‌افزارهای تخصصی انرژی و قدرت.',
          deliverables: [
            'مطالعات سیستم قدرت، تحلیل بار، افت ولتاژ و هماهنگی حفاظت الکتریکی',
            'طراحی و اجرای شبکه‌های توزیع و خطوط تغذیه واحدهای صنعتی و مزارع انرژی',
            'مهندسی اتصال ایمن مولدهای تجدیدپذیر و دیزلی/گازی به شبکه مصرف‌کننده',
          ],
        },
        {
          id: 'industrial-equipment',
          topicKey: 'industrial-panels',
          title: 'تجهیزات برق صنعتی، تابلوها و الکتریکال نیروگاهی',
          scope: 'تجهیزات صنعتی و نیروگاهی',
          description:
            'طراحی، تامین، مونتاژ و راه‌اندازی تجهیزات برق صنعتی، تابلوهای برق قدرت و کنترل، و سیستم‌های الکتریکی مرتبط با پروژه‌های نیروگاهی بادی، آبی و صنعتی.',
          deliverables: [
            'طراحی و اجرای تابلوهای توزیع قدرت، حفاظت ژنراتور و کنترل صنعتی',
            'تامین و یکپارچه‌سازی تجهیزات الکتریکی مرتبط با تولید انرژی و ایستگاه‌های نیروگاهی',
            'نصب، آزمون تحویل‌گیری، ارتینگ صنعتی و پشتیبانی فنی بهره‌برداری',
          ],
        },
        {
          id: 'dg-chp',
          topicKey: 'dg-chp',
          title: 'مولدهای مقیاس کوچک (DG)، تولید همزمان (CHP) و هیبرید',
          scope: 'تولید پراکنده و بازیافت انرژی',
          description:
            'مطابق ماده ۲ اساسنامه شرکت، طراحی و اجرای واحدهای مولد مقیاس کوچک (DG)، تولید همزمان برق و حرارت (CHP) و سامانه‌های هیبرید بادی-خورشیدی-آبی جهت تامین پایدار برق صنایع انجام می‌شود.',
          deliverables: [
            'امکان‌سنجی فنی و طراحی الکتریکال مولدهای مقیاس کوچک (DG) و سیستم‌های CHP',
            'طراحی و اجرای واحدهای بازیافت انرژی و افزایش بازده الکتریکی و حرارتی',
            'یکپارچه‌سازی سیستم‌های فتوولتائیک و توربین‌های بادی در ریزشبکه‌های صنعتی',
          ],
        },
        {
          id: 'energy-bms',
          topicKey: 'energy-audit',
          title: 'ممیزی انرژی الکتریکی و مدیریت هوشمند ساختمان (BMS)',
          scope: 'بهینه‌سازی مصرف و کنترل هوشمند',
          description:
            'شناسایی گلوگاه‌های اتلاف توان الکتریکی در خطوط تولید و تاسیسات، طراحی و نظارت بر سیستم مدیریت هوشمند ساختمان (BMS) و ارائه راهکارهای اجرایی کاهش مصرف انرژی.',
          deliverables: [
            'ممیزی تخصصی مصرف برق صنعتی و تدوین طرح‌های اجرایی کاهش تلفات انرژی',
            'طراحی، نظارت و اجرای سیستم مدیریت هوشمند ساختمان (BMS) و تاسیسات پربازده',
            'پشتوانه تخصصی کسب نشان برنز مدیریت بهینه‌سازی مصرف انرژی از وزارت نفت',
          ],
        },
      ],
      matrixTitle: 'ماتریس مشخصات خدمات مهندسی برق صنعتی و سیستم قدرت',
      matrixSubtitle:
        'خلاصه دامنه فنی، خروجی مهندسی و مستندات قانونی هر سرویس برای کارفرمایان صنعتی و نیروگاهی.',
      matrixColumns: {
        domain: 'حوزه تخصصی',
        technicalScope: 'دامنه طراحی و اجرا',
        application: 'کاربرد هدف',
        legalBasis: 'مبنای مستند شرکت',
      },
      matrixRows: [
        {
          domain: 'شبکه‌های تولید، انتقال و توزیع',
          technicalScope: 'مطالعات سیستم قدرت، طراحی شبکه تغذیه، حفاظت و توزیع انرژی الکتریکی',
          application: 'شهرک‌ها و واحدهای صنعتی، مزارع بادی و آبی، سایت‌های خارج از شبکه',
          legalBasis: 'بند ۲ حوزه فعالیت و ماده ۲ اساسنامه (مطالعات سیستم قدرت)',
        },
        {
          domain: 'تجهیزات برق صنعتی و نیروگاهی',
          technicalScope: 'تابلوهای قدرت و کنترل، حفاظت ژنراتور سنکرون سه‌فاز، مبدل‌ها و تجهیزات تولید',
          application: 'نیروگاه‌های کوچک بادی (۱ تا ۲۰ کیلووات)، آبی (۳۰ کیلووات) و خطوط صنعتی',
          legalBasis: 'بندهای ۱ و ۲ حوزه فعالیت + مجوز واحد فناور پارک علم و فناوری',
        },
        {
          domain: 'تولید پراکنده (DG) و تولید همزمان (CHP)',
          technicalScope: 'طراحی الکتریکال مولد مقیاس کوچک، تولید همزمان برق و حرارت و بازیافت انرژی',
          application: 'کارخانجات، گلخانه‌های صنعتی، مجتمع‌های تولیدی و تاسیسات پرمصرف',
          legalBasis: 'ماده ۲ اساسنامه رسمی ثبت‌شده (شماره ثبت ۱۰۵۲۸)',
        },
        {
          domain: 'ممیزی انرژی و مدیریت هوشمند (BMS)',
          technicalScope: 'ممیزی مصرف برق، بهینه‌سازی بار، اتوماسیون و سیستم مدیریت هوشمند ساختمان',
          application: 'صنایع انرژی‌بر، ساختمان‌های اداری-تجاری و پروژه‌های کاهش پیک بار',
          legalBasis: 'ماده ۲ اساسنامه + نشان برنز شورای عالی انرژی و وزارت نفت',
        },
      ],
      processTitle: 'فرآیند اجرای پروژه‌های برق صنعتی و سیستم قدرت',
      processSteps: [
        {
          step: '۱',
          title: 'بازدید فنی و ممیزی بار',
          description: 'برداشت اطلاعات شبکه موجود، پروفیل بار مصرفی، محدودیت‌های ساختگاه و ظرفیت انشعاب.',
        },
        {
          step: '۲',
          title: 'مطالعات قدرت و طراحی الکتریکال',
          description: 'انجام محاسبات سیستم قدرت، انتخاب تجهیزات، طراحی نقشه‌های تک‌خطی و مدارک تابلو و حفاظت.',
        },
        {
          step: '۳',
          title: 'تامین، ساخت و راه‌اندازی',
          description: 'تامین و مونتاژ تجهیزات برق صنعتی، نصب، کابل‌کشی، ارتینگ و آزمون‌های ایمنی و عملکرد.',
        },
        {
          step: '۴',
          title: 'تحویل و پایش بهره‌وری',
          description: 'تحویل مستندات فنی، آموزش بهره‌بردار و پایش مستمر بازده الکتریکی و کاهش مصرف انرژی.',
        },
      ],
      ctaTitle: 'نیاز به طراحی سیستم قدرت، تابلو برق صنعتی یا ممیزی انرژی دارید؟',
      ctaDescription:
        'مشخصات بار الکتریکی، ظرفیت پروژه یا نیاز فنی واحد صنعتی خود را برای بررسی مستقیم توسط واحد مهندسی برق صنعتی و قدرت ارسال کنید.',
      ctaPrimary: 'ثبت استعلام برق صنعتی و قدرت',
      ctaSecondary: 'مشاهده مشخصات توربین‌ها',
    },
    turbinesSection: {
      title: 'توربین‌های بادی محور عمودی',
      description:
        'ساخته شده در شش ظرفیت استاندارد از ۱ تا ۲۰ کیلووات با ژنراتور سنکرون آهنربای دائم سه‌فاز و کارکرد کم‌صدا.',
      viewAll: 'مشاهده صفحه کامل توربین‌ها و کاتالوگ',
      pageTitle: 'توربین‌های بادی محور عمودی و توربین‌های آبی',
      pageIntro:
        'طراحی، مهندسی و تولید بومی توربین‌های بادی در ظرفیت‌های ۱ تا ۲۰ کیلووات و توربین‌های آبی متناسب با نیازهای صنعتی، کشاورزی و نیروگاهی در یکتا انرژی سبز کاردو.',
      hydroTitle: 'توربین‌های آبی و تجهیزات الکتریکی تولید برق',
      hydroDescription:
        'علاوه بر توربین‌های بادی محور عمودی، شرکت در زمینه طراحی، ساخت و راه‌اندازی توربین‌های آبی (از جمله پروژه آبی اجراشده به ظرفیت ۳۰ کیلووات با چرخ پلتون) و تجهیزات برق صنعتی مرتبط با تولید، حفاظت و توزیع برق فعالیت دارد.',
      brochureTitle: 'کاتالوگ فنی توربین‌های بادی',
      brochureDescription:
        'جدول مرجع مشخصات فنی شش مدل توربین بادی محور عمودی یکتا انرژی سبز کاردو (در مدل‌های ۵ تا ۲۰ کیلووات ولتاژ خروجی مجاز ۱۱۰/۲۲۰/۲۴۰ ولت صحیح است و نشانی و تلفن‌های به‌روز شرکت در بخش تماس درج شده‌اند).',
      brochureZoomLabel: 'بزرگ‌نمایی کاتالوگ فنی',
      advantages: [
        {
          title: 'عملکرد مستقل از جهت باد',
          description: 'طراحی محور عمودی باعث می‌شود توربین بدون نیاز به سیستم جهت‌یاب، از هر جهت وزش باد انرژی تولید کند.',
        },
        {
          title: 'شروع به کار در بادهای ملایم',
          description: 'سرعت باد شروع به کار حدود ۱.۵ متر بر ثانیه امکان بهره‌برداری در مناطق با باد متوسط و شهری را فراهم می‌کند.',
        },
        {
          title: 'سطح نویز بسیار پایین',
          description: 'کارکرد کم‌صدا با سطح نویز کمتر از ۴۰ دسی‌بل، مناسب برای نصب روی بام ساختمان‌ها و محیط‌های پیرامونی.',
        },
        {
          title: 'پایداری حرارتی و عمر طراحی ۲۰ ساله',
          description: 'پره‌های آلومینیوم و فولاد با قابلیت کارکرد در بازه دمایی ۴۰- تا ۸۰+ درجه سانتی‌گراد و سرعت باد ایمن ۳۵ متر بر ثانیه.',
        },
      ],
      explorer: {
        title: 'انتخاب و بررسی مدل توربین بادی محور عمودی',
        subtitle: 'برای مشاهده مشخصات مکانیکی و الکتریکی هر ظرفیت از ۱ تا ۲۰ کیلووات، مدل مورد نظر را انتخاب کنید.',
        selectedModel: 'مدل انتخاب‌شده',
        ratedPowerLabel: 'توان نامی مجاز',
        maxPowerLabel: 'حداکثر توان خروجی:',
        inquireCta: 'استعلام مهندسی این مدل',
        diameter: 'قطر توربین',
        bladeHeight: 'ارتفاع پره‌ها',
        bladeCount: 'تعداد پره‌ها',
        bladeCountSuffix: 'عدد',
        outputVoltage: 'ولتاژ خروجی مجاز',
        weightWithoutTower: 'وزن بدون برج',
        windSpeeds: 'سرعت باد (شروع / مجاز / ایمن)',
        tableTitle: 'جدول کامل مقایسه پارامترهای توربین‌های بادی',
        tableSubtitle:
          'مقادیر فنی مطابق کاتالوگ مهندسی شرکت یکتا انرژی سبز کاردو (جنس پره‌ها: آلومینیوم و فولاد، حداکثر دور: ۵۰۰ دور در دقیقه)',
        selectRowAria: 'انتخاب مدل',
        columns: {
          model: 'مدل',
          rated: 'توان نامی',
          max: 'توان ماکزیمم',
          diameter: 'قطر توربین',
          height: 'ارتفاع پره‌ها',
          blades: 'تعداد پره',
          voltage: 'ولتاژ خروجی',
          weight: 'وزن بدون برج',
        },
      },
      commonSpecs: [
        { label: 'نوع ژنراتور', value: 'ژنراتور سنکرون آهنربای دائم سه‌فاز (3 Phase AC PM Synchronous)' },
        { label: 'تنظیم سرعت', value: 'به‌طور خودکار در مقابل باد' },
        { label: 'سطح نویز', value: 'کمتر از ۴۰ دسی‌بل (بدون صدا)' },
        { label: 'دمای مجاز کارکرد', value: '۴۰- تا ۸۰+ درجه سانتی‌گراد' },
        { label: 'سرعت باد شروع به کار', value: 'حدود ۱.۵ متر بر ثانیه' },
        { label: 'عمر طراحی', value: '۲۰ سال' },
      ],
    },
    projectsSection: {
      title: 'پروژه‌های اجراشده و در دست اقدام',
      description:
        'مجموعه پروژه‌های آبی و بادی اجراشده به همراه مهندسی تجهیزات الکتریکی تولید و ۱۰ دستگاه توربین بادی در دست اقدام.',
      viewAll: 'جزئیات کامل پروژه‌ها',
      pageIntro:
        'گزارش مستند پروژه‌های آبی و بادی اجراشده و در حال اجرای یکتا انرژی سبز کاردو طی ۱۰ سال فعالیت مستمر از سال ۱۳۹۵ در کنار خدمات مهندسی برق صنعتی و سیستم‌های قدرت.',
      hydroBadge: 'پروژه اجراشده | انرژی آبی و ژنراتور صنعتی',
      hydroTitle: 'پروژه نیروگاه آبی ۳۰ کیلووات',
      hydroDescription:
        'طراحی، ساخت و راه‌اندازی توربین آبی به ظرفیت ۳۰ کیلووات به همراه مجموعه چرخ پلتون، سیستم انتقال نیرو، ژنراتور صنعتی و تجهیزات الکتریکی تحویل توان برای تولید پایدار برق آبی.',
      capacityLabel: 'ظرفیت نامی',
      capacityValue: '۳۰ کیلووات',
      statusLabel: 'وضعیت',
      statusCompleted: 'اجراشده',
      windBadge: 'انرژی بادی | محور عمودی',
      windTitle: '۳ توربین بادی اجراشده و ۱۰ دستگاه در دست اقدام',
      windDescription:
        'طراحی، ساخت و نصب ۳ دستگاه توربین بادی کم‌صدا با ژنراتور سه‌فاز روی بام و سایت‌های بادی، و اجرای ۱۰ دستگاه توربین بادی جدید در برنامه جاری شرکت.',
      installedLabel: 'اجراشده',
      installedValue: '۳ دستگاه',
      inProgressLabel: 'در دست اقدام',
      inProgressValue: '۱۰ دستگاه',
      electricalScopeTitle: 'پوشش مهندسی الکتریکال و برق صنعتی در پروژه‌ها',
      electricalScopeDescription:
        'در تمامی پروژه‌های نیروگاهی و صنعتی شرکت، طراحی سیستم قدرت، تابلوهای حفاظت و کنترل، یکپارچه‌سازی ژنراتور با بار یا شبکه توزیع و ممیزی مصرف انرژی توسط واحد مهندسی برق صنعتی و قدرت پشتیبانی می‌شود.',
      electricalScopeCta: 'مشاهده خدمات برق صنعتی و قدرت',
      farmCtaTitle: 'امکان‌سنجی مزارع تجدیدپذیر و اجرای پروژه‌های برق صنعتی',
      farmCtaDescription:
        'تیم مهندسی شرکت علاوه بر ساخت و نصب توربین، خدمات طراحی سیستم‌های تولید، انتقال و توزیع برق، تابلوهای صنعتی، مولدهای مقیاس کوچک (DG/CHP) و مشاوره بهینه‌سازی مصرف انرژی را ارائه می‌دهد.',
      farmCtaButton: 'هماهنگی جلسه فنی',
    },
    credentialsSection: {
      title: 'مجوزها، گواهینامه‌ها و اسناد رسمی',
      description:
        'واحد فناور مستقر در پارک علم و فناوری کردستان، دارای جواز تاسیس تولید توربین بادی از وزارت صمت، اساسنامه رسمی مهندسی سیستم قدرت و انرژی، و نشان برنز بهینه‌سازی مصرف انرژی از وزارت نفت.',
      viewAll: 'معرفی شرکت، ماموریت و ساختار سازمانی',
      zoomLabel: 'مشاهده با وضوح کامل',
      closeLabel: 'بستن پنجره سند',
      items: [
        {
          id: 'tech-park',
          title: 'مجوز واحد فناوری',
          issuer: 'پارک علم و فناوری کردستان',
          code: 'شماره ۱۴۰۴۲۱۲۰۰۴۲۹۳',
          summary: 'مجوز فعالیت به‌عنوان واحد فناور در زمینه تخصصی ماشین‌آلات و تجهیزات پیشرفته (قرارداد شماره ۰۱/۲۳۲/ص).',
          alt: 'مجوز واحد فناوری شرکت یکتا انرژی سبز کاردو از پارک علم و فناوری کردستان',
        },
        {
          id: 'establishment-license',
          title: 'جواز تاسیس واحد صنعتی',
          issuer: 'وزارت صنعت، معدن و تجارت استان کردستان',
          code: 'شماره ۳۹۹/۲۸۷۸۵ | مورخ ۱۴۰۲/۱۱/۳۰',
          summary: 'ویژه تولید، طراحی و مونتاژ توربین بادی با ظرفیت سالیانه ۱۰۰ دستگاه در شهرستان سنندج.',
          alt: 'جواز تاسیس تولید، طراحی و مونتاژ توربین بادی وزارت صمت',
        },
        {
          id: 'energy-award',
          title: 'گواهینامه طرح برگزیده و نشان برنز',
          issuer: 'وزارت نفت، شورای عالی انرژی کشور',
          code: 'شماره ۱۴۶۲۹۳ | مورخ ۱۴۰۳/۰۳/۲۳',
          summary: 'کسب نشان برنز اولین رتبه‌بندی شرکت‌ها و فعالان متخصص حوزه مدیریت بهینه‌سازی مصرف انرژی.',
          alt: 'گواهینامه طرح برگزیده و نشان برنز مدیریت بهینه‌سازی مصرف انرژی وزارت نفت',
        },
        {
          id: 'statute',
          title: 'اساسنامه رسمی شرکت',
          issuer: 'اداره ثبت شرکت‌ها و موسسات غیرتجاری سنندج',
          code: 'شماره ثبت ۱۰۵۲۸ | شناسه ملی ۱۴۰۰۶۱۳۶۶۶۲',
          summary:
            'اساسنامه مصوب سال ۱۳۹۵ شامل مطالعات و اجرای سیستم قدرت، مولد مقیاس کوچک (DG/CHP)، ممیزی انرژی، سیستم مدیریت هوشمند ساختمان و انرژی‌های تجدیدپذیر.',
          alt: 'اساسنامه رسمی شرکت یکتا انرژی سبز کاردو',
        },
      ],
    },
    aboutSection: {
      pageTitle: 'معرفی یکتا انرژی سبز کاردو',
      introSecondary:
        'این شرکت به‌عنوان واحد فناور مستقر در پارک علم و فناوری کردستان و دارنده جواز تاسیس تولید، طراحی و مونتاژ توربین بادی با ظرفیت سالیانه ۱۰۰ دستگاه از وزارت صمت، خدمات خود را بر دو محور مکمل «ساخت توربین‌های تجدیدپذیر» و «مهندسی برق صنعتی و سیستم‌های قدرت» متمرکز کرده است.',
      legalTitle: 'شناسنامه حقوقی شرکت',
      legalNameLabel: 'نام رسمی',
      regNoLabel: 'شماره ثبت',
      nationalIdLabel: 'شناسه ملی',
      foundedLabel: 'سال تاسیس',
      foundedValue: '۱۳۹۵ (۱۰ سال سابقه)',
      addressLabel: 'نشانی',
      missionVisionTitle: 'ماموریت و چشم‌انداز',
      missionTitle: 'ماموریت شرکت',
      missionText:
        'طراحی، مهندسی و تولید بومی توربین‌های بادی و آبی با کیفیت بالا، طراحی و اجرای سیستم‌های برق صنعتی، شبکه‌های تولید، انتقال و توزیع قدرت و ارائه مشاوره بهینه‌سازی مصرف انرژی برای صنایع و نیروگاه‌ها.',
      visionTitle: 'چشم‌انداز شرکت',
      visionText:
        'گسترش بهره‌برداری اقتصادی از ظرفیت‌های انرژی باد و آب، توسعه مهندسی سیستم‌های قدرت و تولید پراکنده (DG/CHP) و تبدیل‌شدن به مرجع مهندسی در زیرساخت الکتریکی تجدیدپذیر و مدیریت مصرف انرژی در کشور.',
      orgTitle: 'ساختار سازمانی',
      orgSubtitle: 'ساختار واحدهای تخصصی شرکت بر مبنای اساسنامه مصوب و مجوزهای تولیدی و مهندسی.',
      orgUnits: [
        {
          title: 'هیئت‌مدیره و مدیریت عامل',
          description: 'تعیین خط‌مشی، راهبری قراردادهای صنعتی و نیروگاهی و نمایندگی قانونی شرکت مطابق اساسنامه مصوب.',
        },
        {
          title: 'واحد طراحی و مهندسی توربین‌های بادی و آبی',
          description: 'طراحی آیرودینامیکی و مکانیکی توربین‌های محور عمودی (WT-1K تا WT-20K) و توربین‌های آبی پلتون.',
        },
        {
          title: 'واحد مهندسی برق صنعتی و سیستم‌های قدرت',
          description:
            'مطالعات سیستم قدرت، طراحی و اجرای شبکه‌های تولید، انتقال و توزیع برق، تابلوهای صنعتی، حفاظت نیروگاهی و مولدهای مقیاس کوچک (DG/CHP).',
        },
        {
          title: 'واحد مشاوره بهینه‌سازی انرژی، BMS و طراحی مزارع',
          description: 'ممیزی انرژی صنعتی، طراحی سیستم مدیریت هوشمند ساختمان و امکان‌سنجی مزارع بادی، آبی و خورشیدی.',
        },
        {
          title: 'واحد تولید، مونتاژ و پشتیبانی فنی',
          description: 'ساخت، مونتاژ، آزمون و راه‌اندازی توربین‌ها، تابلوها و تجهیزات الکتریکی در چارچوب جواز صنعتی.',
        },
      ],
      certsTitle: 'اساسنامه، مجوزها و گواهینامه‌ها',
      certsSubtitle: 'برای مطالعه دقیق جزئیات هر سند یا مجوز رسمی، روی تصویر آن کلیک کنید تا با وضوح کامل باز شود.',
    },
    ctaBand: {
      title: 'مشاوره توربین‌های تجدیدپذیر، برق صنعتی و سیستم‌های قدرت',
      description:
        'برای انتخاب ظرفیت توربین، طراحی شبکه‌های تولید، انتقال و توزیع برق، تابلوها و تجهیزات برق صنعتی، مولدهای DG/CHP یا ممیزی مصرف انرژی با مهندسان یکتا انرژی سبز کاردو تماس بگیرید.',
      primaryCta: 'ارسال درخواست مشاوره',
      directCall: 'تماس مستقیم:',
    },
    contactSection: {
      pageTitle: 'تماس با ما و درخواست مشاوره مهندسی',
      pageIntro:
        'برای استعلام مشخصات توربین‌های بادی و آبی، طراحی و اجرای پروژه‌های برق صنعتی و سیستم قدرت و یا مشاوره ممیزی مصرف انرژی از طریق راه‌های ارتباطی زیر با ما در تماس باشید.',
      directTitle: 'راه‌های ارتباطی مستقیم',
      phoneLabel: 'تلفن ثابت',
      mobileLabel: 'تلفن همراه',
      emailLabel: 'رایانامه رسمی',
      addressLabel: 'نشانی دفتر',
      legalTitle: 'اطلاعات ثبتی شرکت',
      companyLabel: 'نام شرکت',
      formTitle: 'ارسال درخواست مشاوره و استعلام فنی',
      formSubtitle:
        'اطلاعات پروژه خود را ثبت کنید تا مستقیماً در صندوق رسمی info@yektaenergykardo.ir ثبت و توسط واحد فنی مربوط بررسی شود.',
      nameLabel: 'نام و نام خانوادگی',
      namePlaceholder: 'مثال: علی محمدی',
      emailFieldLabel: 'ایمیل شما (اختیاری)',
      emailFieldPlaceholder: 'name@example.com',
      phoneFieldLabel: 'شماره تماس',
      phoneFieldPlaceholder: '09123456789',
      topicLabel: 'محور و موضوع درخواست',
      topicOptions: [
        { key: 'wind-turbine', label: 'استعلام توربین بادی محور عمودی (WT-1K تا WT-20K)' },
        { key: 'power-systems', label: 'مهندسی سیستم قدرت (تولید، انتقال و توزیع برق)' },
        { key: 'industrial-panels', label: 'تجهیزات برق صنعتی، تابلوها و الکتریکال نیروگاهی' },
        { key: 'dg-chp', label: 'مولد مقیاس کوچک (DG)، تولید همزمان (CHP) و اتصال به شبکه' },
        { key: 'hydro-turbine', label: 'طراحی و اجرای توربین و نیروگاه آبی' },
        { key: 'energy-audit', label: 'ممیزی انرژی صنعتی، بهینه‌سازی مصرف و سیستم BMS' },
        { key: 'farm-design', label: 'امکان‌سنجی و طراحی مزارع بادی و آبی' },
      ] as ContactTopicOption[],
      modelPrefillPrefix: 'مدل مورد استعلام:',
      detailsLabel: 'شرح کوتاه پروژه یا مشخصات بار الکتریکی',
      detailsPlaceholder: 'موقعیت پروژه، ظرفیت توان یا ولتاژ مورد نیاز، مشخصات شبکه/تابلو یا توضیحات فنی را بنویسید',
      submitBtn: 'ارسال درخواست',
      sendingBtn: 'در حال ارسال...',
      copyBtn: 'کپی متن درخواست',
      validationError: 'لطفاً نام، شماره تماس و شرح کوتاه پروژه را کامل وارد کنید.',
      successMessage: 'درخواست شما با موفقیت ثبت و ارسال شد. کارشناسان فنی ما در اسرع وقت با شما تماس می‌گیرند.',
      fallbackError: 'ارسال مستقیم با خطا روبه‌رو شد. می‌توانید از دکمه «کپی متن درخواست» یا تماس مستقیم استفاده کنید.',
      copiedMessage: 'متن درخواست کپی شد. می‌توانید آن را به info@yektaenergykardo.ir ارسال کنید.',
    },
    footer: {
      sectionsTitle: 'بخش‌های وب‌سایت',
      contactTitle: 'اطلاعات تماس',
      regLabel: 'شماره ثبت:',
      nationalIdLabel: 'شناسه ملی:',
      foundedLabel: 'آغاز فعالیت:',
      foundedPrefix: 'سال',
      phoneLabel: 'تلفن ثابت',
      mobileLabel: 'تلفن همراه',
      emailLabel: 'رایانامه رسمی',
      rights: 'تمامی حقوق محفوظ است.',
    },
    notFound: {
      code: '۴۰۴',
      title: 'صفحه مورد نظر یافت نشد',
      description: 'نشانی واردشده ممکن است تغییر کرده باشد یا در وب‌سایت وجود نداشته باشد. می‌توانید به صفحه اصلی بازگردید.',
      homeBtn: 'بازگشت به صفحه اصلی',
      contactBtn: 'تماس با ما',
    },
  },
  en: {
    siteName: 'Yekta Energy Sabz Kardo',
    fullName: 'Yekta Energy Sabz Kardo Co. (LLC)',
    tagline: 'Wind & Hydro Turbines · Industrial Power Engineering',
    registrationNo: '10528',
    nationalId: '14006136662',
    foundedYear: '2016 (1395 SH)',
    yearsActive: '10',
    address: 'Next to Elementary School, Mashahir-e Kord St., Dushan, Sanandaj, Kurdistan, Iran',
    phoneDisplay: '+98 87 3366 6710',
    mobileDisplay: '+98 917 761 2985',
    copyrightYear: '2026',
    skipToContent: 'Skip to main content',
    switchLangLabel: 'فارسی',
    switchLangAria: 'تغییر زبان به فارسی',
    nav: {
      home: 'Home',
      turbines: 'Turbines',
      power: 'Power Engineering',
      projects: 'Projects',
      about: 'About Us',
      contact: 'Contact',
      webmail: 'Webmail',
      cta: 'Engineering Consultation',
      mobileCta: 'Request Engineering Consultation',
      phoneLabel: 'Office Phone',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    meta: {
      homeTitle: 'Yekta Energy Sabz Kardo | Wind & Hydro Turbines & Industrial Power Engineering',
      homeDescription:
        'Active since 2016 (1395 SH) in Sanandaj, Yekta Energy Sabz Kardo specializes in vertical-axis wind and hydro turbine manufacturing, industrial & power electrical engineering (generation, transmission, distribution, plant switchgear), and energy optimization.',
      turbinesTitle: 'Vertical-Axis Wind & Hydro Turbines',
      turbinesDescription:
        'Technical specifications for WT-1K to WT-20K vertical-axis wind turbines (1 kW to 20 kW) and Pelton hydro turbines engineered by Yekta Energy Sabz Kardo.',
      powerTitle: 'Industrial & Power Electrical Engineering',
      powerDescription:
        'Power system studies, electrical generation, transmission and distribution networks, industrial switchgear and panels, power-plant electrical infrastructure, DG/CHP systems, and industrial energy audits.',
      projectsTitle: 'Completed & Active Engineering Projects',
      projectsDescription:
        '30 kW hydro power plant, 3 installed vertical-axis wind turbines, 10 wind turbines in progress, and industrial power engineering capabilities by Yekta Energy Sabz Kardo.',
      aboutTitle: 'About Us, Statute & Official Permits',
      aboutDescription:
        'Company profile, official Articles of Association, organizational structure, Kurdistan Science Park permit, Ministry of Industry license, and Ministry of Petroleum Bronze Award.',
      contactTitle: 'Contact & Technical Inquiry',
      contactDescription:
        'Direct phone numbers, Sanandaj office address, legal registration details, and engineering inquiry form for wind/hydro turbines and industrial power systems.',
      notFoundTitle: 'Page Not Found',
    },
    hero: {
      title: 'Wind & Hydro Turbine Manufacturing and Industrial Power Engineering',
      description:
        'Operating in Sanandaj since 2016 (1395 SH) with 10 years of continuous engineering experience, Yekta Energy Sabz Kardo delivers two integrated disciplines: domestic manufacturing of vertical-axis wind and hydro turbines, and industrial & power electrical engineering across generation, transmission, distribution, and plant systems.',
      primaryCta: 'Request Consultation',
      secondaryCta: 'Turbine Specs',
      tertiaryCta: 'Industrial Power Services',
      photoCaption:
        'Field photography of vertical-axis wind turbines and the 30 kW Pelton hydro power unit with industrial generator engineered by Yekta Energy Sabz Kardo',
    },
    metrics: [
      { value: '10 Years', label: 'Engineering Track Record', detail: 'Active since 2016 (1395 SH)' },
      { value: '30 kW', label: 'Hydro Power Plant', detail: '1 completed Pelton & generator unit' },
      { value: '3 + 10', label: 'Wind Turbines (Live / Active)', detail: '3 installed & 10 units in progress' },
      { value: '100 / yr', label: 'Licensed Turbine Capacity', detail: 'Industrial license & power systems' },
    ],
    servicesSection: {
      title: 'Dual Core Engineering Pillars & Consulting',
      description:
        'Yekta Energy Sabz Kardo bridges domestic renewable turbine manufacturing with industrial electrical power engineering for factories, agricultural sites, and distributed power plants.',
      items: [
        {
          id: 'power-generation',
          title: 'Pillar I: Power Generation & Turbines',
          subtitle: 'Design, engineering, and domestic turbine manufacturing',
          description:
            'Aerodynamic, mechanical, and electrical engineering of vertical-axis wind turbines and hydro turbines paired with permanent-magnet synchronous generators matched to local wind and water resources.',
          highlights: [
            'Vertical-axis wind turbines from 1 kW to 20 kW (WT-1K through WT-20K)',
            'Pelton hydro turbine design and fabrication (including a 30 kW commissioned plant)',
            '3-phase permanent-magnet synchronous generators and generation controls',
          ],
          ctaLabel: 'Explore turbine specs & catalog',
          ctaHref: '/en/turbines',
          tone: 'accent' as const,
        },
        {
          id: 'electrical-engineering',
          title: 'Pillar II: Industrial & Power Electrical Engineering',
          subtitle: 'Power system studies, generation, transmission, distribution & plant switchgear',
          description:
            'Engineering design, studies, and execution of electrical generation, transmission, and distribution networks, industrial electrical panels and protection equipment, distributed generation (DG/CHP), and power-plant electrical systems.',
          highlights: [
            'Power system studies and generation, transmission & distribution engineering',
            'Industrial electrical equipment, switchgear, control panels & plant protection',
            'Distributed generation (DG), combined heat & power (CHP) & grid integration',
          ],
          ctaLabel: 'Explore industrial power engineering',
          ctaHref: '/en/power-engineering',
          tone: 'hydro' as const,
        },
        {
          id: 'energy-consulting',
          title: 'Energy Optimization, Industrial Auditing & Farm Engineering',
          subtitle: 'Connecting industrial energy audits with renewable farm siting and BMS',
          description:
            'Specialized consulting for industrial electrical loss reduction, energy consumption auditing, Building Management Systems (BMS), and feasibility and electrical layout design for wind and hydro farms.',
          highlights: [
            'Industrial energy auditing and consumption optimization with renewable generation',
            'Feasibility, siting, and electrical engineering of wind, hydro, and PV systems',
            'Bronze Award recipient in the Ministry of Petroleum national energy optimization ranking',
          ],
          ctaLabel: 'Request energy audit or farm study',
          ctaHref: '/en/contact?topic=energy-audit',
          tone: 'neutral' as const,
        },
      ],
    },
    powerSection: {
      homeTitle: 'Industrial Electrical Engineering, Power Systems & Plant Infrastructure',
      homeSubtitle:
        'Grounded in Article 2 of the company Articles of Association and our dedicated Industrial & Power Electrical Engineering department, we engineer the full electrical chain from power system studies to industrial panels and generator integration.',
      viewFullPage: 'Industrial Power Engineering Page',
      inquirePowerCta: 'Inquire About Power Projects',
      pageTitle: 'Industrial & Power Electrical Engineering',
      pageIntro:
        'The Industrial & Power Electrical Engineering division at Yekta Energy Sabz Kardo executes power system studies, generation, transmission and distribution networks, industrial control and protection panels, power-plant electrical infrastructure, and distributed generation (DG/CHP) systems.',
      bridgeTitle: 'Integrated Engineering From Turbine Shaft to Industrial Busbar',
      bridgeDescription:
        'Generating electricity at a vertical-axis wind turbine (48 V to 240 V 3-phase AC) or a 30 kW hydro generator requires rigorous power electronics, generator protection panels, voltage/frequency stabilization, and plant distribution engineering before it can reliably serve industrial loads. Our electrical team engineers both the prime-mover generator interface and the downstream facility power network.',
      bridgeSteps: [
        {
          step: '01',
          title: '3-Phase Generators & Prime Movers',
          detail: '3-phase PM synchronous wind generators, Pelton hydro generators, and small-scale DG / CHP units.',
        },
        {
          step: '02',
          title: 'Power Conversion & Protection Panels',
          detail: 'Power conditioning, voltage/speed regulation panels, protective relaying, switchgear, and storage.',
        },
        {
          step: '03',
          title: 'Distribution Network & Load Management',
          detail: 'Facility distribution feeders, power efficiency optimization, smart BMS controls, and monitoring.',
        },
      ],
      domainsTitle: 'Four Core Disciplines in Industrial & Power Engineering',
      domainsSubtitle:
        'Every capability below is directly authorized under the company’s registered Articles of Association (Reg. No. 10528) and active engineering departments.',
      domains: [
        {
          id: 'power-systems',
          topicKey: 'power-systems',
          title: 'Power System Studies, Generation, Transmission & Distribution',
          scope: 'Grid & Distribution Engineering',
          description:
            'Comprehensive power system analysis, design, and execution of electrical generation, transmission, and distribution networks for industrial sites, agricultural facilities, and distributed power plants.',
          deliverables: [
            'Power system studies, load-flow evaluation, voltage-drop analysis, and protection coordination',
            'Design and execution of electrical distribution networks and industrial feeder lines',
            'Safe electrical interconnection of renewable and distributed generators with facility loads',
          ],
        },
        {
          id: 'industrial-equipment',
          topicKey: 'industrial-panels',
          title: 'Industrial Electrical Equipment, Panels & Plant Systems',
          scope: 'Switchgear & Power-Plant Electrical',
          description:
            'Design, procurement, assembly, and commissioning of industrial electrical equipment, power distribution and control panels, and electrical balance-of-plant infrastructure.',
          deliverables: [
            'Industrial power distribution boards, generator protection panels, and control cabinets',
            'Electrical equipment supply and integration for wind, hydro, and industrial generation stations',
            'Site installation, grounding systems, acceptance testing, and operational technical support',
          ],
        },
        {
          id: 'dg-chp',
          topicKey: 'dg-chp',
          title: 'Distributed Generation (DG), CHP & Hybrid Microgrids',
          scope: 'Small-Scale Generation & Energy Recovery',
          description:
            'Authorized under Article 2 of our official statute for small-scale distributed generation (DG), combined heat and power (CHP), energy recovery units, and hybrid wind-hydro-solar electrical systems.',
          deliverables: [
            'Technical feasibility and electrical engineering for small-scale DG and CHP systems',
            'Energy recovery unit integration to raise overall electrical and thermal plant efficiency',
            'Hybrid renewable microgrid integration combining wind turbines, hydro units, and PV arrays',
          ],
        },
        {
          id: 'energy-bms',
          topicKey: 'energy-audit',
          title: 'Industrial Electrical Auditing & Smart Building Management (BMS)',
          scope: 'Efficiency & Automated Control',
          description:
            'Diagnosing electrical losses across industrial machinery and facilities, engineering smart Building Management Systems (BMS), and executing measurable energy optimization upgrades.',
          deliverables: [
            'Industrial electrical energy audits and practical loss-reduction engineering plans',
            'Design, supervision, and implementation of smart Building Management Systems (BMS)',
            'Backed by the Ministry of Petroleum & Supreme Energy Council Bronze Award (Cert. No. 146293)',
          ],
        },
      ],
      matrixTitle: 'Industrial & Power Electrical Engineering Scope Matrix',
      matrixSubtitle:
        'Summary of technical scope, target industrial applications, and verified corporate credentials.',
      matrixColumns: {
        domain: 'Engineering Discipline',
        technicalScope: 'Design & Execution Scope',
        application: 'Target Application',
        legalBasis: 'Verified Corporate Basis',
      },
      matrixRows: [
        {
          domain: 'Generation, Transmission & Distribution',
          technicalScope: 'Power system studies, feeder design, electrical protection, and distribution execution',
          application: 'Industrial plants, wind & hydro farms, and remote/off-grid facilities',
          legalBasis: 'Core Scope Item 2 & Statute Art. 2 (Power System Studies)',
        },
        {
          domain: 'Industrial Equipment & Plant Electrical',
          technicalScope: 'Power & control panels, 3-phase PM generator protection, converters, and plant gear',
          application: '1–20 kW wind stations, 30 kW hydro plants, and manufacturing lines',
          legalBasis: 'Core Scope Items 1 & 2 + Kurdistan Science Park Tech Permit',
        },
        {
          domain: 'Distributed Generation (DG) & CHP',
          technicalScope: 'Small-scale DG electrical engineering, combined heat & power, and energy recovery',
          application: 'Factories, industrial greenhouses, commercial complexes, and process plants',
          legalBasis: 'Registered Articles of Association Art. 2 (Reg. No. 10528)',
        },
        {
          domain: 'Energy Auditing & Smart BMS',
          technicalScope: 'Electrical load auditing, efficiency optimization, and smart building/facility control',
          application: 'Energy-intensive industries, commercial buildings, and peak-load reduction',
          legalBasis: 'Statute Art. 2 + Ministry of Petroleum Bronze Award',
        },
      ],
      processTitle: 'Execution Workflow for Industrial Power Projects',
      processSteps: [
        {
          step: '1',
          title: 'Site Survey & Load Audit',
          description: 'Inspecting existing electrical infrastructure, load profiles, site constraints, and utility capacity.',
        },
        {
          step: '2',
          title: 'Power Studies & Electrical Design',
          description: 'Running power system calculations, equipment sizing, single-line diagrams, and panel protection specs.',
        },
        {
          step: '3',
          title: 'Supply, Assembly & Commissioning',
          description: 'Supplying and assembling industrial electrical panels, cabling, grounding, and functional safety tests.',
        },
        {
          step: '4',
          title: 'Handover & Efficiency Monitoring',
          description: 'Delivering as-built documentation, operator training, and ongoing electrical performance verification.',
        },
      ],
      ctaTitle: 'Planning a Power System, Industrial Panel, or Energy Audit Project?',
      ctaDescription:
        'Share your facility load requirements, target voltage/capacity, or plant scope for a direct review by our Industrial & Power Electrical Engineering team.',
      ctaPrimary: 'Submit Power Engineering Inquiry',
      ctaSecondary: 'Explore Turbine Specifications',
    },
    turbinesSection: {
      title: 'Vertical-Axis Wind Turbines',
      description:
        'Engineered across six standard capacities from 1 kW to 20 kW with 3-phase permanent magnet synchronous generators and low-noise operation.',
      viewAll: 'View full turbine specifications & brochure',
      pageTitle: 'Vertical-Axis Wind Turbines & Hydro Systems',
      pageIntro:
        'Domestic engineering and manufacturing of vertical-axis wind turbines (1 kW to 20 kW) and hydro turbines for industrial, agricultural, and off-grid power generation.',
      hydroTitle: 'Hydro Turbines & Power Generation Electrical Equipment',
      hydroDescription:
        'Alongside vertical-axis wind turbines, Yekta Energy Sabz Kardo designs, fabricates, and commissions hydro turbines (including a completed 30 kW Pelton hydro project) and industrial electrical protection and distribution equipment.',
      brochureTitle: 'Original Engineering Specification Sheet',
      brochureDescription:
        'Official technical specification sheet covering all six vertical-axis wind turbine models (note: 5–20 kW rated output voltage is 110 V / 220 V / 240 V; current Sanandaj office contact details are listed on the Contact page).',
      brochureZoomLabel: 'Inspect specification sheet',
      advantages: [
        {
          title: 'Omnidirectional Wind Capture',
          description: 'Vertical-axis geometry operates independently of wind direction without requiring mechanical yaw mechanisms.',
        },
        {
          title: '1.5 m/s Low Cut-in Speed',
          description: 'Starts generating at approximately 1.5 m/s wind speed, enabling practical output in urban and moderate-wind corridors.',
        },
        {
          title: 'Quiet Operation Under 40 dB',
          description: 'Acoustic output below 40 dB makes rooftop and near-building installations viable without noise disruption.',
        },
        {
          title: '20-Year Design Life & Thermal Resilience',
          description: 'Aluminum-steel blades rated for -40°C to +80°C operation and 35 m/s survival wind speed.',
        },
      ],
      explorer: {
        title: 'Interactive Wind Turbine Model Explorer',
        subtitle: 'Select any capacity from 1 kW to 20 kW to inspect exact mechanical and electrical parameters.',
        selectedModel: 'Selected Model',
        ratedPowerLabel: 'Rated Power',
        maxPowerLabel: 'Maximum Output:',
        inquireCta: 'Request Technical Quote',
        diameter: 'Rotor Diameter',
        bladeHeight: 'Blade Height',
        bladeCount: 'Blade Count',
        bladeCountSuffix: 'blades',
        outputVoltage: 'Output Voltage',
        weightWithoutTower: 'Weight (excl. Tower)',
        windSpeeds: 'Wind Speed (Cut-in / Rated / Survival)',
        tableTitle: 'Full Parameter Comparison Matrix',
        tableSubtitle:
          'Verified specifications from Yekta Energy Sabz Kardo engineering catalog (Blade material: Aluminum-Steel, Max RPM: 500 r/min)',
        selectRowAria: 'Select model',
        columns: {
          model: 'Model',
          rated: 'Rated Power',
          max: 'Max Power',
          diameter: 'Diameter',
          height: 'Blade Height',
          blades: 'Blades',
          voltage: 'Output Voltage',
          weight: 'Weight (No Tower)',
        },
      },
      commonSpecs: [
        { label: 'Generator Type', value: '3-Phase AC PM Synchronous Generator' },
        { label: 'Speed Regulation', value: 'Automatic wind-load speed regulation' },
        { label: 'Noise Level', value: 'Under 40 dB (silent operation)' },
        { label: 'Operating Temperature', value: '-40°C to +80°C' },
        { label: 'Cut-in Wind Speed', value: 'Approx. 1.5 m/s' },
        { label: 'Design Life', value: '20 Years' },
      ],
    },
    projectsSection: {
      title: 'Completed & Active Projects',
      description:
        'Documented hydro and wind installations paired with industrial power generation equipment, alongside 10 wind turbines currently in progress.',
      viewAll: 'View project details',
      pageIntro:
        'Verified record of hydro and wind installations completed and underway at Yekta Energy Sabz Kardo over 10 years since 2016 (1395 SH), supported by our Industrial & Power Electrical Engineering division.',
      hydroBadge: 'Completed | Hydro Power & Industrial Generator',
      hydroTitle: '30 kW Hydro Power Project',
      hydroDescription:
        'Design, fabrication, and commissioning of a 30 kW hydro turbine unit featuring a Pelton runner assembly, power transmission drive, industrial generator, and electrical power delivery gear.',
      capacityLabel: 'Rated Capacity',
      capacityValue: '30 kW',
      statusLabel: 'Status',
      statusCompleted: 'Completed',
      windBadge: 'Wind Power | Vertical-Axis',
      windTitle: '3 Installed Wind Turbines & 10 Units in Progress',
      windDescription:
        'Engineering, fabrication, and installation of 3 low-noise 3-phase vertical-axis wind turbines on rooftop and hillside sites, plus 10 additional wind turbines currently in progress.',
      installedLabel: 'Installed',
      installedValue: '3 Units',
      inProgressLabel: 'In Progress',
      inProgressValue: '10 Units',
      electricalScopeTitle: 'Electrical & Industrial Power Engineering Support',
      electricalScopeDescription:
        'Every turbine and plant deployment is backed by our Industrial & Power Electrical Engineering unit covering power system design, protection and control panels, load/grid interconnection, and energy efficiency auditing.',
      electricalScopeCta: 'View Industrial Power Services',
      farmCtaTitle: 'Renewable Farm Design & Industrial Electrical Projects',
      farmCtaDescription:
        'Beyond turbine manufacturing, our engineers execute generation, transmission, and distribution networks, industrial electrical panels, DG/CHP systems, and energy optimization audits.',
      farmCtaButton: 'Schedule Technical Review',
    },
    credentialsSection: {
      title: 'Official Permits, Certificates & Statute',
      description:
        'Accredited technology unit at Kurdistan Science & Technology Park, licensed by the Ministry of Industry for 100 wind turbines/year, chartered for power system studies & DG/CHP, and Bronze Award recipient from the Ministry of Petroleum.',
      viewAll: 'Company profile, mission & org structure',
      zoomLabel: 'Inspect full resolution',
      closeLabel: 'Close document viewer',
      items: [
        {
          id: 'tech-park',
          title: 'Technology Unit Permit',
          issuer: 'Kurdistan Science & Technology Park',
          code: 'Permit No. 1404212004293',
          summary:
            'Official permit to operate as a technology unit in advanced machinery and equipment (Contract No. 01/232/S).',
          alt: 'Technology Unit Permit issued by Kurdistan Science and Technology Park',
        },
        {
          id: 'establishment-license',
          title: 'Industrial Establishment License',
          issuer: 'Ministry of Industry, Mine & Trade (Kurdistan)',
          code: 'License No. 399/28785 | 2024-02-19',
          summary:
            'Authorizing design, manufacturing, and assembly of wind turbines with an annual production capacity of 100 units in Sanandaj.',
          alt: 'Industrial Establishment License for wind turbine manufacturing',
        },
        {
          id: 'energy-award',
          title: 'Selected Project Certificate & Bronze Award',
          issuer: 'Ministry of Petroleum, Supreme Energy Council',
          code: 'Certificate No. 146293 | 2024-06-12',
          summary:
            'Bronze Award in the inaugural national ranking of specialized companies in energy consumption optimization management.',
          alt: 'Bronze Award certificate in energy optimization management from the Ministry of Petroleum',
        },
        {
          id: 'statute',
          title: 'Official Articles of Association',
          issuer: 'Sanandaj Companies Registration Office',
          code: 'Reg. No. 10528 | National ID 14006136662',
          summary:
            'Registered 2016 Articles of Association covering power system studies and execution, distributed generation (DG/CHP), energy auditing, smart BMS, and renewable energy.',
          alt: 'Official Articles of Association of Yekta Energy Sabz Kardo',
        },
      ],
    },
    aboutSection: {
      pageTitle: 'About Yekta Energy Sabz Kardo',
      introSecondary:
        'Operating as an accredited technology unit at Kurdistan Science & Technology Park with an industrial establishment license for 100 wind turbines per year from the Ministry of Industry, Mine & Trade, the company structures its engineering operations around two complementary pillars: renewable turbine manufacturing and industrial & power electrical engineering.',
      legalTitle: 'Corporate Registration Profile',
      legalNameLabel: 'Legal Name',
      regNoLabel: 'Registration No.',
      nationalIdLabel: 'National ID',
      foundedLabel: 'Established',
      foundedValue: '2016 / 1395 SH (10 years)',
      addressLabel: 'Office Address',
      missionVisionTitle: 'Mission & Vision',
      missionTitle: 'Mission',
      missionText:
        'Design, engineer, and domestically manufacture high-reliability wind and hydro turbines, execute industrial electrical and power system networks (generation, transmission, and distribution), and deliver practical energy optimization consulting.',
      visionTitle: 'Vision',
      visionText:
        'Expand economical utilization of wind and hydro resources, advance distributed power engineering (DG/CHP) and industrial electrical reliability, and serve as a trusted engineering partner for renewable infrastructure and energy management.',
      orgTitle: 'Organizational Structure',
      orgSubtitle: 'Functional engineering and production departments grounded in the company statute and industrial license.',
      orgUnits: [
        {
          title: 'Board of Directors & Executive Management',
          description: 'Strategic direction, industrial and power-plant contract governance, and legal representation under the company statute.',
        },
        {
          title: 'Wind & Hydro Turbine Engineering Department',
          description: 'Aerodynamic and mechanical design of vertical-axis wind turbines (WT-1K to WT-20K) and Pelton hydro turbines.',
        },
        {
          title: 'Industrial & Power Electrical Engineering Department',
          description:
            'Power system studies, generation, transmission, and distribution networks, industrial panels, plant electrical protection, and DG/CHP systems.',
        },
        {
          title: 'Energy Optimization, BMS & Farm Design Consulting',
          description: 'Industrial energy audits, smart Building Management Systems (BMS), and wind, hydro, and solar farm engineering.',
        },
        {
          title: 'Manufacturing, Assembly & Technical Support',
          description: 'Fabrication, assembly, testing, and commissioning of turbines, panels, and electrical equipment under the industrial license.',
        },
      ],
      certsTitle: 'Statute, Permits & Certificates',
      certsSubtitle: 'Select any official permit or certificate below to inspect it at full resolution.',
    },
    ctaBand: {
      title: 'Turbine Engineering, Industrial Electrical & Power System Consulting',
      description:
        'Contact Yekta Energy Sabz Kardo engineers for turbine sizing, power generation/transmission/distribution design, industrial panels, DG/CHP systems, or industrial energy audits.',
      primaryCta: 'Send Engineering Inquiry',
      directCall: 'Direct Call:',
    },
    contactSection: {
      pageTitle: 'Contact & Engineering Consultation',
      pageIntro:
        'Reach our engineering team in Sanandaj for wind and hydro turbine inquiries, industrial & power electrical engineering projects, or energy optimization audits.',
      directTitle: 'Direct Contact Channels',
      phoneLabel: 'Office Phone',
      mobileLabel: 'Mobile',
      emailLabel: 'Official Email',
      addressLabel: 'Office Address',
      legalTitle: 'Legal Identifiers',
      companyLabel: 'Company',
      formTitle: 'Send a Technical Inquiry',
      formSubtitle:
        'Submit your project requirements below to deliver your inquiry directly to info@yektaenergykardo.ir.',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Ali Mohammadi',
      emailFieldLabel: 'Your Email (optional)',
      emailFieldPlaceholder: 'name@example.com',
      phoneFieldLabel: 'Phone Number',
      phoneFieldPlaceholder: '+98 912 345 6789',
      topicLabel: 'Engineering Discipline & Topic',
      topicOptions: [
        { key: 'wind-turbine', label: 'Vertical-Axis Wind Turbine Inquiry (WT-1K to WT-20K)' },
        { key: 'power-systems', label: 'Power Systems Engineering (Generation, Transmission & Distribution)' },
        { key: 'industrial-panels', label: 'Industrial Electrical Equipment, Panels & Plant Systems' },
        { key: 'dg-chp', label: 'Distributed Generation (DG), CHP & Grid Integration' },
        { key: 'hydro-turbine', label: 'Hydro Turbine & Micro-Hydro Power Project' },
        { key: 'energy-audit', label: 'Industrial Energy Audit, Optimization & Smart BMS' },
        { key: 'farm-design', label: 'Wind & Hydro Farm Feasibility & Engineering' },
      ] as ContactTopicOption[],
      modelPrefillPrefix: 'Selected Turbine Model:',
      detailsLabel: 'Project Summary or Electrical Load Requirements',
      detailsPlaceholder: 'Share site location, target kW/voltage capacity, panel/network requirements, or project notes',
      submitBtn: 'Send Inquiry',
      sendingBtn: 'Sending...',
      copyBtn: 'Copy Inquiry Text',
      validationError: 'Please enter your name, phone number, and a brief project summary.',
      successMessage: 'Your inquiry has been received and logged. Our engineering team will respond shortly.',
      fallbackError: 'Direct submission was unavailable. You can copy the inquiry text or email info@yektaenergykardo.ir directly.',
      copiedMessage: 'Inquiry text copied. You can paste and send it to info@yektaenergykardo.ir.',
    },
    footer: {
      sectionsTitle: 'Site Navigation',
      contactTitle: 'Contact Details',
      regLabel: 'Reg. No.:',
      nationalIdLabel: 'National ID:',
      foundedLabel: 'Active Since:',
      foundedPrefix: '',
      phoneLabel: 'Office Phone',
      mobileLabel: 'Mobile',
      emailLabel: 'Official Email',
      rights: 'All rights reserved.',
    },
    notFound: {
      code: '404',
      title: 'Page Not Found',
      description: 'The requested page does not exist or may have moved. Return to the homepage to continue.',
      homeBtn: 'Back to Home',
      contactBtn: 'Contact Us',
    },
  },
} as const;

export function getContent(locale: Locale) {
  return content[locale];
}
