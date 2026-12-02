/**
 * Verified company, product, project, and credential data for
 * شرکت یکتا انرژی سبز کاردو (Yekta Energy Sabz Kardo).
 * Single source of truth: 1.docx in repository root.
 */

export const company = {
  nameFa: 'یکتا انرژی سبز کاردو',
  fullNameFa: 'شرکت یکتا انرژی سبز کاردو (با مسئولیت محدود)',
  nameEn: 'Yekta Energy Sabz Kardo',
  domain: 'yektaenergykardo.ir',
  url: 'https://yektaenergykardo.ir',
  email: 'info@yektaenergykardo.ir',
  registrationNo: '۱۰۵۲۸',
  registrationNoLatin: '10528',
  nationalId: '۱۴۰۰۶۱۳۶۶۶۲',
  nationalIdLatin: '14006136662',
  foundedYear: '۱۳۹۵',
  foundedYearGregorian: '2016',
  yearsActive: '۱۰',
  address: 'سنندج، دوشان، خیابان مشاهیر کرد، جنب مدرسه ابتدایی',
  phoneDisplay: '۰۸۷۳۳۶۶۶۷۱۰',
  phoneHref: 'tel:+988733666710',
  mobileDisplay: '۰۹۱۷۷۶۱۲۹۸۵',
  mobileHref: 'tel:+989177612985',
  aboutSummary:
    'شرکت یکتا انرژی سبز کاردو به مدت ۱۰ سال (از سال ۱۳۹۵) در زمینه طراحی، مهندسی و تولید توربین‌های بادی و آبی، مهندسی برق صنعتی و قدرت و همچنین مشاوره در خصوص بهینه‌سازی مصرف انرژی فعالیت می‌کند.',
} as const;

export const metrics = [
  {
    value: '۱۰ سال',
    label: 'سابقه فعالیت مستمر',
    detail: 'از سال ۱۳۹۵ در کردستان',
  },
  {
    value: '۳۰ کیلووات',
    label: 'پروژه نیروگاه آبی',
    detail: '۱ پروژه اجراشده با توربین آبی',
  },
  {
    value: '۳ دستگاه',
    label: 'توربین بادی اجراشده',
    detail: 'طراحی و نصب توربین محور عمودی',
  },
  {
    value: '۱۰ دستگاه',
    label: 'توربین بادی در دست اقدام',
    detail: 'در مرحله طراحی و اجرا',
  },
] as const;

export const serviceDomains = [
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
] as const;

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
    bladeCount: '۱۲',
    cutInSpeed: '1.5 m/s',
    ratedWindSpeed: '12 m/s',
    survivalWindSpeed: '35 m/s',
    maxRpm: '500 r/min',
    outputVoltage: '48 V',
    weightWithoutTower: '350 kg',
    bladeMaterial: 'آلومینیوم - فولاد',
  },
  {
    model: 'WT-2K',
    ratedPower: '2 kW',
    maxPower: '2.2 kW',
    diameter: '3.2 m',
    bladeHeight: '2 m',
    bladeCount: '۱۲',
    cutInSpeed: '1.5 m/s',
    ratedWindSpeed: '12 m/s',
    survivalWindSpeed: '35 m/s',
    maxRpm: '500 r/min',
    outputVoltage: '48 V',
    weightWithoutTower: '450 kg',
    bladeMaterial: 'آلومینیوم - فولاد',
  },
  {
    model: 'WT-3K',
    ratedPower: '3 kW',
    maxPower: '3.5 kW',
    diameter: '4 m',
    bladeHeight: '2 m',
    bladeCount: '۱۲',
    cutInSpeed: '1.5 m/s',
    ratedWindSpeed: '12 m/s',
    survivalWindSpeed: '35 m/s',
    maxRpm: '500 r/min',
    outputVoltage: '96 V / 120 V',
    weightWithoutTower: '700 kg',
    bladeMaterial: 'آلومینیوم - فولاد',
  },
  {
    model: 'WT-5K',
    ratedPower: '5 kW',
    maxPower: '5.5 kW',
    diameter: '6.2 m',
    bladeHeight: '2.5 m',
    bladeCount: '۱۲',
    cutInSpeed: '1.5 m/s',
    ratedWindSpeed: '12 m/s',
    survivalWindSpeed: '35 m/s',
    maxRpm: '500 r/min',
    outputVoltage: '110 V / 220 V / 240 V',
    weightWithoutTower: '1000 kg',
    bladeMaterial: 'آلومینیوم - فولاد',
  },
  {
    model: 'WT-10K',
    ratedPower: '10 kW',
    maxPower: '12 kW',
    diameter: '7 m',
    bladeHeight: '3.2 m',
    bladeCount: '۱۲',
    cutInSpeed: '1.5 m/s',
    ratedWindSpeed: '12 m/s',
    survivalWindSpeed: '35 m/s',
    maxRpm: '500 r/min',
    outputVoltage: '110 V / 220 V / 240 V',
    weightWithoutTower: '1300 kg',
    bladeMaterial: 'آلومینیوم - فولاد',
  },
  {
    model: 'WT-20K',
    ratedPower: '20 kW',
    maxPower: '23 kW',
    diameter: '9 m',
    bladeHeight: '5 m',
    bladeCount: '۱۶',
    cutInSpeed: '1.5 m/s',
    ratedWindSpeed: '12 m/s',
    survivalWindSpeed: '35 m/s',
    maxRpm: '500 r/min',
    outputVoltage: '110 V / 220 V / 240 V',
    weightWithoutTower: '1500 kg',
    bladeMaterial: 'آلومینیوم - فولاد',
  },
];

export const windTurbineCommonSpecs = [
  { label: 'نوع ژنراتور', value: 'ژنراتور سنکرون آهنربای دائم سه‌فاز (3 Phase AC PM Synchronous)' },
  { label: 'تنظیم سرعت', value: 'به‌طور خودکار در مقابل باد' },
  { label: 'سطح نویز', value: 'کمتر از ۴۰ دسی‌بل (بدون صدا)' },
  { label: 'دمای مجاز کارکرد', value: '۴۰- تا ۸۰+ درجه سانتی‌گراد' },
  { label: 'سرعت باد شروع به کار', value: 'حدود ۱.۵ متر بر ثانیه' },
  { label: 'عمر طراحی', value: '۲۰ سال' },
] as const;

export const windTurbineAdvantages = [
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
] as const;

export const orgUnits = [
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
] as const;

export const missionVision = {
  mission:
    'طراحی، مهندسی و تولید بومی توربین‌های بادی و آبی با کیفیت بالا، اجرای پروژه‌های مهندسی برق صنعتی و قدرت و ارائه خدمات مشاوره بهینه‌سازی مصرف انرژی برای توسعه تولید پاک و پایدار.',
  vision:
    'گسترش بهره‌برداری اقتصادی از ظرفیت‌های محلی انرژی باد و آب در کردستان و سراسر کشور، ارتقای ظرفیت تولید سالیانه توربین‌های بادی و تبدیل‌شدن به مرجع مهندسی در طراحی مزارع تجدیدپذیر و مدیریت مصرف انرژی.',
} as const;
