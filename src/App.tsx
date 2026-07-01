import {
  BrainCircuit,
  CloudCog,
  Database,
  Linkedin,
  LineChart,
  Mail,
  Network,
  Phone,
} from "lucide-react";
import {
  MotionValue,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import type { ElementType, ReactNode } from "react";
import { useEffect, useMemo, useRef, useState } from "react";

const portraitUrl =
  "https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png";

const decorativeImages = [
  {
    src: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png",
    className:
      "top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px]",
    delay: 0.1,
    x: -80,
  },
  {
    src: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png",
    className:
      "bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px]",
    delay: 0.25,
    x: -80,
  },
  {
    src: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png",
    className:
      "top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px]",
    delay: 0.15,
    x: 80,
  },
  {
    src: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png",
    className:
      "bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px]",
    delay: 0.3,
    x: 80,
  },
];

const skillSignals = [
  {
    icon: LineChart,
    label: "Time Series Forecasting",
    detail: "Prophet, XGBoost, ARIMA, ARIMAX",
    metric: "95%+ accuracy",
  },
  {
    icon: CloudCog,
    label: "MLOps Delivery",
    detail: "Azure ML, DevOps CI/CD, MLflow",
    metric: "production loops",
  },
  {
    icon: BrainCircuit,
    label: "Generative AI",
    detail: "LLM, RAG, LangChain, embeddings",
    metric: "enterprise copilots",
  },
  {
    icon: Network,
    label: "NLP Systems",
    detail: "sentiment, semantic similarity, text analytics",
    metric: "business feedback",
  },
  {
    icon: Database,
    label: "PySpark Engineering",
    detail: "Databricks, SparkR migration, Hadoop",
    metric: "cloud scale",
  },
  {
    icon: BrainCircuit,
    label: "Computer Vision",
    detail: "OpenCV, image recognition, capsule networks",
    metric: "deep learning",
  },
  {
    icon: LineChart,
    label: "Banking Analytics",
    detail: "risk, trade alerts, customer segmentation",
    metric: "DBS and Broadridge",
  },
  {
    icon: Network,
    label: "Decision Products",
    detail: "dashboards, causal modelling, forecasting",
    metric: "stakeholder ready",
  },
  {
    icon: CloudCog,
    label: "Cloud Platforms",
    detail: "Databricks AWS, Azure, Google Cloud",
    metric: "multi-cloud",
  },
  {
    icon: Database,
    label: "Core Stack",
    detail: "Python, SQL, R, Shell scripting",
    metric: "14 yrs engineering",
  },
];

const experience = [
  {
    company: "Pepsico",
    role: "Senior Data Scientist",
    period: "Aug 2023 - Now",
    focus: "Enterprise forecasting, GenAI, NLP, RAG, image recognition, and production ML workflows.",
    projects: [
      "Financial Planning and Analysis forecasting using Prophet, XGBoost, ARIMA, and ARIMAX with Python and PySpark.",
      "Azure MLOps integration with Azure Repos and DevOps CI/CD for multi-horizon forecast automation.",
      "Cockpit GPT with semantic modeling, embeddings, LangChain, LLM workflows, RAG architecture, sentiment analysis, and OpenCV use cases.",
    ],
  },
  {
    company: "Innominds",
    role: "Associate Manager - Data Science",
    period: "Nov 2018 - Jul 2023",
    focus: "Led data science delivery across exchange operations, retail forecasting, rumor detection, and MLOps maturity.",
    projects: [
      "Index Evaluation Workbench for NASDAQ, built on Databricks AWS with migration from Excel and R-based models into Python and PySpark.",
      "Walmart advance analytics framework for model selection, causal modelling, and sales or units forecasting.",
      "Social media rumor detection model for an Asian stock exchange using text preprocessing, frequency-based embeddings, SVM, and MLOps maturity level 2.",
    ],
  },
  {
    company: "Development Bank of Singapore",
    role: "Analytics Developer",
    period: "Nov 2016 - Oct 2018",
    focus: "Built banking analytics systems for risk, trade analysis, customer intelligence, and operational acceleration.",
    projects: [
      "Loan defaulter prediction using Python, sklearn, and KNN classifier to support relationship manager decisions.",
      "Trade alert LC analysis using Gensim, Word2Vec, and semantic similarity to match buyer, seller, quantity, and discrepancy signals.",
      "Customer 360 contextual marketing model, QlikView KYC dashboards, SparkR migration, and recruitment analytics in Shiny.",
    ],
  },
  {
    company: "Broadridge Financial Solutions",
    role: "Data Scientist",
    period: "Feb 2016 - Nov 2016",
    focus: "Automated trade operations and internal data extraction workflows with Python, NLP, and web scraping.",
    projects: [
      "Automated manual trade allocations by reading Outlook mails, parsing attachments across document formats, and extracting entities with Stanford NER.",
      "Built internal website extraction workflows using Beautiful Soup, Selenium, and urllib2 to export fund-related information.",
    ],
  },
  {
    company: "Tata Consultancy Services",
    role: "Developer",
    period: "Nov 2011 - Feb 2016",
    focus: "Delivered customer analytics, recommendation systems, and telecom application development.",
    projects: [
      "Customer segmentation model for a major bank using K-means clustering, K-nearest neighbors, decision trees, and R Shiny UI.",
      "Coupon recommendation system using collaborative filtering and R Shiny.",
      "Telenor fixed billing application support, mainframe middleware, incident resolution, batch monitoring, cleanup, and release documentation.",
    ],
  },
];

const achievements = [
  {
    title: "Best Runner Up Team",
    source: "Innominds",
    date: "2021",
    detail: "Recognized as Best Runner Up Team of the year.",
  },
  {
    title: "Paper Presentation First Prize",
    source: "Gudlavalleru Engineering College",
    date: "2009",
    detail: "Won first prize for a paper presentation on Emotion Computing.",
  },
  {
    title: "Programming and Debugging First Prize",
    source: "SRK Institute of Technology",
    date: "2009",
    detail: "Won first prize in a programming and debugging contest.",
  },
  {
    title: "Blue Eyes Paper Presentation First Prize",
    source: "PVP Siddhartha Institute of Technology",
    date: "2008",
    detail: "Won first prize for presenting Blue Eyes technology using Bluetooth.",
  },
  {
    title: "Google Cloud Data Engineering",
    source: "Coursera",
    date: "2020",
    detail: "Completed the Data Engineering with Google Cloud Professional Certificate.",
  },
  {
    title: "Data Science Specialization",
    source: "Johns Hopkins University",
    date: "2015",
    detail: "Completed Coursera specialization in Data Science.",
  },
];

type FadeInProps<T extends ElementType> = {
  as?: T;
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
};

function FadeIn<T extends ElementType = "div">({
  as,
  children,
  className,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
}: FadeInProps<T>) {
  const Component = useMemo(() => motion.create(as || "div"), [as]);

  return (
    <Component
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </Component>
  );
}

function ContactButton() {
  const contactLinks = [
    {
      label: "Mobile",
      value: "+91 949 488 8646",
      href: "tel:+919494888646",
      icon: Phone,
    },
    {
      label: "Mail",
      value: "ai.gopalakrishna@gmail.com",
      href: "mailto:ai.gopalakrishna@gmail.com",
      icon: Mail,
    },
    {
      label: "LinkedIn",
      value: "gopalakrishna",
      href: "https://www.linkedin.com/in/gopalakrishna/",
      icon: Linkedin,
    },
  ];

  return (
    <div
      className="grid shrink-0 gap-2 rounded-[28px] p-2 sm:grid-cols-3 sm:rounded-full"
      style={{
        background:
          "linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)",
        boxShadow:
          "0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset",
      }}
    >
      {contactLinks.map((item) => {
        const Icon = item.icon;

        return (
          <a
            key={item.label}
            href={item.href}
            target={item.label === "LinkedIn" ? "_blank" : undefined}
            rel={item.label === "LinkedIn" ? "noreferrer" : undefined}
            aria-label={`${item.label}: ${item.value}`}
            title={`${item.label}: ${item.value}`}
            className="group inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/35 bg-white/10 px-4 py-2 text-[0.68rem] font-medium uppercase tracking-widest text-white outline outline-1 outline-offset-[-2px] outline-white/35 transition duration-200 hover:bg-white/20 sm:px-4 md:px-5 md:text-xs"
          >
            <Icon className="h-4 w-4 shrink-0 transition group-hover:scale-110" strokeWidth={2} />
            <span>{item.label}</span>
          </a>
        );
      })}
    </div>
  );
}

function Magnet({
  children,
  padding = 150,
  strength = 3,
  activeTransition = "transform 0.3s ease-out",
  inactiveTransition = "transform 0.6s ease-in-out",
}: {
  children: ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      const element = ref.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const insideX = event.clientX >= rect.left - padding && event.clientX <= rect.right + padding;
      const insideY = event.clientY >= rect.top - padding && event.clientY <= rect.bottom + padding;

      if (!insideX || !insideY) {
        setActive(false);
        x.set(0);
        y.set(0);
        return;
      }

      setActive(true);
      x.set((event.clientX - (rect.left + rect.width / 2)) / strength);
      y.set((event.clientY - (rect.top + rect.height / 2)) / strength);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [padding, strength, x, y]);

  return (
    <motion.div
      ref={ref}
      style={{
        x,
        y,
        transition: active ? activeTransition : inactiveTransition,
        willChange: "transform",
      }}
    >
      {children}
    </motion.div>
  );
}

function AnimatedText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.2"],
  });

  return (
    <p
      ref={ref}
      className="max-w-[680px] text-center text-[clamp(1rem,2vw,1.35rem)] font-medium leading-relaxed text-[#D7E2EA]"
    >
      {text.split("").map((char, index) => (
        <AnimatedCharacter
          key={`${char}-${index}`}
          char={char}
          index={index}
          total={text.length}
          progress={scrollYProgress}
        />
      ))}
    </p>
  );
}

