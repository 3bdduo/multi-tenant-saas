"use client";

import { useState } from "react";
import Link from "next/link";

/* ─────────────────────────────────────────────────────────────────────────────
   Landing page — cream / light green / deep green
   Reference: approved mockup (Nabd "مرج")
───────────────────────────────────────────────────────────────────────────── */

const HERO_IMAGE =
  "https://images.pexels.com/photos/39192382/pexels-photo-39192382.jpeg?auto=compress&cs=tinysrgb&w=1400";
const STEPS_IMAGE =
  "https://images.unsplash.com/photo-1665231795856-769fb08a90bc?w=1100&q=75&auto=format&fit=crop";

const SPECIALTIES = [
  {
    title: "باطنة وجهاز هضمي",
    desc: "تشخيص وعلاج الأمراض الباطنية والمزمنة ومتابعة السكري والضغط",
    tag: "الأكثر طلباً",
    icon: <path d="M3 12h4l2-4 3 8 2-4h7" />,
  },
  {
    title: "طب الأطفال وحديثي الولادة",
    desc: "رعاية شاملة لصحة الطفل، جداول التطعيمات، ومتابعة النمو البدني",
    tag: "رعاية وقائية",
    icon: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6.5 20c0-3 2.5-5.5 5.5-5.5S17.5 17 17.5 20" />
      </>
    ),
  },
  {
    title: "أمراض القلب والأوعية",
    desc: "فحوصات تخطيط القلب، قياس الإجهاد، ومتابعة صحة الشرايين وضغط الدم",
    tag: "استشاريون معتمدون",
    icon: <path d="M12 20s-7-4.4-7-9.4A3.9 3.9 0 0 1 12 7a3.9 3.9 0 0 1 7 3.6c0 5-7 9.4-7 9.4z" />,
  },
  {
    title: "جراحة العظام والمفاصل",
    desc: "علاج آلام المفاصل والعمود الفقري وإصابات الملاعب والكسور والتأهيل",
    tag: "متاح الآن",
    icon: (
      <>
        <path d="M4.5 6.5 6.5 4.5l3 3-2 2 5 5 2-2 3 3-2 2" />
        <circle cx="18" cy="6" r="1.6" />
        <circle cx="6" cy="18" r="1.6" />
      </>
    ),
  },
  {
    title: "طب وجراحة العيون",
    desc: "فحص قاع العين، قياس النظر، تصحيح الإبصار بالليزر، وعلاج المياه البيضاء",
    tag: "تقنيات حديثة",
    icon: (
      <>
        <path d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12z" />
        <circle cx="12" cy="12" r="2.4" />
      </>
    ),
  },
  {
    title: "طب وجراحة الأسنان",
    desc: "علاج الجذور، زراعة الأسنان، تقويم الفكين، وجلسات التنظيف والتبييض",
    tag: "عناية متكاملة",
    icon: (
      <path d="M7 3.5c-2 0-3.5 1.6-3.5 3.6 0 3 1.2 4 1.6 6.3.3 1.8.4 4.4 1.5 4.4 1.1 0 1-3.5 2.4-3.5s1.3 3.5 2.4 3.5c1.1 0 1.2-2.6 1.5-4.4.4-2.3 1.6-3.3 1.6-6.3 0-2-1.5-3.6-3.5-3.6-1.2 0-1.5.5-2 .5s-.8-.5-2-.5z" />
    ),
  },
  {
    title: "المخ والأعصاب",
    desc: "تشخيص وعلاج الصداع المزمن، اضطرابات النوم، والاعتلال العصبي الحركي",
    tag: "فحوصات دقيقة",
    icon: (
      <>
        <path d="M12 5.5a3.5 3.5 0 0 1 3.5 3.5c0 1 .5 1.5 1.2 2 .9.6 1.3 1.4 1.3 2.5 0 2-1.6 3.5-3.6 3.5h-4.8C7.6 17 6 15.5 6 13.5c0-1.1.4-1.9 1.3-2.5.7-.5 1.2-1 1.2-2A3.5 3.5 0 0 1 12 5.5z" />
        <path d="M12 5.5V3" />
      </>
    ),
  },
  {
    title: "النساء والولادة",
    desc: "متابعة دورية للحمل، رعاية ما قبل الولادة، وفحوصات السونار رباعي الأبعاد",
    tag: "رعاية مستمرة",
    icon: (
      <>
        <circle cx="12" cy="8" r="3.6" />
        <path d="M12 11.6v7.4M9 16.5h6" />
      </>
    ),
  },
];

const TRUST_BAR = [
  { value: "24/7", label: "استجابة طبية" },
  { value: "256-bit", label: "تشفير البيانات" },
  { value: "QR", label: "روشتات موثقة" },
  { value: "HIPAA", label: "معايير عالمية" },
];

