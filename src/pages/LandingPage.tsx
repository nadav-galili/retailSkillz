import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import mixpanel from "mixpanel-browser";
import {
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  Cloud,
  Headphones,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import retailSkillzLogo from "@/assets/images/retailSkillz.png";
import dashboardImage from "@/assets/new_images/screen_shot1.png";
import dashboardInsightsImage from "@/assets/new_images/screen_shot2.png";
import dashboardUsersImage from "@/assets/new_images/screen_shot3.png";
import aiInsightsImage from "@/assets/new_images/ai.png";

const navItems = [
  { label: "למה אנחנו", href: "#problem-solution" },
  { label: "יכולות", href: "#features" },
  { label: "ניתוחי AI", href: "#ai-insights" },
  { label: "דשבורדים", href: "#dashboards" },
  { label: "יצירת קשר", href: "#contact" },
];

const featureCards = [
  {
    title: "למידה ארגונית בענן",
    text: "גישה מכל מכשיר, ללא התקנות, עם שליטה מלאה בתכנים והקצאת הרשאות.",
    icon: Cloud,
  },
  {
    title: "בינה מלאכותית לניתוח פערי ידע",
    text: "זיהוי מגמות, חיזוי נקודות כשל והמלצות הכשרה פר עובד או צוות.",
    icon: BrainCircuit,
  },
  {
    title: "דוחות חיים בזמן אמת",
    text: "מעקב אחר שיעורי השלמה, ציונים והתנהגות למידה מול יעדי הנהלה.",
    icon: BarChart3,
  },
  {
    title: "אבטחת מידע וניהול מבוקר",
    text: "סביבות גישה מאובטחות, הרשאות לפי תפקיד ושמירה על רציפות תפעולית.",
    icon: ShieldCheck,
  },
  {
    title: "ניהול משתמשים מהיר",
    text: "ייבוא, חלוקה לקבוצות, הקצאת מסלולים ותפעול פשוט לצוותי HR והדרכה.",
    icon: Users,
  },
  {
    title: "תמיכה אנושית זמינה",
    text: "ליווי טלפוני ומקצועי כדי שתוכלו לעלות לאוויר מהר וללא חיכוך.",
    icon: Headphones,
  },
];

const showcaseImages = [
  {
    title: "ביצועי הדרכות מיידיים",
    caption: "סטטוס השלמות ולוח אסטרטגי לצוותים",
    src: dashboardImage,
  },
  {
    title: "אנליטיקה לפי מחלקות",
    caption: "גרפים וניתוחים תפעוליים להשוואת ביצועים",
    src: dashboardInsightsImage,
  },
  {
    title: "ניהול משתמשים מתקדם",
    caption: "טבלת משתמשים, פילוחים ומעקב התקדמות",
    src: dashboardUsersImage,
  },
];

export function LandingPage() {
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const [formState, setFormState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (!element) {
      return;
    }

    element.scrollIntoView({ behavior: "smooth" });
    mixpanel.track("Navbar Link Click", {
      section_id: href,
      section_name: navItems.find((item) => item.href === href)?.label,
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormState("loading");

    try {
      const response = await fetch("https://formspree.io/f/xdkwbrob", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setFormState("success");
      setFormData({ name: "", email: "", phone: "", company: "", message: "" });
      mixpanel.track("Contact Form Submitted", {
        form_name: "Contact Us",
        submission_status: "success",
      });
    } catch {
      setFormState("error");
      mixpanel.track("Contact Form Submission Failed", {
        form_name: "Contact Us",
      });
    }

    setTimeout(() => setFormState("idle"), 5000);
  };

  const sectionReveal = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.55, ease: "easeOut" as const },
      };

  const cardReveal = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16, scale: 0.98 },
        whileInView: { opacity: 1, y: 0, scale: 1 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.45, ease: "easeOut" as const },
      };

  return (
    <div className="landing-shell min-h-screen overflow-x-hidden bg-[var(--landing-bg)] text-[var(--landing-ink)]">
      <div className="landing-grain" aria-hidden="true" />
      <div className="landing-aurora" aria-hidden="true" />

      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        initial={reduceMotion ? undefined : { y: -20, opacity: 0 }}
        animate={reduceMotion ? undefined : { y: 0, opacity: 1 }}
        transition={reduceMotion ? undefined : { duration: 0.45, ease: "easeOut" }}>
        <div className="mx-auto mt-4 w-[min(1160px,94%)] rounded-full border border-black/10 bg-white/75 px-6 py-4 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4">
            <a
              href="#hero"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection("#hero");
              }}
              className="inline-flex items-center gap-3">
              <img src={retailSkillzLogo} alt="RetailSkillz" className="h-11 w-11 rounded-md object-cover sm:h-12 sm:w-12" />
              <span className="font-heading text-base uppercase tracking-[0.2em] sm:text-lg">RetailSkillz</span>
            </a>

            <nav className="hidden items-center gap-5 md:flex">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className="text-base font-medium text-black/70 transition hover:text-black">
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection("#contact");
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--landing-accent)] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-black/10 transition hover:translate-y-[-1px]">
              קבלו הצעה
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </motion.header>

      <main className="relative z-10 pt-28">
        <section id="hero" className="mx-auto grid w-[min(1120px,92%)] gap-10 pb-20 pt-8 md:grid-cols-[1.1fr_0.9fr] md:items-end">
          <motion.div className="space-y-7 text-right" {...sectionReveal}>
            <motion.p
              className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/80 px-4 py-2 text-xs font-semibold text-black/70"
              initial={reduceMotion ? undefined : { opacity: 0, x: 10 }}
              animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
              transition={reduceMotion ? undefined : { delay: 0.2, duration: 0.5 }}>
              <Sparkles className="h-4 w-4 text-[var(--landing-accent)]" />
              פלטפורמת הכשרה קמעונאית שמרגישה כמו מוצר פרימיום
            </motion.p>
            <motion.h1
              className="font-heading text-4xl leading-[1.05] text-[var(--landing-ink)] sm:text-5xl lg:text-7xl"
              initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={reduceMotion ? undefined : { delay: 0.25, duration: 0.6 }}>
              הכשרות עובדים
              <br />
              <span className="text-[var(--landing-accent)]">בלי רעש. עם תוצאות.</span>
            </motion.h1>
            <motion.p
              className="max-w-xl text-base leading-relaxed text-black/65 sm:text-lg"
              initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={reduceMotion ? undefined : { delay: 0.35, duration: 0.55 }}>
              RetailSkillz מרכזת תכנים, מבחנים, ניתוחי ביצועים וניהול הרשאות במערכת אחת חדה,
              נקייה ואפקטיבית. פחות אדמין, יותר אימפקט תפעולי בשטח.
            </motion.p>

            <div className="grid max-w-2xl grid-cols-3 gap-3 text-center">
              <motion.div
                className="rounded-2xl border border-black/10 bg-white p-4"
                whileHover={reduceMotion ? undefined : { y: -3 }}
                transition={{ duration: 0.2 }}>
                <p className="font-heading text-2xl">80%</p>
                <p className="text-xs text-black/60">הפחתת עלות הכשרות</p>
              </motion.div>
              <motion.div
                className="rounded-2xl border border-black/10 bg-white p-4"
                whileHover={reduceMotion ? undefined : { y: -3 }}
                transition={{ duration: 0.2 }}>
                <p className="font-heading text-2xl">12h</p>
                <p className="text-xs text-black/60">זמן תגובה לתמיכה</p>
              </motion.div>
              <motion.div
                className="rounded-2xl border border-black/10 bg-white p-4"
                whileHover={reduceMotion ? undefined : { y: -3 }}
                transition={{ duration: 0.2 }}>
                <p className="font-heading text-2xl">0</p>
                <p className="text-xs text-black/60">תלות בהתקנות מקומיות</p>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={reduceMotion ? undefined : { opacity: 0, x: -24, rotate: -2 }}
            animate={reduceMotion ? undefined : { opacity: 1, x: 0, rotate: 0 }}
            transition={reduceMotion ? undefined : { duration: 0.7, delay: 0.25, ease: "easeOut" }}>
            <div className="absolute -left-10 top-8 h-36 w-36 rounded-full bg-[var(--landing-accent-soft)] blur-3xl" aria-hidden="true" />
            <motion.div
              className="landing-panel rotate-soft rounded-3xl border border-black/10 bg-white p-4 shadow-2xl shadow-black/10"
              whileHover={reduceMotion ? undefined : { y: -4, rotate: -0.8 }}
              transition={{ duration: 0.25 }}>
              <img
                src={dashboardImage}
                alt="RetailSkillz Dashboard"
                className="w-full rounded-2xl border border-black/10 object-cover"
              />
              <div className="mt-4 flex items-center justify-between">
                <p className="text-sm font-semibold">Live Learning Command Center</p>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">Realtime</span>
              </div>
            </motion.div>
          </motion.div>
        </section>

        <motion.section id="problem-solution" className="mx-auto w-[min(1120px,92%)] pb-16" {...sectionReveal}>
          <div className="grid gap-5 md:grid-cols-3">
            <motion.article className="landing-block md:col-span-2" {...cardReveal}>
              <p className="landing-kicker">למה ארגונים עוברים אלינו</p>
              <h2 className="font-heading text-3xl sm:text-4xl">הדרכה ארגונית שזזה בקצב של העסק</h2>
              <p className="mt-4 max-w-2xl text-black/70">
                במקום מערכות כבדות ומפוזרות, מקבלים ממשק אחד ברור לכל מחלקה: הנהלה, HR ומנהלי סניפים.
                תהליך ההטמעה מהיר, החוויה לעובד פשוטה, והנתונים תמיד בשליטה.
              </p>
            </motion.article>
            <motion.article className="landing-block text-white" style={{ backgroundColor: "var(--landing-accent)" }} {...cardReveal}>
              <p className="landing-kicker !border-white/35 !text-white/80">הטמעה מהירה באמת</p>
              <p className="font-heading text-5xl">תוך ימים</p>
              <p className="mt-3 text-white/85">ללא אינטגרציה מורכבת וללא עומס על צוות ה-IT.</p>
            </motion.article>
          </div>
        </motion.section>

        <motion.section id="features" className="mx-auto w-[min(1120px,92%)] pb-20" {...sectionReveal}>
          <div className="mb-8 text-right">
            <p className="landing-kicker">יכולות מערכת</p>
            <h2 className="font-heading text-3xl sm:text-4xl">בנדל מלא להכשרה קמעונאית מודרנית</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featureCards.map((feature) => {
              const Icon = feature.icon;
              return (
                <motion.article key={feature.title} className="feature-tile text-right" {...cardReveal}>
                  <div className="mb-6 inline-flex rounded-xl bg-black p-2.5 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-xl">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-black/70">{feature.text}</p>
                </motion.article>
              );
            })}
          </div>
        </motion.section>

        <motion.section id="ai-insights" className="mx-auto w-[min(1120px,92%)] pb-20" {...sectionReveal}>
          <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
            <motion.article className="landing-block text-right" {...cardReveal}>
              <p className="landing-kicker">AI Video Analysis</p>
              <h2 className="font-heading text-3xl sm:text-4xl">ניתוח חכם לתכני הווידאו וההדרכות</h2>
              <p className="mt-4 text-sm leading-relaxed text-black/70 sm:text-base">
                מנוע ה-AI החדש מנתח את נתוני הצפייה, ההשלמות ותוצאות המבחנים סביב כל מדריך וידאו,
                ומפיק תובנות אופרטיביות ל-HR ומנהלי הדרכה: מי נתקע, איפה יש פערי ידע ואילו תכנים
                דורשים התאמה.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-black/10 bg-white p-3 text-center">
                  <p className="font-heading text-xl">זיהוי</p>
                  <p className="text-xs text-black/60">נקודות נטישה בווידאו</p>
                </div>
                <div className="rounded-xl border border-black/10 bg-white p-3 text-center">
                  <p className="font-heading text-xl">מיפוי</p>
                  <p className="text-xs text-black/60">פערים לפי מחלקה</p>
                </div>
                <div className="rounded-xl border border-black/10 bg-white p-3 text-center">
                  <p className="font-heading text-xl">המלצות</p>
                  <p className="text-xs text-black/60">צעדים לשיפור מיידי</p>
                </div>
              </div>
            </motion.article>

            <motion.article className="showcase-card text-right" {...cardReveal}>
              <div className="rounded-2xl border border-black/10 bg-white p-5">
                <div className="mb-4 flex items-center justify-between border-b border-black/10 pb-3">
                  <p className="font-heading text-lg">ניתוח AI לנתוני HR</p>
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                    תובנות חכמות
                  </span>
                </div>
                <div className="space-y-4 text-sm leading-relaxed text-black/70">
                  <p>
                    שיעור ההשלמה הנוכחי עומד על <strong className="text-black">38.7%</strong>. המערכת
                    מזהה 3 נקודות עצירה מרכזיות במדריכי הווידאו אצל עובדים חדשים.
                  </p>
                  <p>
                    זוהו פערי הבנה חוזרים במחלקת חלב ובמחלקת בשר, בעיקר סביב נהלי בטיחות ונהלי פתיחה.
                  </p>
                  <div className="rounded-xl border border-[var(--landing-accent)]/35 bg-[var(--landing-accent)]/8 p-3">
                    <p className="font-semibold text-black">המלצה אוטומטית:</p>
                    <p>
                      לקצר 2 סרטונים ארוכים, להוסיף מיני-מבחן אחרי דקה 3, ולהקצות מסלול תגבור קצר
                      לעובדים שלא השלימו השבוע.
                    </p>
                  </div>
                  <img
                    src={aiInsightsImage}
                    alt="AI analysis for video tutorials"
                    className="mt-3 h-auto w-full rounded-xl border border-black/10 object-cover"
                  />
                </div>
              </div>
            </motion.article>
          </div>
        </motion.section>

        <motion.section id="dashboards" className="mx-auto w-[min(1120px,92%)] pb-20" {...sectionReveal}>
          <div className="mb-8 flex items-end justify-between gap-6">
            <div className="text-right">
              <p className="landing-kicker">Dashboard Gallery</p>
              <h2 className="font-heading text-3xl sm:text-4xl">מהנתונים להחלטות, בזמן אמת.</h2>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {showcaseImages.map((item) => (
              <motion.article
                key={item.title}
                className="showcase-card"
                {...cardReveal}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.22 }}>
                <img src={item.src} alt={item.title} className="h-64 w-full rounded-2xl object-cover object-top" />
                <div className="mt-4 text-right">
                  <p className="font-heading text-xl">{item.title}</p>
                  <p className="text-sm text-black/65">{item.caption}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <section id="contact" className="mx-auto w-[min(1120px,92%)] pb-24">
          <div className="contact-shell grid gap-8 p-6 sm:p-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="space-y-5 text-right">
              <p className="landing-kicker">Contact</p>
              <h2 className="font-heading text-3xl sm:text-4xl">בואו נבנה לכם סביבת הדרכה שמייצרת ביצועים</h2>
              <p className="text-sm leading-relaxed text-black/70">
                השאירו פרטים ונחזור עם הצעה מותאמת לגודל הארגון, מבנה הסניפים והיעדים העסקיים שלכם.
              </p>
              <div className="space-y-2 text-sm">
                <p>
                  אימייל: <a className="underline" href="mailto:nadavg@retailskillz.online">nadavg@retailskillz.online</a>
                </p>
                <p>
                  טלפון: <a className="underline" href="tel:+972524417944">052-4417944</a>
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="grid gap-3 text-right">
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="form-field">
                  <span>שם מלא</span>
                  <input
                    required
                    name="name"
                    value={formData.name}
                    onChange={(event) => setFormData((prev) => ({ ...prev, name: event.target.value }))}
                    placeholder="ישראל ישראלי"
                  />
                </label>
                <label className="form-field">
                  <span>אימייל</span>
                  <input
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={(event) => setFormData((prev) => ({ ...prev, email: event.target.value }))}
                    placeholder="name@company.com"
                  />
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="form-field">
                  <span>טלפון</span>
                  <input
                    name="phone"
                    value={formData.phone}
                    onChange={(event) => setFormData((prev) => ({ ...prev, phone: event.target.value }))}
                    placeholder="05X-XXXXXXX"
                  />
                </label>
                <label className="form-field">
                  <span>שם חברה</span>
                  <input
                    name="company"
                    value={formData.company}
                    onChange={(event) => setFormData((prev) => ({ ...prev, company: event.target.value }))}
                    placeholder="Retail Group"
                  />
                </label>
              </div>

              <label className="form-field">
                <span>מה חשוב לכם לשפר?</span>
                <textarea
                  required
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={(event) => setFormData((prev) => ({ ...prev, message: event.target.value }))}
                  placeholder="ספרו לנו על אתגרי ההכשרה שלכם"
                />
              </label>

              <button type="submit" disabled={formState === "loading"} className="contact-btn">
                {formState === "loading" ? "שולחים..." : "שליחת פנייה"}
              </button>

              {formState === "success" && <p className="text-sm text-emerald-700">הפנייה התקבלה. נחזור אליכם בהקדם.</p>}
              {formState === "error" && <p className="text-sm text-rose-700">אירעה שגיאה בשליחה. נסו שוב בעוד כמה רגעים.</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/10 pb-10 pt-6">
        <div className="mx-auto flex w-[min(1120px,92%)] flex-col items-center justify-between gap-3 text-sm text-black/60 sm:flex-row">
          <p>RetailSkillz © 2026</p>
          <Link to="/accessibility" className="underline decoration-black/35 underline-offset-4 hover:text-black">
            הצהרת נגישות
          </Link>
        </div>
      </footer>
    </div>
  );
}
