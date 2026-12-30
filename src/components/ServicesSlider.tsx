"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  BedDouble,
  Users,
  Utensils,
  Stethoscope,
  Sparkles,
  Heart,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const SLIDE_DURATION = 10000; // 10 seconds per slide

const servicesSlides = [
  {
    icon: BedDouble,
    color: "text-[#B44C0A] bg-[#FCE8D5]",
    image: "/images/services/bed-care.jpg",
    imageHint: "public/images/services/bed-care.jpg",
    en: {
      shortTab: "Bed & Care",
      title: "Separate Bed & 24/7 Supervision",
      desc: "Safe, clean residential accommodation with dedicated beds, fresh linens, and round-the-clock care staff ensuring every resident rests peacefully.",
    },
    te: {
      shortTab: "మంచం & సంరక్షణ",
      title: "ప్రత్యేక మంచం & 24/7 పర్యవేక్షణ",
      desc: "ప్రత్యేక పడకలు, శుభ్రమైన పరుపులు మరియు నిరంతర సంరక్షణ సిబ్బందితో సురక్షితమైన నివాస వసతి.",
    },
  },
  {
    icon: Users,
    color: "text-brand-green bg-brand-green/10",
    image: "/images/services/daycare.jpg",
    imageHint: "public/images/services/daycare.jpg",
    en: {
      shortTab: "Day-Care (6+)",
      title: "Day-Care & Residential (6+ Years)",
      desc: "A structured, loving home for intellectually disabled individuals aged 6 to 60 and elderly residents, providing daily routine, safety, and belonging.",
    },
    te: {
      shortTab: "డే-కేర్ (6+)",
      title: "డే-కేర్ & నివాస వసతి (6+ సంవత్సరాలు)",
      desc: "6 నుండి 60 సంవత్సరాల మానసిక వికలాంగులు మరియు వృద్ధుల కోసం క్రమశిక్షణతో కూడిన, ప్రేమపూర్వక నిలయం.",
    },
  },
  {
    icon: Utensils,
    color: "text-[#B44C0A] bg-[#FCE8D5]",
    image: "/images/services/meals.jpg",
    imageHint: "public/images/services/meals.jpg",
    en: {
      shortTab: "Nutritious Meals",
      title: "Nutritious Meals Daily",
      desc: "Fresh, hygienic, home-style breakfast, lunch, evening snacks, and dinner prepared with care every day for health and strength.",
    },
    te: {
      shortTab: "పోషకాహారం",
      title: "రోజువారీ పోషకాహారం",
      desc: "ఆరోగ్యం మరియు బలం కోసం ప్రతిరోజూ తాజా, శుభ్రమైన అల్పాహారం, మధ్యాహ్న భోజనం, సాయంత్రం స్నాక్స్ మరియు రాత్రి భోజనం.",
    },
  },
  {
    icon: Stethoscope,
    color: "text-brand-red bg-brand-red/10",
    image: "/images/services/doctor-checkup.jpg",
    imageHint: "public/images/services/doctor-checkup.jpg",
    en: {
      shortTab: "Medical Care",
      title: "Regular Medical Care & Check-ups",
      desc: "Consistent medication management, routine doctor visits and health check-ups, and timely medical support whenever needed.",
    },
    te: {
      shortTab: "వైద్య సంరక్షణ",
      title: "క్రమం తప్పని వైద్య సంరక్షణ & పరీక్షలు",
      desc: "నిరంతర మందుల పర్యవేక్షణ, డాక్టర్ పరీక్షలు మరియు అవసరమైనప్పుడు సమయానికి వైద్య సహాయం.",
    },
  },
  {
    icon: Sparkles,
    color: "text-brand-sky bg-brand-sky/10",
    image: "/images/services/yoga.jpg",
    imageHint: "public/images/services/yoga.jpg",
    en: {
      shortTab: "Yoga & Fun",
      title: "Yoga, Walking & Recreation",
      desc: "Daily morning yoga, gentle physical walks, games, and engaging recreational therapy to encourage joy, calm, and mobility.",
    },
    te: {
      shortTab: "యోగా & వినోదం",
      title: "యోగా, నడక & వినోద కార్యక్రమాలు",
      desc: "ఆనందం మరియు చురుకుదనం కోసం రోజువారీ ఉదయం యోగా, నడక మరియు ఆహ్లాదకరమైన వినోద థెరపీ.",
    },
  },
  {
    icon: Heart,
    color: "text-[#B44C0A] bg-[#FCE8D5]",
    image: "/images/services/support.jpg",
    imageHint: "public/images/services/support.jpg",
    en: {
      shortTab: "Skill-Building",
      title: "Emotional Support & Skill-Building",
      desc: "Patient, compassionate guidance that nurtures everyday life skills, confidence, and a genuine sense of family belonging.",
    },
    te: {
      shortTab: "నైపుణ్య అభివృద్ధి",
      title: "మానసిక మద్దతు & నైపుణ్య అభివృద్ధి",
      desc: "రోజువారీ జీవన నైపుణ్యాలు, ఆత్మవిశ్వాసం మరియు ఆత్మీయతను పెంపొందించే కరుణామయ మార్గదర్శకత్వం.",
    },
  },
];