const PORTALS = [
  {
    pill: "استجابة فورية 24/7",
    title: "الطوارئ وبلاغات الحالات الحرجة",
    desc: "أرسل تقرير حالة طارئة عاجل للمستشفيات مع الموقع والتفاصيل الحيوية، أو تابع حالة بلاغك السابقة برمز التتبع.",
    links: [
      { label: "إرسال تقرير طوارئ فوري", href: "/emergency-report" },
      { label: "متابعة حالة بلاغ طوارئ", href: "/emergency-track" },
    ],
  },
  {
    pill: "حجز فوري ومتابعة صحية",
    title: "بوابة المرضى والحجوزات",
    desc: "تصفح الأطباء والعيادات، احجز موعدك دون انتظار، واطلع على ملفك الطبي والروشتات الإلكترونية.",
    links: [
      { label: "احجز كشف أونلاين", href: "/clinics" },
      { label: "تسجيل الدخول", href: "/login" },
      { label: "حساب مريض جديد", href: "/register?type=patient" },
    ],
  },
  {
    pill: "إدارة العيادة والممارسات الطبية",
    title: "بوابة الأطباء والعيادات",
    desc: "لوحة قيادة لإدارة كشوفات العيادة، تنظيم طابور الكشف، كتابة الروشتة الإلكترونية، وأرشفة ملفات المرضى.",
    links: [
      { label: "تسجيل دخول الطبيب", href: "/login" },
      { label: "انضم كطبيب جديد للمنظومة", href: "/register?type=doctor" },
    ],
  },
  {
    pill: "منظومة المستشفيات المركزية",
    title: "بوابة المستشفيات والمنشآت",
    desc: "استقبال حالات الطوارئ والإسعاف المحولة فورياً، توزيع الأسرة والأقسام التخصصية، وتنسيق العمليات الجراحية.",
    links: [
      { label: "بوابة دخول المستشفى", href: "/login" },
      { label: "تسجيل منشأة طبية جديدة", href: "/register?type=hospital" },
    ],
  },
];

const INFRASTRUCTURE = [
  {
    num: "01",
    tag: "معايير HIPAA",
    title: "السجل الطبي الموحد",
    desc: "ملف صحي رقمي مشفر يرافق المريض في كافة المنشآت الطبية، مسجلاً الفحوصات والتشخيصات والحساسية الدوائية لضمان سلامة العلاج.",
  },
  {
    num: "02",
    tag: "تحديث لحظي",
    title: "إدارة الانتظار والكشف الذكي",
    desc: "نظام جدولة لحظي للمواعيد مع مؤشرات انتظار ديناميكية، تحديثات دور الكشف، وإشعار المريض قبل موعده لتقليص زمن الانتظار بنسبة 60%.",
  },
  {
    num: "03",
    tag: "موثقة برمز QR",
    title: "الروشتة والتقارير الرقمية المعتمدة",
    desc: "إصدار وصفات دوائية واضحة مشفرة برمز QR تمنع الأخطاء الدوائية وتسهل صرف العلاج مع أرشيف فوري لكل الاستشارات السابقة.",
  },
  {
    num: "04",
    tag: "استجابة أقل من 3 دقائق",
    title: "منظومة الطوارئ والفرز الطبي",
    desc: "بروتوكول تصنيف طبي عاجل لحالات الحوادث والإسعاف مع رمز تتبع لحظي وإشعار استباقي للمستشفى المستقبِل لتجهيز غرفة الطوارئ.",
  },
  {
    num: "05",
    tag: "ربط متكامل",
    title: "تنسيق العمليات الجراحية والاستشارات",
    desc: "حجز غرف العمليات، متابعة الأسرة المتاحة، وجدولة الفرق الطبية المشتركة بين العيادات الخارجية وأقسام المستشفيات المركزية.",
  },
  {
    num: "06",
    tag: "تشفير 256-bit",
    title: "حماية الخصوصية وتشفير البيانات الطبية",
    desc: "تشفير سحابي 256-bit وصلاحيات وصول دقيقة حسب الدور الطبي، تضمن سرية المعلومات الصحية للمريض وفق أعلى الممارسات العالمية.",
  },
];

const PATIENT_STEPS = [
  {
    title: "ابحث واختر العيادة",
    desc: "تصفح التخصصات الطبية، قارن بين مواعيد الأطباء، واطلع على أسعار الكشف وتفاصيل العيادة.",
  },
  {
    title: "احجز موعدك فورياً",
    desc: "حدد اليوم والوقت المناسب بضغطة زر، وتلقَّ رسالة تأكيد الحجز وإشعاراً تذكيرياً بموعد الكشف وترتيبك في الطابور.",
  },
  {
    title: "احضر الكشف واستلم روشتتك",
    desc: "احضر استشارتك بدون طوابير، واحصل على روشتتك الطبية الرقمية المعتمدة محفوظة في ملفك الصحي مدى الحياة.",
  },
];

