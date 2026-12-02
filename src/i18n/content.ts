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
    tagline: 'طراحی و تولید توربین‌های بادی و آبی',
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
      homeTitle: 'یکتا انرژی سبز کاردو | طراحی و تولید توربین‌های بادی و آبی',
      homeDescription:
        'شرکت یکتا انرژی سبز کاردو به مدت ۱۰ سال (از سال ۱۳۹۵) در زمینه طراحی، مهندسی و تولید توربین‌های بادی و آبی، مهندسی برق صنعتی و قدرت و مشاوره بهینه‌سازی مصرف انرژی فعالیت می‌کند.',
      turbinesTitle: 'توربین‌های بادی و آبی',
      turbinesDescription:
        'مشخصات فنی توربین‌های بادی محور عمودی از ۱ تا ۲۰ کیلووات و توربین‌های آبی شرکت یکتا انرژی سبز کاردو.',
      projectsTitle: 'پروژه‌ها',
      projectsDescription:
        'پروژه آبی ۳۰ کیلوواتی، ۳ دستگاه توربین بادی اجراشده و ۱۰ دستگاه توربین بادی در دست اقدام شرکت یکتا انرژی سبز کاردو.',
      aboutTitle: 'معرفی شرکت',
      aboutDescription:
        'معرفی شرکت یکتا انرژی سبز کاردو، اساسنامه، ساختار سازمانی، گواهینامه‌ها، ماموریت و چشم‌انداز.',
      contactTitle: 'تماس با ما',
      contactDescription:
        'اطلاعات تماس، نشانی و فرم درخواست مشاوره مهندسی شرکت یکتا انرژی سبز کاردو در سنندج.',
      notFoundTitle: 'صفحه مورد نظر یافت نشد',
    },
    hero: {
      title: 'طراحی و تولید توربین‌های بادی و آبی و مهندسی برق صنعتی',
      description:
        'شرکت یکتا انرژی سبز کاردو از سال ۱۳۹۵ با ۱۰ سال سابقه تخصصی در سنندج، در حوزه طراحی، مهندسی و ساخت توربین‌های بادی محور عمودی و توربین‌های آبی، سیستم‌های برق صنعتی و قدرت و مشاوره بهینه‌سازی مصرف انرژی فعالیت می‌کند.',
      primaryCta: 'درخواست مشاوره مهندسی',
      secondaryCta: 'مشخصات فنی توربین‌ها',
      photoCaption:
        'تصاویر واقعی از توربین‌های بادی محور عمودی و توربین آبی ۳۰ کیلوواتی طراحی و اجراشده توسط یکتا انرژی سبز کاردو',
    },
    metrics: [
      { value: '۱۰ سال', label: 'سابقه فعالیت مستمر', detail: 'از سال ۱۳۹۵ در کردستان' },
      { value: '۳۰ کیلووات', label: 'پروژه نیروگاه آبی', detail: '۱ پروژه اجراشده با توربین آبی' },
      { value: '۳ دستگاه', label: 'توربین بادی اجراشده', detail: 'طراحی و نصب توربین محور عمودی' },
      { value: '۱۰ دستگاه', label: 'توربین بادی در دست اقدام', detail: 'در مرحله طراحی و اجرا' },
    ],
    servicesSection: {
      title: 'حوزه‌های فعالیت و خدمات مهندسی',
      description:
        'تمرکز فنی شرکت بر تولید بومی تجهیزات انرژی تجدیدپذیر، اجرای سیستم‌های برق صنعتی و کاهش مصرف انرژی در مقیاس صنعتی و نیروگاهی است.',
      items: [
        {
          id: 'power-generation',
          title: 'تولید انرژی و توربین‌ها',
          subtitle: 'طراحی، مهندسی و ساخت بومی توربین‌های تجدیدپذیر',
          description:
            'طراحی، مهندسی و تولید توربین‌های بادی محور عمودی و توربین‌های آبی به همراه تجهیزات الکتریکی مرتبط با تولید انرژی پاک، متناسب با اقلیم و ظرفیت باد و آب منطقه.',
          highlights: [
            'طراحی و تولید توربین‌های بادی از ۱ تا ۲۰ کیلووات',
            'طراحی و ساخت توربین‌های آبی تا ظرفیت ۳۰ کیلووات و بیشتر',
            'تامین ژنراتورهای سنکرون آهنربای دائم و تجهیزات کنترلی تولید',
          ],
          tone: 'accent' as const,
        },
        {
          id: 'electrical-engineering',
          title: 'مهندسی برق صنعتی و قدرت',
          subtitle: 'سیستم‌های تولید، انتقال، توزیع و نیروگاهی',
          description:
            'طراحی و اجرای سیستم‌های تولید، انتقال و توزیع برق، تامین و راه‌اندازی تجهیزات برق صنعتی و سیستم‌های الکتریکی مرتبط با پروژه‌های نیروگاهی.',
          highlights: [
            'طراحی و اجرای شبکه‌های تولید، انتقال و توزیع برق',
            'تجهیزات برق صنعتی، تابلوها و سیستم‌های حفاظتی',
            'مهندسی سیستم‌های الکتریکی پروژه‌های نیروگاهی',
          ],
          tone: 'hydro' as const,
        },
        {
          id: 'energy-consulting',
          title: 'مشاوره بهینه‌سازی مصرف انرژی و طراحی مزارع',
          subtitle: 'ممیزی انرژی و مهندسی مزارع بادی و آبی',
          description:
            'ارائه خدمات تخصصی مشاوره در خصوص بهینه‌سازی و کاهش مصرف انرژی و همچنین مشاوره، امکان‌سنجی و طراحی مزارع بادی و آبی برای واحدهای صنعتی، کشاورزی و ساختمانی.',
          highlights: [
            'ممیزی و بهینه‌سازی مصرف انرژی با کمک انرژی‌های تجدیدپذیر',
            'امکان‌سنجی، مکان‌یابی و طراحی مهندسی مزارع بادی و آبی',
            'دارنده نشان برنز رتبه‌بندی فعالان بهینه‌سازی مصرف انرژی وزارت نفت',
          ],
          tone: 'neutral' as const,
        },
      ],
    },
    turbinesSection: {
      title: 'توربین‌های بادی محور عمودی',
      description:
        'ساخته شده در شش ظرفیت استاندارد از ۱ تا ۲۰ کیلووات با ژنراتور سنکرون آهنربای دائم سه‌فاز و کارکرد کم‌صدا.',
      viewAll: 'مشاهده صفحه کامل توربین‌ها و کاتالوگ',
      pageTitle: 'توربین‌های بادی محور عمودی و توربین‌های آبی',
      pageIntro:
        'طراحی، مهندسی و تولید بومی توربین‌های بادی در ظرفیت‌های ۱ تا ۲۰ کیلووات و توربین‌های آبی متناسب با نیازهای صنعتی، کشاورزی و نیروگاهی در یکتا انرژی سبز کاردو.',
      hydroTitle: 'توربین‌های آبی و تجهیزات تولید برق',
      hydroDescription:
        'علاوه بر توربین‌های بادی محور عمودی، شرکت در زمینه طراحی، ساخت و راه‌اندازی توربین‌های آبی (از جمله پروژه آبی اجراشده به ظرفیت ۳۰ کیلووات) و تجهیزات الکتریکی مرتبط با تولید، انتقال و توزیع برق فعالیت دارد.',
      brochureTitle: 'کاتالوگ فنی توربین‌های بادی',
      brochureDescription:
        'تصویر کاتالوگ اصلی مشخصات فنی و جدول پارامترهای شش مدل توربین بادی محور عمودی شرکت یکتا انرژی سبز کاردو.',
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
        subtitle: 'برای مشاهده مشخصات فنی هر ظرفیت از ۱ تا ۲۰ کیلووات، مدل مورد نظر را انتخاب کنید.',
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
      description: 'مجموعه پروژه‌های آبی و بادی اجراشده توسط تیم مهندسی شرکت در کنار ۱۰ دستگاه توربین بادی در دست اقدام.',
      viewAll: 'جزئیات کامل پروژه‌ها',
      pageIntro: 'گزارش مستند پروژه‌های آبی و بادی اجراشده و در حال اجرای یکتا انرژی سبز کاردو طی ۱۰ سال فعالیت از سال ۱۳۹۵.',
      hydroBadge: 'پروژه اجراشده | انرژی آبی',
      hydroTitle: 'پروژه نیروگاه آبی ۳۰ کیلووات',
      hydroDescription:
        'طراحی، ساخت و راه‌اندازی توربین آبی به ظرفیت ۳۰ کیلووات به همراه مجموعه چرخ پلتون، انتقال نیرو و ژنراتور صنعتی برای تولید پایدار برق آبی.',
      capacityLabel: 'ظرفیت نامی',
      capacityValue: '۳۰ کیلووات',
      statusLabel: 'وضعیت',
      statusCompleted: 'اجراشده',
      windBadge: 'انرژی بادی | محور عمودی',
      windTitle: '۳ توربین بادی اجراشده و ۱۰ دستگاه در دست اقدام',
      windDescription:
        'طراحی، ساخت و نصب ۳ دستگاه توربین بادی کم‌صدا روی بام و سایت‌های بادی و اجرای ۱۰ دستگاه توربین بادی جدید در برنامه جاری شرکت.',
      installedLabel: 'اجراشده',
      installedValue: '۳ دستگاه',
      inProgressLabel: 'در دست اقدام',
      inProgressValue: '۱۰ دستگاه',
      farmCtaTitle: 'امکان‌سنجی و طراحی مزارع بادی و آبی',
      farmCtaDescription:
        'تیم مهندسی شرکت علاوه بر ساخت و نصب توربین، خدمات مشاوره در خصوص بهینه‌سازی مصرف انرژی، طراحی مزارع بادی و آبی و اجرای سیستم‌های برق صنعتی مرتبط با پروژه‌های نیروگاهی را ارائه می‌دهد.',
      farmCtaButton: 'هماهنگی جلسه فنی',
    },
    credentialsSection: {
      title: 'مجوزها، گواهینامه‌ها و اسناد رسمی',
      description:
        'واحد فناور مستقر در پارک علم و فناوری کردستان، دارای جواز تاسیس تولید توربین بادی از وزارت صمت و نشان برنز بهینه‌سازی مصرف انرژی از وزارت نفت.',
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
          summary: 'اساسنامه شرکت یکتا انرژی سبز کاردو (با مسئولیت محدود) ثبت‌شده در سال ۱۳۹۵ با موضوع فعالیت انرژی‌های تجدیدپذیر و بهینه‌سازی مصرف انرژی.',
          alt: 'اساسنامه رسمی شرکت یکتا انرژی سبز کاردو',
        },
      ],
    },
    aboutSection: {
      pageTitle: 'معرفی یکتا انرژی سبز کاردو',
      introSecondary:
        'این شرکت به‌عنوان واحد فناور مستقر در پارک علم و فناوری کردستان و دارنده جواز تاسیس تولید، طراحی و مونتاژ توربین بادی با ظرفیت سالیانه ۱۰۰ دستگاه از وزارت صنعت، معدن و تجارت فعالیت می‌کند.',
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
        'طراحی، مهندسی و تولید بومی توربین‌های بادی و آبی با کیفیت بالا، اجرای پروژه‌های مهندسی برق صنعتی و قدرت و ارائه خدمات مشاوره بهینه‌سازی مصرف انرژی برای توسعه تولید پاک و پایدار.',
      visionTitle: 'چشم‌انداز شرکت',
      visionText:
        'گسترش بهره‌برداری اقتصادی از ظرفیت‌های محلی انرژی باد و آب در کردستان و سراسر کشور، ارتقای ظرفیت تولید سالیانه توربین‌های بادی و تبدیل‌شدن به مرجع مهندسی در طراحی مزارع تجدیدپذیر و مدیریت مصرف انرژی.',
      orgTitle: 'ساختار سازمانی',
      orgSubtitle: 'ساختار واحدهای تخصصی شرکت بر مبنای اساسنامه مصوب و مجوزهای تولیدی و مهندسی.',
      orgUnits: [
        {
          title: 'هیئت‌مدیره و مدیریت عامل',
          description: 'تعیین خط‌مشی، راهبری قراردادهای پژوهشی و صنعتی و نمایندگی قانونی شرکت مطابق اساسنامه مصوب.',
        },
        {
          title: 'واحد طراحی و مهندسی توربین‌های بادی و آبی',
          description: 'طراحی آیرودینامیکی و مکانیکی توربین‌های محور عمودی (WT-1K تا WT-20K) و توربین‌های آبی پلتون.',
        },
        {
          title: 'واحد مهندسی برق صنعتی و قدرت',
          description: 'طراحی و اجرای سیستم‌های تولید، انتقال، توزیع برق، تابلوهای صنعتی و تجهیزات الکتریکی نیروگاهی.',
        },
        {
          title: 'واحد مشاوره بهینه‌سازی مصرف انرژی و طراحی مزارع',
          description: 'ممیزی انرژی، کاهش مصرف با انرژی‌های تجدیدپذیر و امکان‌سنجی و طراحی مزارع بادی و آبی.',
        },
        {
          title: 'واحد تولید، مونتاژ و پشتیبانی فنی',
          description: 'ساخت، مونتاژ و آزمون توربین‌ها و تجهیزات الکتریکی در چارچوب جواز تاسیس واحد صنعتی.',
        },
      ],
      certsTitle: 'اساسنامه، مجوزها و گواهینامه‌ها',
      certsSubtitle: 'برای مطالعه دقیق جزئیات هر سند یا مجوز رسمی، روی تصویر آن کلیک کنید تا با وضوح کامل باز شود.',
    },
    ctaBand: {
      title: 'مشاوره طراحی مزرعه بادی، آبی یا بهینه‌سازی انرژی',
      description:
        'برای دریافت مشاوره تخصصی در زمینه انتخاب ظرفیت توربین، امکان‌سنجی مزارع بادی و آبی یا اجرای سیستم‌های برق صنعتی با کارشناسان یکتا انرژی سبز کاردو تماس بگیرید.',
      primaryCta: 'ارسال درخواست مشاوره',
      directCall: 'تماس مستقیم:',
    },
    contactSection: {
      pageTitle: 'تماس با ما و درخواست مشاوره مهندسی',
      pageIntro:
        'برای استعلام مشخصات توربین‌های بادی و آبی، مشاوره بهینه‌سازی مصرف انرژی و یا همکاری در پروژه‌های برق صنعتی از طریق راه‌های ارتباطی زیر در تماس باشید.',
      directTitle: 'راه‌های ارتباطی مستقیم',
      phoneLabel: 'تلفن ثابت',
      mobileLabel: 'تلفن همراه',
      emailLabel: 'رایانامه رسمی',
      addressLabel: 'نشانی دفتر',
      legalTitle: 'اطلاعات ثبتی شرکت',
      companyLabel: 'نام شرکت',
      formTitle: 'ارسال درخواست مشاوره و استعلام فنی',
      formSubtitle:
        'اطلاعات پروژه خود را ثبت کنید تا مستقیماً به صندوق رسمی info@yektaenergykardo.ir ارسال و ثبت شود.',
      nameLabel: 'نام و نام خانوادگی',
      namePlaceholder: 'مثال: علی محمدی',
      emailFieldLabel: 'ایمیل شما (اختیاری)',
      emailFieldPlaceholder: 'name@example.com',
      phoneFieldLabel: 'شماره تماس',
      phoneFieldPlaceholder: '09123456789',
      topicLabel: 'موضوع درخواست',
      topics: [
        'استعلام توربین بادی محور عمودی (WT-1K تا WT-20K)',
        'طراحی و اجرای توربین و پروژه آبی',
        'مشاوره بهینه‌سازی مصرف انرژی و ممیزی انرژی',
        'مشاوره و طراحی مزارع بادی و آبی',
        'مهندسی برق صنعتی و قدرت',
      ],
      detailsLabel: 'شرح کوتاه پروژه یا نیاز فنی',
      detailsPlaceholder: 'موقعیت جغرافیایی، ظرفیت تقریبی مورد نیاز یا توضیحات پروژه را بنویسید',
      submitBtn: 'ارسال درخواست',
      sendingBtn: 'در حال ارسال...',
      copyBtn: 'کپی متن درخواست',
      validationError: 'لطفاً نام، شماره تماس و شرح کوتاه پروژه را کامل وارد کنید.',
      successMessage: 'درخواست شما با موفقیت ثبت و ارسال شد. کارشناسان ما در اسرع وقت با شما تماس می‌گیرند.',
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
    tagline: 'Wind & Hydro Turbine Engineering',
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
      homeTitle: 'Yekta Energy Sabz Kardo | Wind & Hydro Turbine Engineering',
      homeDescription:
        'Yekta Energy Sabz Kardo has 10 years of experience since 2016 (1395 SH) in wind and hydro turbine design and manufacturing, industrial power engineering, and energy optimization consulting.',
      turbinesTitle: 'Wind & Hydro Turbines',
      turbinesDescription:
        'Technical specifications for WT-1K to WT-20K vertical-axis wind turbines and hydro turbines engineered by Yekta Energy Sabz Kardo.',
      projectsTitle: 'Projects',
      projectsDescription:
        '30 kW hydro power project, 3 installed vertical-axis wind turbines, and 10 wind turbines currently in progress by Yekta Energy Sabz Kardo.',
      aboutTitle: 'About Us',
      aboutDescription:
        'Company profile, official statute, organizational structure, Kurdistan Science Park permit, Ministry of Industry license, and Ministry of Petroleum award.',
      contactTitle: 'Contact Us',
      contactDescription:
        'Direct phone numbers, Sanandaj office address, legal registration details, and engineering consultation request form for Yekta Energy Sabz Kardo.',
      notFoundTitle: 'Page Not Found',
    },
    hero: {
      title: 'Wind & Hydro Turbine Manufacturing and Industrial Power Engineering',
      description:
        'Operating in Sanandaj since 2016 (1395 SH) with 10 years of continuous engineering experience, Yekta Energy Sabz Kardo designs and manufactures vertical-axis wind turbines and hydro turbines, executes industrial power systems, and delivers energy optimization consulting.',
      primaryCta: 'Request Consultation',
      secondaryCta: 'Explore Turbine Specs',
      photoCaption:
        'Field photography of vertical-axis wind turbines and the 30 kW hydro turbine engineered and deployed by Yekta Energy Sabz Kardo',
    },
    metrics: [
      { value: '10 Years', label: 'Continuous Operation', detail: 'Active since 2016 (1395 SH)' },
      { value: '30 kW', label: 'Hydro Power Project', detail: '1 completed hydro turbine plant' },
      { value: '3 Units', label: 'Installed Wind Turbines', detail: 'Vertical-axis deployments' },
      { value: '10 Units', label: 'Wind Turbines in Progress', detail: 'Under active design & delivery' },
    ],
    servicesSection: {
      title: 'Core Engineering Domains & Services',
      description:
        'Focused on domestic manufacturing of renewable generation equipment, industrial electrical power engineering, and measurable energy consumption reduction.',
      items: [
        {
          id: 'power-generation',
          title: 'Power Generation & Turbines',
          subtitle: 'Design, engineering, and domestic manufacturing',
          description:
            'Design, engineering, and production of vertical-axis wind turbines and hydro turbines along with associated electrical generation equipment tailored to site wind and water profiles.',
          highlights: [
            'Vertical-axis wind turbines from 1 kW to 20 kW (WT-1K through WT-20K)',
            'Hydro turbine design and fabrication including 30 kW Pelton systems',
            '3-phase permanent magnet synchronous generators and power controls',
          ],
          tone: 'accent' as const,
        },
        {
          id: 'electrical-engineering',
          title: 'Industrial & Power Electrical Engineering',
          subtitle: 'Generation, transmission, distribution, and plant systems',
          description:
            'Design and implementation of electrical generation, transmission, and distribution systems, industrial electrical equipment, and power-plant electrical infrastructure.',
          highlights: [
            'Power generation, transmission, and distribution engineering',
            'Industrial electrical equipment, switchgear, and protection panels',
            'Electrical systems engineering for power plant projects',
          ],
          tone: 'hydro' as const,
        },
        {
          id: 'energy-consulting',
          title: 'Energy Optimization & Wind/Hydro Farm Consulting',
          subtitle: 'Energy auditing and renewable farm engineering',
          description:
            'Specialized consulting for energy consumption optimization and feasibility, siting, and engineering design of wind and hydro farms for industrial, agricultural, and commercial facilities.',
          highlights: [
            'Energy auditing and consumption reduction with renewable generation',
            'Feasibility studies and engineering design of wind and hydro farms',
            'Bronze Award recipient in the Ministry of Petroleum energy optimization ranking',
          ],
          tone: 'neutral' as const,
        },
      ],
    },
    turbinesSection: {
      title: 'Vertical-Axis Wind Turbines',
      description:
        'Engineered across six standard capacities from 1 kW to 20 kW with 3-phase permanent magnet synchronous generators and low-noise operation.',
      viewAll: 'View full turbine specifications & brochure',
      pageTitle: 'Vertical-Axis Wind Turbines & Hydro Systems',
      pageIntro:
        'Domestic engineering and manufacturing of vertical-axis wind turbines (1 kW to 20 kW) and hydro turbines for industrial, agricultural, and off-grid power generation.',
      hydroTitle: 'Hydro Turbines & Generation Equipment',
      hydroDescription:
        'Alongside vertical-axis wind turbines, Yekta Energy Sabz Kardo designs, fabricates, and commissions hydro turbines — including a completed 30 kW hydro project — and related power generation electrical equipment.',
      brochureTitle: 'Original Engineering Brochure',
      brochureDescription:
        'Official technical specification sheet covering all six vertical-axis wind turbine models manufactured by Yekta Energy Sabz Kardo.',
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
        'Documented hydro and wind installations delivered by our engineering team, alongside 10 wind turbines currently in progress.',
      viewAll: 'View project details',
      pageIntro:
        'Verified record of hydro and wind installations completed and underway at Yekta Energy Sabz Kardo over 10 years since 2016 (1395 SH).',
      hydroBadge: 'Completed | Hydro Power',
      hydroTitle: '30 kW Hydro Power Project',
      hydroDescription:
        'Design, fabrication, and commissioning of a 30 kW hydro turbine unit featuring a Pelton runner assembly, belt drive transmission, and industrial generator.',
      capacityLabel: 'Rated Capacity',
      capacityValue: '30 kW',
      statusLabel: 'Status',
      statusCompleted: 'Completed',
      windBadge: 'Wind Power | Vertical-Axis',
      windTitle: '3 Installed Wind Turbines & 10 Units in Progress',
      windDescription:
        'Engineering, fabrication, and installation of 3 low-noise vertical-axis wind turbines on rooftop and hillside sites, plus 10 additional wind turbines currently in progress.',
      installedLabel: 'Installed',
      installedValue: '3 Units',
      inProgressLabel: 'In Progress',
      inProgressValue: '10 Units',
      farmCtaTitle: 'Wind & Hydro Farm Feasibility and Engineering',
      farmCtaDescription:
        'Beyond turbine manufacturing, our engineers provide energy optimization consulting, wind and hydro farm design, and industrial power plant electrical engineering.',
      farmCtaButton: 'Schedule Technical Review',
    },
    credentialsSection: {
      title: 'Official Permits, Certificates & Statute',
      description:
        'Registered technology unit at Kurdistan Science & Technology Park, licensed by the Ministry of Industry for 100 wind turbines/year, and Bronze Award recipient from the Ministry of Petroleum.',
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
            'Registered Articles of Association of Yekta Energy Sabz Kardo Co. (LLC), established in 2016 (1395 SH) for renewable energy and energy efficiency.',
          alt: 'Official Articles of Association of Yekta Energy Sabz Kardo',
        },
      ],
    },
    aboutSection: {
      pageTitle: 'About Yekta Energy Sabz Kardo',
      introSecondary:
        'Operating as an accredited technology unit at Kurdistan Science & Technology Park, the company holds an industrial establishment license from the Ministry of Industry, Mine & Trade for designing, manufacturing, and assembling up to 100 wind turbines per year.',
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
        'Design, engineer, and domestically manufacture high-reliability wind and hydro turbines, deliver industrial power engineering systems, and provide practical energy optimization consulting for sustainable power generation.',
      visionTitle: 'Vision',
      visionText:
        'Expand economical utilization of local wind and hydro resources across Kurdistan and Iran, scale annual turbine manufacturing capacity, and serve as a trusted engineering partner for renewable farm design and energy management.',
      orgTitle: 'Organizational Structure',
      orgSubtitle: 'Functional engineering and production departments grounded in the company statute and industrial license.',
      orgUnits: [
        {
          title: 'Board of Directors & Executive Management',
          description: 'Strategic direction, industrial and research contract governance, and legal representation under the company statute.',
        },
        {
          title: 'Wind & Hydro Turbine Engineering Department',
          description: 'Aerodynamic and mechanical design of vertical-axis wind turbines (WT-1K to WT-20K) and Pelton hydro turbines.',
        },
        {
          title: 'Industrial & Power Electrical Engineering Department',
          description: 'Design and execution of generation, transmission, distribution networks, industrial panels, and power plant systems.',
        },
        {
          title: 'Energy Optimization & Farm Design Consulting',
          description: 'Energy audits, renewable-assisted consumption reduction, and wind/hydro farm siting and engineering.',
        },
        {
          title: 'Manufacturing, Assembly & Technical Support',
          description: 'Fabrication, assembly, and testing of turbines and electrical equipment under the industrial establishment license.',
        },
      ],
      certsTitle: 'Statute, Permits & Certificates',
      certsSubtitle: 'Select any official permit or certificate below to inspect it at full resolution.',
    },
    ctaBand: {
      title: 'Wind/Hydro Farm Design or Energy Optimization Consulting',
      description:
        'Contact Yekta Energy Sabz Kardo engineers for turbine sizing, wind and hydro farm feasibility, or industrial electrical power projects.',
      primaryCta: 'Send Consultation Request',
      directCall: 'Direct Call:',
    },
    contactSection: {
      pageTitle: 'Contact & Engineering Consultation',
      pageIntro:
        'Reach our engineering team in Sanandaj for wind and hydro turbine inquiries, energy optimization audits, or industrial power engineering.',
      directTitle: 'Direct Contact Channels',
      phoneLabel: 'Office Phone',
      mobileLabel: 'Mobile',
      emailLabel: 'Official Email',
      addressLabel: 'Office Address',
      legalTitle: 'Legal Identifiers',
      companyLabel: 'Company',
      formTitle: 'Send a Technical Inquiry',
      formSubtitle:
        'Submit your project details below to deliver your inquiry directly to info@yektaenergykardo.ir.',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Ali Mohammadi',
      emailFieldLabel: 'Your Email (optional)',
      emailFieldPlaceholder: 'name@example.com',
      phoneFieldLabel: 'Phone Number',
      phoneFieldPlaceholder: '+98 912 345 6789',
      topicLabel: 'Inquiry Topic',
      topics: [
        'Vertical-Axis Wind Turbine Inquiry (WT-1K to WT-20K)',
        'Hydro Turbine & Micro-Hydro Project',
        'Energy Consumption Optimization & Audit Consulting',
        'Wind & Hydro Farm Feasibility & Design',
        'Industrial & Power Electrical Engineering',
      ],
      detailsLabel: 'Project Summary or Technical Requirements',
      detailsPlaceholder: 'Share site location, approximate target capacity, or project notes',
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