export default function ServicesSlider() {
  const { lang } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [imageError, setImageError] = useState<Record<number, boolean>>({});

  const current = servicesSlides[activeIndex];
  const text = current[lang];
  const Icon = current.icon;

  // Typewriter effect whenever slide or language changes
  useEffect(() => {
    setTypedText("");
    let charIndex = 0;
    const fullText = text.desc;
    const typingSpeed = 28; // ms per character

    const typeTimer = setInterval(() => {
      charIndex += 1;
      setTypedText(fullText.slice(0, charIndex));
      if (charIndex >= fullText.length) {
        clearInterval(typeTimer);
      }
    }, typingSpeed);

    return () => clearInterval(typeTimer);
  }, [activeIndex, lang, text.desc]);

  // 10-second progress bar & auto-advance
  useEffect(() => {
    if (isPaused) return;

    const tick = 100; // update bar every 100ms
    const step = (tick / SLIDE_DURATION) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          setActiveIndex((idx) => (idx + 1) % servicesSlides.length);
          return 0;
        }
        return prev + step;
      });
    }, tick);

    return () => clearInterval(timer);
  }, [isPaused, activeIndex]);

  const goToSlide = (idx: number) => {
    setActiveIndex(idx);
    setProgress(0);
  };

  const nextSlide = () =>
    goToSlide((activeIndex + 1) % servicesSlides.length);
  const prevSlide = () =>
    goToSlide(
      (activeIndex - 1 + servicesSlides.length) % servicesSlides.length
    );

  return (
    <section
      id="services"
      className="bg-white/95 py-16 sm:py-20 border-b border-[#B44C0A]/15"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-green">
            {lang === "en" ? "What We Provide" : "మేము అందించే సేవలు"}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F1B2B] mt-2">
            {lang === "en"
              ? "Residential Institute Services"
              : "నివాస సంస్థ సేవలు"}
          </h2>
        </div>

        {/* Main Interactive Slide Card */}
        <div className="rounded-3xl border border-[#B44C0A]/20 bg-[#FFF7ED] shadow-lg overflow-hidden">
          <div className="grid lg:grid-cols-12 items-stretch min-h-[380px]">
            {/* Left: Gesture Icon + Typed Content */}
            <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <div
                    className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl shadow-sm ${current.color}`}
                  >
                    <Icon className="h-8 w-8" />
                  </div>
                  <span className="text-sm font-bold text-[#B44C0A] bg-[#FCE8D5] px-3.5 py-1.5 rounded-full">
                    {activeIndex + 1} / {servicesSlides.length}
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F1B2B] leading-tight">
                  {text.title}
                </h3>

                {/* Typewriter Text */}
                <p className="text-lg sm:text-xl text-[#334155] leading-relaxed min-h-[96px]">
                  {typedText}
                  <span className="inline-block w-[3px] h-5 bg-[#B44C0A] ml-1 align-middle animate-pulse" />
                </p>
              </div>

              {/* Controls Row */}
              <div className="flex items-center gap-3 pt-4">
                <button
                  type="button"
                  onClick={prevSlide}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#B44C0A]/30 bg-white text-[#0F1B2B] hover:bg-[#FCE8D5] transition-colors cursor-pointer"
                  aria-label="Previous service"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-[#B44C0A]/30 bg-white px-4 text-sm font-bold text-[#0F1B2B] hover:bg-[#FCE8D5] transition-colors cursor-pointer"
                >
                  {isPaused ? (
                    <>
                      <Play className="h-4 w-4 text-[#B44C0A]" />
                      {lang === "en" ? "Resume" : "కొనసాగించు"}
                    </>
                  ) : (
                    <>
                      <Pause className="h-4 w-4 text-[#B44C0A]" />
                      {lang === "en" ? "Pause" : "ఆపు"}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#B44C0A]/30 bg-white text-[#0F1B2B] hover:bg-[#FCE8D5] transition-colors cursor-pointer"
                  aria-label="Next service"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Right: Reference Photo Area */}
            <div className="lg:col-span-5 relative bg-[#0F1B2B]/5 min-h-[260px] lg:min-h-full flex items-center justify-center border-t lg:border-t-0 lg:border-l border-[#B44C0A]/15">
              {!imageError[activeIndex] ? (
                <Image
                  key={current.image}
                  src={current.image}
                  alt={text.title}
                  fill
                  className="object-cover"
                  onError={() =>
                    setImageError((prev) => ({ ...prev, [activeIndex]: true }))
                  }
                />
              ) : (
                <div className="p-8 text-center space-y-3">
                  <div
                    className={`mx-auto inline-flex h-20 w-20 items-center justify-center rounded-3xl shadow-sm ${current.color}`}
                  >
                    <Icon className="h-10 w-10" />
                  </div>
                  <p className="text-sm font-bold text-[#0F1B2B]">
                    {lang === "en" ? "Add Photo Here" : "ఇక్కడ ఫోటో జోడించండి"}
                  </p>
                  <p className="text-xs text-[#334155] font-mono bg-white/80 px-3 py-1.5 rounded-lg border border-[#B44C0A]/20">
                    {current.imageHint}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Bottom 10-Second Progress Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-t border-[#B44C0A]/15 bg-white">
            {servicesSlides.map((s, idx) => {
              const isActive = idx === activeIndex;
              const TabIcon = s.icon;
              return (
                <button
                  key={s.en.shortTab}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  className={`relative p-4 text-left transition-colors cursor-pointer border-r border-[#B44C0A]/10 last:border-r-0 ${
                    isActive ? "bg-[#FCE8D5]/60" : "hover:bg-[#FFF7ED]"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <TabIcon
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? "text-[#B44C0A]" : "text-[#334155]"
                      }`}
                    />
                    <span
                      className={`text-xs sm:text-sm font-bold truncate ${
                        isActive ? "text-[#0F1B2B]" : "text-[#334155]"
                      }`}
                    >
                      {s[lang].shortTab}
                    </span>
                  </div>

                  {/* 10s Progress Fill Bar */}
                  <div className="mt-2.5 h-1.5 w-full rounded-full bg-gray-200 overflow-hidden">
                    <div
                      className="h-full bg-[#B44C0A] transition-all duration-100 ease-linear"
                      style={{
                        width: isActive ? `${progress}%` : "0%",
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