const PROVIDER_STEPS = [
  {
    title: "سجّل واعتمد منشأتك",
    desc: "أنشئ حساب طبيب أو مستشفى، وأدخل بيانات الترخيص والتخصص لتفعيل حسابك في المنظومة الطبية المعتمدة.",
  },
  {
    title: "اضبط مواعيدك وخدماتك",
    desc: "حدد أوقات العمل الأسبوعية، رسوم الاستشارات، وسعة الكشوفات اليومية مع نظام حجز يمنع التضارب.",
  },
  {
    title: "أدر الكشوفات والسجلات",
    desc: "استقبل المرضى، أصدر الروشتات الإلكترونية برمز QR، وتابع تقارير أداء العيادة وحالات الطوارئ المحولة.",
  },
];

const TRUST_POINTS = [
  {
    title: "سرية السجلات الطبية",
    desc: "تشفير كامل وحماية لبيانات المريض",
    icon: (
      <>
        <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
        <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
      </>
    ),
  },
  {
    title: "كوادر طبية معتمدة",
    desc: "أطباء واستشاريون مرخصون رسمياً",
    icon: (
      <>
        <circle cx="12" cy="9" r="4" />
        <path d="M5 20c0-3.3 3.1-6 7-6s7 2.7 7 6" />
      </>
    ),
  },
  {
    title: "استجابة سريعة 24/7",
    desc: "نظام استغاثة وطوارئ دائم الجاهزية",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 2" />
      </>
    ),
  },
  {
    title: "روشتات معتمدة بـ QR",
    desc: "سهولة الصرف والتحقق الرقمي",
    icon: (
      <>
        <rect x="4" y="4" width="6" height="6" rx="1" />
        <rect x="14" y="4" width="6" height="6" rx="1" />
        <rect x="4" y="14" width="6" height="6" rx="1" />
        <path d="M14 14h3v3h-3zM19 19h1.5" />
      </>
    ),
  },
];

const FAQS = [
  {
    q: "كيف يمكنني حجز موعد كشف في إحدى العيادات المتاحة؟",
    a: "يمكنك التوجه مباشرة لصفحة 'تصفح العيادات'، واختيار التخصص المطلوب والطبيب المناسب، ثم تحديد التاريخ والوقت المتاحين وتأكيد الحجز فورياً سواء كنت زائراً أو تملك حساب مريض لمتابعة الكشف.",
  },
  {
    q: "هل بياناتي وسجلاتي الطبية مشفرة ومحمية؟",
    a: "تُحفظ السجلات الطبية بتشفير 256-bit مع صلاحيات وصول محددة حسب الدور الطبي، ولا يصل إلى الملف إلا الطبيب المعالج والجهة المرخصة.",
  },
  {
    q: "كيف تعمل خدمة متابعة الطوارئ؟",
    a: "عند إرسال بلاغ طوارئ يصدر النظام كود تتبع لحظي، يمكنك من خلاله متابعة حالة البلاغ والمستشفى المستقبِل حتى وصول الحالة.",
  },
  {
    q: "كيف يمكن لطبيب أو عيادة أو مستشفى الانضمام لمنصة نبض؟",
    a: "من خلال بوابة الانضمام في صفحة الأطباء أو المستشفيات، تُسجَّل بيانات المنشأة والتراخيص ثم تُفعَّل الحسابات بعد المراجعة.",
  },
  {
    q: "هل يمكنني إلغاء أو تعديل موعد الكشف بعد تأكيده؟",
    a: "نعم، يمكن تعديل الموعد أو إلغاؤه من صفحة حجوزاتك قبل موعد الكشف، ويصلك تأكيد بالتغيير على الفور.",
  },
];

const NAV = [
  { label: "الرئيسية", href: "/" },
  { label: "تصفح العيادات", href: "/clinics" },
  { label: "التخصصات الطبية", href: "#specialties" },
  { label: "البوابات والخدمات", href: "#portals" },
  { label: "منظومة نبض", href: "#infrastructure" },
  { label: "كيف تعمل؟", href: "#how" },
  { label: "الأسئلة الشائعة", href: "#faq" },
];

/* ── Small building blocks ─────────────────────────────────────────────── */