function AnimatedCharacter({
  char,
  index,
  total,
  progress,
}: {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = Math.min(start + 0.12, 1);
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="invisible">{char === " " ? "\u00A0" : char}</span>
      <motion.span className="absolute inset-0" style={{ opacity }}>
        {char === " " ? "\u00A0" : char}
      </motion.span>
    </span>
  );
}

function HeroSection() {
  const navItems = [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#skills" },
    { label: "Achievements", href: "#projects" },
    { label: "Contact", href: "mailto:ai.gopalakrishna@gmail.com" },
  ];

  return (
    <section className="relative flex h-screen min-h-[620px] flex-col overflow-x-clip bg-[#0C0C0C]">
      <FadeIn as="nav" delay={0} y={-12} className="relative z-20 flex justify-between px-6 pt-8 text-sm font-medium uppercase tracking-wider text-[#D7E2EA] md:px-10 md:pt-10 md:text-lg lg:text-[1.4rem]">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="transition duration-200 hover:opacity-70"
          >
            {item.label}
          </a>
        ))}
      </FadeIn>

      <FadeIn
        delay={0.15}
        y={40}
        className="relative z-0 mt-8 w-full overflow-hidden sm:mt-6 md:mt-2"
      >
        <h1 className="hero-heading w-full whitespace-nowrap text-center text-[12vw] font-black uppercase leading-none tracking-tight sm:text-[12vw] md:text-[12.25vw] lg:text-[12vw]">
          Gopala Krishna
        </h1>
      </FadeIn>

      <FadeIn
        delay={0.6}
        y={30}
        className="absolute left-1/2 top-1/2 z-10 w-[280px] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:w-[360px] sm:translate-y-0 md:w-[440px] lg:w-[520px]"
      >
        <Magnet
          padding={150}
          strength={3}
          activeTransition="transform 0.3s ease-out"
          inactiveTransition="transform 0.6s ease-in-out"
        >
          <img
            src={portraitUrl}
            alt="3D portrait illustration"
            className="w-full select-none object-contain"
            draggable={false}
          />
        </Magnet>
      </FadeIn>

      <div className="relative z-20 mt-auto flex items-end px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p className="max-w-[160px] text-[clamp(0.75rem,1.4vw,1.5rem)] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[220px] md:max-w-[260px]">
            AI/ML engineer building scalable data products, forecasting systems, and GenAI workflows
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const panelY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [36, -36]);
  const cardY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-18, 18]);
  const featuredSkills = [skillSignals[0], skillSignals[1], skillSignals[2], skillSignals[4]];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#0C0C0C] px-5 pb-16 pt-24 sm:px-8 sm:pt-32 md:px-10 md:pt-40"
    >
      <motion.div
        className="liquid-glass-panel mx-auto max-w-7xl overflow-hidden rounded-[40px] p-5 sm:rounded-[50px] sm:p-7 md:rounded-[60px] md:p-10"
        style={{ y: panelY }}
      >
        <div className="grid gap-8 lg:grid-cols-[0.38fr_0.62fr] lg:items-stretch">
          <FadeIn y={28} className="flex min-h-[360px] flex-col justify-between">
            <div>
              <p className="mb-5 text-xs font-medium uppercase tracking-[0.24em] text-[#D7E2EA]/60 sm:text-sm">
                Skill signal
              </p>
              <h2 className="hero-heading text-[clamp(2.8rem,7vw,96px)] font-black uppercase leading-none tracking-tight">
                Intelligence stack
              </h2>
              <p className="mt-6 max-w-md text-[clamp(1rem,1.5vw,1.2rem)] font-light leading-relaxed text-[#D7E2EA]/74">
                Enterprise AI systems built from statistical modeling, cloud data engineering, MLOps, and GenAI delivery.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3">
              {[
                ["14", "software years"],
                ["10+", "AI/ML years"],
                ["95%+", "forecasting accuracy"],
                ["3", "cloud platforms"],
              ].map(([value, label]) => (
                <div key={label} className="liquid-glass-card rounded-[28px] p-4">
                  <p className="text-4xl font-black leading-none text-[#D7E2EA] sm:text-5xl">
                    {value}
                  </p>
                  <p className="mt-2 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-[#D7E2EA]/56">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>

          <motion.div
            className="grid gap-3 sm:grid-cols-2"
            style={{ y: cardY }}
          >
            {featuredSkills.map((item, index) => (
              <SkillSignalCard key={item.label} item={item} index={index} />
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function SkillSignalCard({
  item,
  index,
}: {
  item: (typeof skillSignals)[number];
  index: number;
}) {
  const Icon = item.icon;
  const compactLabel =
    item.label === "Time Series Forecasting"
      ? "Forecasting"
      : item.label === "MLOps Delivery"
        ? "MLOps"
        : item.label === "Generative AI"
          ? "GenAI"
          : item.label === "PySpark Engineering"
            ? "PySpark"
            : item.label;

  return (
    <FadeIn delay={index * 0.05} y={24}>
      <div className="liquid-glass-card group flex min-h-[174px] flex-col justify-between rounded-[30px] p-4 transition duration-300 hover:-translate-y-1 sm:min-h-[210px] sm:p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="rounded-full border border-[#D7E2EA]/18 bg-[#D7E2EA]/10 p-3 text-[#D7E2EA]">
            <Icon className="h-5 w-5" strokeWidth={1.8} />
          </div>
          <p className="max-w-[104px] text-right text-[0.62rem] font-medium uppercase tracking-[0.14em] text-[#D7E2EA]/50">
            {item.metric}
          </p>
        </div>
        <div>
          <h3 className="text-[1.25rem] font-black uppercase leading-none tracking-tight text-[#D7E2EA] sm:text-[1.45rem]">
            {compactLabel}
          </h3>
          <p className="mt-3 text-sm font-light leading-snug text-[#D7E2EA]/66">
            {item.detail}
          </p>
        </div>
      </div>
    </FadeIn>
  );
}

function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10"
    >
      {decorativeImages.map((image) => (
        <FadeIn
          key={image.src}
          delay={image.delay}
          duration={0.9}
          x={image.x}
          y={0}
          className={`pointer-events-none absolute ${image.className}`}
        >
          <img src={image.src} alt="" loading="lazy" className="w-full select-none object-contain" />
        </FadeIn>
      ))}
      <div className="relative z-10 flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn delay={0} y={40}>
          <h2 className="hero-heading text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight">
            About me
          </h2>
        </FadeIn>
        <div className="flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
          <AnimatedText text="I am a results-driven AI/ML engineer and senior data scientist with 14 years in software engineering and 10+ years delivering enterprise machine learning, MLOps, forecasting, NLP, and GenAI solutions across FMCG, banking, finance, and telecom." />
          <ContactButton />
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section
      id="skills"
      className="relative rounded-t-[40px] bg-[#0C0C0C] px-5 py-20 text-[#D7E2EA] sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn y={40}>
        <h2 className="hero-heading mb-10 text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight sm:mb-14 md:mb-20">
          Experience
        </h2>
      </FadeIn>
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-4">
          {experience.map((role, index) => (
            <FadeIn key={role.company} delay={index * 0.08} y={30}>
              <article className="liquid-glass-panel grid gap-6 rounded-[34px] p-5 sm:rounded-[44px] sm:p-7 lg:grid-cols-[0.34fr_0.66fr] lg:p-8">
                <div className="flex flex-col justify-between gap-8">
                  <div>
                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#D7E2EA]/54">
                      {role.period}
                    </p>
                    <h3 className="mt-4 text-[clamp(2rem,4vw,4.6rem)] font-black uppercase leading-none tracking-tight text-[#D7E2EA]">
                      {role.company}
                    </h3>
                    <p className="mt-3 text-[clamp(1rem,1.6vw,1.35rem)] font-medium uppercase tracking-wide text-[#D7E2EA]/70">
                      {role.role}
                    </p>
                  </div>
                  <p className="max-w-md text-base font-light leading-relaxed text-[#D7E2EA]/68 sm:text-lg">
                    {role.focus}
                  </p>
                </div>
                <div className="grid gap-3">
                  {role.projects.map((project, projectIndex) => (
                    <div
                      key={project}
                      className="rounded-[26px] border border-[#D7E2EA]/14 bg-[#D7E2EA]/[0.045] p-4 shadow-[inset_0_1px_0_rgba(215,226,234,0.08)] sm:p-5"
                    >
                      <div className="flex gap-4">
                        <span className="mt-1 text-xl font-black leading-none text-[#BBCCD7]/72">
                          {String(projectIndex + 1).padStart(2, "0")}
                        </span>
                        <p className="text-base font-light leading-relaxed text-[#D7E2EA]/78 sm:text-lg">
                          {project}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 bg-[#0C0C0C] px-5 py-16 sm:px-8 sm:py-20 md:px-10 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <FadeIn y={32}>
          <div className="liquid-glass-panel mb-5 grid gap-6 overflow-hidden rounded-[36px] p-5 sm:rounded-[46px] sm:p-7 md:rounded-[56px] md:p-8 lg:grid-cols-[1fr_0.72fr] lg:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D7E2EA]/56 sm:text-sm">
                Achievements
              </p>
              <h2 className="hero-heading mt-4 max-w-4xl text-[clamp(3rem,8.5vw,112px)] font-black uppercase leading-none tracking-tight">
                Recognition wall
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {[
                ["4", "awards"],
                ["2", "certificates"],
                ["2008", "first prize start"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-[24px] border border-[#D7E2EA]/14 bg-[#D7E2EA]/[0.045] p-4">
                  <p className="text-4xl font-black leading-none text-[#D7E2EA]">{value}</p>
                  <p className="mt-2 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-[#D7E2EA]/56">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        <div className="grid auto-rows-[minmax(230px,auto)] gap-4 md:grid-cols-6">
          {achievements.map((achievement, index) => (
            <FadeIn
              key={achievement.title}
              delay={index * 0.06}
              y={30}
              className={
                index === 0 || index === 5
                  ? "md:col-span-3"
                  : index === 1
                    ? "md:col-span-3"
                    : "md:col-span-2"
              }
            >
              <article
                className="liquid-glass-card flex h-full min-h-[230px] flex-col justify-between rounded-[32px] p-5 sm:rounded-[40px] sm:p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D7E2EA]/54 sm:text-sm">
                      {achievement.date}
                    </p>
                    <span className="text-2xl font-black leading-none text-[#BBCCD7]/62 sm:text-3xl">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-7 max-w-[12ch] text-[clamp(1.65rem,2.5vw,2.7rem)] font-black uppercase leading-none tracking-tight text-[#D7E2EA]">
                    {achievement.title}
                  </h3>
                </div>
                <div className="mt-8">
                  <p className="text-sm font-medium uppercase tracking-[0.16em] text-[#D7E2EA]/52">
                    {achievement.source}
                  </p>
                  <p className="mt-3 text-base font-light leading-relaxed text-[#D7E2EA]/72">
                    {achievement.detail}
                  </p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export function App() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#0C0C0C] font-kanit">
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
    </main>
  );
}