function Eyebrow({ children, onDark = false }: { children: React.ReactNode; onDark?: boolean }) {
  return (
    <span
      className={`mb-4 inline-flex items-center gap-2.5 text-[13.5px] font-semibold ${
        onDark ? "text-band" : "text-primary"
      }`}
    >
      <span
        aria-hidden="true"
        className={`block h-0.5 w-5 rounded-full ${onDark ? "bg-[#D9B98F]" : "bg-accent"}`}
      />
      {children}
    </span>
  );
}

function SectionHead({
  eyebrow,
  title,
  desc,
  id,
}: {
  eyebrow: string;
  title: string;
  desc: string;
  id: string;
}) {
  return (
    <div className="mx-auto mb-14 max-w-[660px] text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className="text-[clamp(28px,2.7vw,38px)] font-bold leading-[1.42] text-text-primary"
      >
        {title}
      </h2>
      <p className="mt-3.5 text-[17px] leading-[1.9] text-text-muted">{desc}</p>
    </div>
  );
}

function IconBox({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-4 grid h-[42px] w-[42px] place-items-center rounded-xl bg-band text-primary">
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </span>
  );
}

function Brand({ size = "md" }: { size?: "sm" | "md" }) {
  const mark = size === "sm" ? "h-8 w-8" : "h-[38px] w-[38px]";
  return (
    <span className="flex items-center gap-2.5">
      <span className={`grid ${mark} place-items-center rounded-xl bg-primary text-band`}>
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 12h3.5l2-5 3 10 2.5-5H21" />
        </svg>
      </span>
      <span className="flex flex-col leading-[1.1]">
        <strong className="font-display text-[19px] font-extrabold text-text-primary">نبض</strong>
        <span className="text-[11px] text-text-muted">Nabd</span>
      </span>
    </span>
  );
}

function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-primary"
    >
      {children}
      <span aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-x-1">
        ←
      </span>
    </Link>
  );
}

/* ── Page ──────────────────────────────────────────────────────────────── */

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [tab, setTab] = useState<"patient" | "provider">("patient");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const steps = tab === "patient" ? PATIENT_STEPS : PROVIDER_STEPS;

  return (
    <div className="min-h-screen bg-bg text-text-secondary">
      {/* ── Header ── */}
      <header className="sticky top-0 z-40 border-b border-[#EDE6D5] bg-bg/95 backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-[1200px] items-center gap-7 px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="نبض — الصفحة الرئيسية">
            <Brand />
          </Link>

          <nav className="ms-2 hidden items-center gap-[17px] text-[14px] text-text-secondary xl:flex">
            {NAV.map((item) => (
              <Link key={item.label} href={item.href} className="whitespace-nowrap hover:text-primary">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="ms-auto flex items-center gap-2.5">
            <Link
              href="/login"
              className="hidden rounded-full border border-[#BFD0AE] px-4 py-2.5 text-[14.5px] font-semibold text-primary transition-colors hover:border-primary hover:bg-primary/[0.06] sm:inline-flex"
            >
              تسجيل الدخول
            </Link>
            <Link
              href="/clinics"
              className="hidden rounded-full bg-primary px-4 py-2.5 text-[14.5px] font-semibold text-surface transition-colors hover:bg-primary-hover sm:inline-flex"
            >
              احجز كشفك الآن
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label="فتح القائمة الرئيسية"
              className="grid h-10 w-10 place-items-center rounded-xl border border-[#E4DCC9] text-primary xl:hidden"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-[#EDE6D5] bg-surface px-4 py-4 xl:hidden">
            <nav className="flex flex-col gap-1 text-[15px]">
              {NAV.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 hover:bg-band hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/emergency-report"
                onClick={() => setMenuOpen(false)}
                className="mt-2 rounded-lg px-3 py-2.5 font-semibold text-danger hover:bg-danger/[0.08]"
              >
                إرسال تقرير طوارئ
              </Link>
              <div className="mt-3 flex gap-2">
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 rounded-full border border-[#BFD0AE] px-4 py-2.5 text-center text-[14.5px] font-semibold text-primary"
                >
                  تسجيل الدخول
                </Link>
                <Link
                  href="/clinics"
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 rounded-full bg-primary px-4 py-2.5 text-center text-[14.5px] font-semibold text-surface"
                >
                  احجز كشفك الآن
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* ── Hero ── */}
        <section className="pt-[72px] pb-[96px]">
          <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.02fr_.98fr] lg:gap-16 lg:px-8">
            <div>
              <Eyebrow>منصة طبية متكاملة</Eyebrow>
              <h1 className="mb-[22px] text-[clamp(38px,3.7vw,54px)] font-extrabold leading-[1.36] text-text-primary">
                الرعاية الصحية الذكية تبدأ من{" "}
                <span className="text-primary">نبض</span>{" "}
                <span className="whitespace-nowrap font-body text-[0.42em] font-medium text-text-muted">
                  | Nabd
                </span>
              </h1>
              <p className="max-w-[540px] text-[18px] leading-[1.95] text-text-secondary">
                منظومة رقمية تربط المرضى والأطباء والمستشفيات في بيئة سحابية آمنة. احجز كشفك
                الطبي أونلاين، تابع سجلك الصحي الموحد، وتواصل مع شبكة الطوارئ المركزية في ثوانٍ.
              </p>
              <div className="mt-[30px] flex flex-wrap items-center gap-3">
                <Link
                  href="/clinics"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-[15px] text-[15.5px] font-semibold text-surface transition-colors hover:bg-primary-hover"
                >
                  استعراض العيادات وحجز كشف
                </Link>
                <Link
                  href="#portals"
                  className="inline-flex items-center justify-center rounded-full border border-[#BFD0AE] px-6 py-[15px] text-[15.5px] font-semibold text-primary transition-colors hover:border-primary hover:bg-primary/[0.06]"
                >
                  بوابات المنظومة الطبية
                </Link>
              </div>
              <p className="mt-[18px] text-[14.5px]">
                <ArrowLink href="/emergency-report">إرسال تقرير طوارئ</ArrowLink>
              </p>
            </div>

            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HERO_IMAGE}
                alt="استشارة طبية داخل عيادة"
                className="h-[360px] w-full rounded-[24px] border border-[#E4DCC9] object-cover sm:h-[452px]"
                style={{ objectPosition: "42% 32%" }}
              />

              <div className="mt-6 w-full max-w-[300px] rounded-[18px] border border-[#E4DCC9] bg-surface p-[15px_15px_13px] shadow-[0_16px_34px_-26px_rgba(18,53,40,0.45)] sm:mt-0 sm:absolute sm:bottom-[-38px] sm:left-[-38px] sm:w-[258px]">
                <div className="mb-3 flex items-baseline justify-between border-b border-[#EDE6D5] pb-3">
                  <strong className="font-display text-[15px] text-text-primary">مواعيد اليوم</strong>
                  <span className="text-[11.5px] text-text-muted">عرض الكل</span>
                </div>
                <div className="flex items-center justify-between gap-2 py-[5px]">
                  <span className="flex flex-col">
                    <b className="text-[13px] font-semibold text-text-primary">د. يوسف حسان</b>
                    <small className="text-[11.5px] text-text-muted">باطنة — كشف</small>
                  </span>
                  <time className="text-[12px] font-semibold text-primary">09:30 ص</time>
                </div>
                <div className="flex items-center justify-between gap-2 py-[5px]">
                  <span className="flex flex-col">
                    <b className="text-[13px] font-semibold text-text-primary">د. سارة منصور</b>
                    <small className="text-[11.5px] text-text-muted">أطفال — متابعة</small>
                  </span>
                  <time className="text-[12px] font-semibold text-primary">10:15 ص</time>
                </div>
                <div className="flex items-center justify-between gap-2 py-[5px]">
                  <span className="flex flex-col">
                    <b className="text-[13px] font-semibold text-text-primary">د. أحمد فتحي</b>
                    <small className="text-[11.5px] text-text-muted">أسنان — كشف</small>
                  </span>
                  <time className="text-[12px] font-semibold text-primary">11:00 ص</time>
                </div>
                <div className="mt-3 flex gap-2.5 border-t border-[#EDE6D5] pt-3">
                  <span className="flex-1 rounded-[10px] bg-band px-2.5 py-2 text-center">
                    <b className="block font-display text-[16px] text-deep">12</b>
                    <span className="text-[11px] text-text-muted">مريض اليوم</span>
                  </span>
                  <span className="flex-1 rounded-[10px] bg-band px-2.5 py-2 text-center">
                    <b className="block font-display text-[16px] text-deep">3</b>
                    <span className="text-[11px] text-text-muted">في الانتظار</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Trust bar ── */}
        <section className="border-y border-[#D6E3C8] bg-band" aria-label="مؤشرات المنصة">
          <div className="mx-auto grid max-w-[1200px] grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
            {TRUST_BAR.map((item, i) => (
              <div
                key={item.label}
                className={`px-5 py-[26px] text-center ${
                  i % 2 !== 0 ? "border-s border-[#D6E3C8]" : ""
                } ${i >= 2 ? "border-t border-[#D6E3C8] lg:border-t-0" : ""} ${
                  i > 0 ? "lg:border-s lg:border-[#D6E3C8]" : ""
                }`}
              >
                <b className="block font-display text-[26px] font-bold leading-[1.3] text-deep">
                  {item.value}
                </b>
                <span className="text-[14px] text-[#47594E]">{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── Specialties ── */}
        <section id="specialties" className="py-[92px]">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <SectionHead
              id="specialties-heading"
              eyebrow="تغطية طبية شاملة"
              title="استكشف التخصصات الطبية المتاحة"
              desc="اختر التخصص المطلوب لاستعراض العيادات المعتمدة، مواعيد الأطباء، وتقييمات المرضى لحجز كشفك مباشرة."
            />

            <div className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
              {SPECIALTIES.map((spec) => (
                <article
                  key={spec.title}
                  className="rounded-[20px] border border-[#E4DCC9] bg-surface p-[26px_24px] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CFE0BE]"
                >
                  <IconBox>{spec.icon}</IconBox>
                  <span className="mb-2 block text-[12.5px] font-semibold text-accent">{spec.tag}</span>
                  <h3 className="mb-2 text-[20px] font-bold leading-[1.6] text-text-primary">{spec.title}</h3>
                  <p className="text-[15px] leading-[1.85] text-text-muted">{spec.desc}</p>
                  <div className="mt-4">
                    <ArrowLink href="/clinics">عرض العيادات المتاحة</ArrowLink>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-[34px] text-center">
              <Link
                href="/clinics"
                className="inline-flex items-center justify-center rounded-full border border-[#BFD0AE] px-6 py-[15px] text-[15.5px] font-semibold text-primary transition-colors hover:border-primary hover:bg-primary/[0.06]"
              >
                تصفح كافة العيادات والأطباء
              </Link>
            </div>
          </div>
        </section>

        {/* ── Portals ── */}
        <section id="portals" className="bg-band py-[92px]">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <SectionHead
              id="portals-heading"
              eyebrow="بوابات الأنظمة الذكية"
              title="بوابات مخصصة لكل أطراف الرعاية الصحية"
              desc="سواء كنت مريضاً يبحث عن رعاية، أو طبيباً يدير عيادته، أو مستشفى ينسق أقسام الطوارئ، صُممت نبض لخدمتك."
            />

            <div className="grid gap-5 lg:grid-cols-2">
              {PORTALS.map((portal) => (
                <article
                  key={portal.title}
                  className="rounded-[20px] border border-[#E4DCC9] bg-surface p-[30px_28px] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CFE0BE]"
                >
                  <div className="mb-3 flex flex-wrap gap-2">
                    <span className="inline-block rounded-full border border-[#D3E2C3] bg-band px-[11px] py-[5px] text-[12px] font-semibold text-primary">
                      {portal.pill}
                    </span>
                  </div>
                  <h3 className="mb-2 text-[20px] font-bold leading-[1.6] text-text-primary">{portal.title}</h3>
                  <p className="text-[15px] leading-[1.85] text-text-muted">{portal.desc}</p>
                  <div className="mt-5 flex flex-wrap gap-x-[18px] gap-y-3 border-t border-[#EDE6D5] pt-[18px]">
                    {portal.links.map((link) => (
                      <ArrowLink key={link.label} href={link.href}>
                        {link.label}
                      </ArrowLink>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Infrastructure ── */}
        <section id="infrastructure" className="py-[92px]">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <SectionHead
              id="infrastructure-heading"
              eyebrow="تقنيات الرعاية الصحية"
              title="بنية تحتية طبية رقمية متكاملة"
              desc="تم بناء نبض لتلبية المتطلبات السريرية والأمنية، لربط رحلة المريض بالكامل في منصة واحدة موثوقة."
            />

            <div className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
              {INFRASTRUCTURE.map((item) => (
                <article
                  key={item.num}
                  className="rounded-[20px] border border-[#E4DCC9] bg-surface p-[26px_24px] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CFE0BE]"
                >
                  <div className="mb-3.5 flex items-center justify-between">
                    <span className="font-display text-[13px] font-bold text-accent">{item.num}</span>
                    <span className="text-[12.5px] font-semibold text-accent">{item.tag}</span>
                  </div>
                  <h3 className="mb-2 text-[20px] font-bold leading-[1.6] text-text-primary">{item.title}</h3>
                  <p className="text-[15px] leading-[1.85] text-text-muted">{item.desc}</p>
                  <div className="mt-4 flex items-center gap-[7px] border-t border-[#EDE6D5] pt-3.5 text-[13px] font-medium text-primary">
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 12.5 9.5 18 20 6.5" />
                    </svg>
                    <span>مفعل تلقائياً لكافة المشتركين</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── How it works ── */}
        <section id="how" className="bg-band py-[92px]">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <SectionHead
              id="how-heading"
              eyebrow="خطوات بسيطة وسريعة"
              title="كيف تعمل منصة نبض؟"
              desc="تجربة مستخدم مصممة لتوفير الوقت والجهد للمرضى ومقدمي الرعاية الصحية."
            />

            <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-14">
              <div>
                <div className="mb-[34px] inline-flex gap-1.5 rounded-full border border-[#D6E3C8] bg-bg p-[5px]">
                  <button
                    type="button"
                    onClick={() => setTab("patient")}
                    className={`rounded-full px-4 py-[9px] text-[13.5px] font-semibold transition-colors ${
                      tab === "patient" ? "bg-primary text-surface" : "text-text-muted"
                    }`}
                  >
                    رحلة المريض (حجز واستشارة)
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab("provider")}
                    className={`rounded-full px-4 py-[9px] text-[13.5px] font-semibold transition-colors ${
                      tab === "provider" ? "bg-primary text-surface" : "text-text-muted"
                    }`}
                  >
                    رحلة الطبيب والمنشأة الطبية
                  </button>
                </div>

                <div>
                  {steps.map((step, i) => (
                    <div
                      key={step.title}
                      className={`flex gap-[18px] py-[22px] ${
                        i === 0 ? "pt-0" : "border-t border-[#CFDEC0]"
                      }`}
                    >
                      <span className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full bg-primary font-display text-[16px] font-bold text-band">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="mb-1.5 text-[19px] font-bold leading-[1.6] text-text-primary">
                          {step.title}
                        </h3>
                        <p className="max-w-[460px] text-[15px] leading-[1.85] text-[#47594E]">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={STEPS_IMAGE}
                  alt="غرفة كشف داخل عيادة"
                  className="h-[320px] w-full rounded-[22px] border border-[#CFDEC0] object-cover sm:h-[430px]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── Emergency ── */}
        <section id="emergency" className="bg-deep py-[88px]">
          <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.25fr_.75fr] lg:gap-14 lg:px-8">
            <div>
              <Eyebrow onDark>خط الطوارئ والحالات الحرجة المباشر</Eyebrow>
              <h2 className="max-w-[620px] text-[clamp(28px,2.7vw,38px)] font-bold leading-[1.42] text-[#F6F2E6]">
                هل تواجه حالة طبية طارئة تتطلب تدخلاً عاجلاً؟
              </h2>
              <p className="mt-4 max-w-[560px] text-[16.5px] leading-[1.95] text-[#CDD9C8]">
                شبكة نبض للطوارئ متصلة فورياً مع غرف العمليات المركزية وأطقم الإسعاف
                بالمستشفيات الشريكة لتجهيز الفرز الطبي قبل وصول الحالة.
              </p>
              <div className="mt-[30px] flex flex-wrap gap-3">
                <Link
                  href="/emergency-report"
                  className="inline-flex items-center justify-center rounded-full bg-bg px-6 py-[15px] text-[15.5px] font-semibold text-deep transition-colors hover:bg-surface"
                >
                  تقديم بلاغ طوارئ الآن
                </Link>
                <Link
                  href="/emergency-track"
                  className="inline-flex items-center justify-center rounded-full border border-band/45 px-6 py-[15px] text-[15.5px] font-semibold text-band transition-colors hover:border-band hover:bg-band/[0.08]"
                >
                  تتبع بلاغ سابق بكود التتبع
                </Link>
              </div>
            </div>

            <div className="grid gap-3.5 rounded-[20px] border border-band/[0.22] p-6">
              {[
                "تحويل فوري لأقرب مستشفى",
                "كود تتبع لحظي لكل بلاغ",
                "إشعار مسبق لغرفة الطوارئ",
                "خط الإسعاف الموحد: 123",
              ].map((row) => (
                <div key={row} className="flex items-center gap-3 text-[14.5px] text-band">
                  <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-[#CFE0BE]" />
                  <span>{row}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Trust points ── */}
        <section className="py-[92px]" aria-label="معايير الأمان والجودة الصحية">
          <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-y-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
            {TRUST_POINTS.map((point, i) => (
              <div
                key={point.title}
                className={`px-6 py-1 text-center ${
                  i > 0 ? "lg:border-s lg:border-[#E4DCC9]" : ""
                } ${i % 2 === 1 ? "border-s border-[#E4DCC9] lg:border-s" : ""}`}
              >
                <span className="mx-auto mb-3.5 grid h-[42px] w-[42px] place-items-center rounded-xl bg-[#F4EEDF] text-primary">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {point.icon}
                  </svg>
                </span>
                <h3 className="mb-1 text-[17px] font-bold leading-[1.6] text-text-primary">{point.title}</h3>
                <p className="text-[14px] leading-[1.8] text-text-muted">{point.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── FAQ ── */}
        <section id="faq" className="bg-[#F4EEDF] py-[92px]">
          <div className="mx-auto grid max-w-[1200px] items-start gap-10 px-4 sm:px-6 lg:grid-cols-[.82fr_1.18fr] lg:gap-16 lg:px-8">
            <div className="max-w-[380px]">
              <Eyebrow>إجابات وتوضيحات</Eyebrow>
              <h2
                id="faq-heading"
                className="text-[clamp(28px,2.7vw,38px)] font-bold leading-[1.42] text-text-primary"
              >
                الأسئلة الشائعة حول منصة نبض
              </h2>
              <p className="mt-3.5 text-[17px] leading-[1.9] text-text-muted">
                كل ما تحتاج معرفته حول حجز المواعيد، سرية السجلات، وخدمات الطوارئ.
              </p>
            </div>

            <div className="grid gap-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="overflow-hidden rounded-[14px] border border-[#E4DCC9] bg-surface"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-[22px] py-5 text-start font-display text-[17px] font-semibold text-text-primary"
                    >
                      <span>{faq.q}</span>
                      <span
                        aria-hidden="true"
                        className="relative h-[22px] w-[22px] shrink-0 text-primary"
                      >
                        <span className="absolute left-1/2 top-1/2 h-0.5 w-[13px] -translate-x-1/2 -translate-y-1/2 rounded-sm bg-current" />
                        <span
                          className={`absolute left-1/2 top-1/2 h-[13px] w-0.5 -translate-x-1/2 -translate-y-1/2 rounded-sm bg-current transition-transform duration-200 ${
                            isOpen ? "scale-y-0" : ""
                          }`}
                        />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="max-w-[640px] px-[22px] pb-[22px] text-[15px] leading-[1.9] text-text-muted">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-[#E4DCC9] bg-[#F4EEDF] pt-[72px]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <Link href="/" aria-label="نبض — الصفحة الرئيسية">
                <Brand />
              </Link>
              <p className="mt-4 max-w-[340px] text-[14.5px] leading-[1.9] text-text-muted">
                نبض (Nabd) — منظومة سحابية للرعاية الصحية، تجمع المرضى والأطباء والمستشفيات
                لإدارة المواعيد والسجلات الطبية وشبكات الطوارئ بكفاءة وأمان.
              </p>
              <span className="mt-[18px] inline-flex items-center gap-2 rounded-full border border-[#D3E2C3] bg-band px-3 py-1.5 text-[13px] text-primary">
                <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full bg-primary" />
                جميع الأنظمة الطبية تعمل بكفاءة
              </span>
            </div>

            <div>
              <h4 className="mb-3.5 font-display text-[15px] font-bold text-text-primary">خدمات المرضى</h4>
              <ul className="grid gap-[9px] text-[14px] text-text-muted">
                <li><Link href="/clinics" className="hover:text-primary">تصفح العيادات المتاحة</Link></li>
                <li><Link href="/clinics" className="hover:text-primary">حجز موعد كشف فوري</Link></li>
                <li><Link href="/login" className="hover:text-primary">بوابة دخول المريض</Link></li>
                <li><Link href="/register?type=patient" className="hover:text-primary">إنشاء حساب مريض جديد</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3.5 font-display text-[15px] font-bold text-text-primary">للأطباء والمنشآت</h4>
              <ul className="grid gap-[9px] text-[14px] text-text-muted">
                <li><Link href="/login" className="hover:text-primary">بوابة الأطباء والعيادات</Link></li>
                <li><Link href="/register?type=doctor" className="hover:text-primary">انضمام طبيب للمنظومة</Link></li>
                <li><Link href="/login" className="hover:text-primary">بوابة المستشفيات المركزية</Link></li>
                <li><Link href="/register?type=hospital" className="hover:text-primary">تسجيل مستشفى جديد</Link></li>
                <li><Link href="/admin-login" className="hover:text-primary">بوابة الإدارة العامة</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3.5 font-display text-[15px] font-bold text-text-primary">الطوارئ والدعم</h4>
              <ul className="grid gap-[9px] text-[14px] text-text-muted">
                <li><Link href="/emergency-report" className="hover:text-primary">إرسال تقرير طوارئ</Link></li>
                <li><Link href="/emergency-track" className="hover:text-primary">متابعة بلاغ طوارئ سابق</Link></li>
                <li><a href="tel:123" className="hover:text-primary">خط الإسعاف الموحد: 123</a></li>
                <li><a href="mailto:support@nabd.care" className="hover:text-primary">الدعم الفني الطبي: support@nabd.care</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#E4DCC9] py-5 text-[13px] text-text-muted sm:flex-row">
            <span>© 2026 نبض. جميع الحقوق محفوظة</span>
            <span>سياسة الخصوصية · شروط الاستخدام</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
