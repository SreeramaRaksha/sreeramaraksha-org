"use client";

import Navbar from "@/components/Navbar";
import { useLanguage } from "@/context/LanguageContext";

const scheduleData = [
  {
    en: {
      time: "6 am",
      title: "Morning yoga",
      desc: "The day starts with gentle stretching and prayer in the courtyard.",
    },
    te: {
      time: "ఉ. 6 గం.",
      title: "ఉదయం యోగా",
      desc: "ఆవరణలో తేలికపాటి వ్యాయామం మరియు ప్రార్థనతో రోజు ప్రారంభమవుతుంది.",
    },
  },
  {
    en: {
      time: "8 am",
      title: "Breakfast together",
      desc: "A hot breakfast and morning medicines. Help is there for anyone who needs it.",
    },
    te: {
      time: "ఉ. 8 గం.",
      title: "కలిసి అల్పాహారం",
      desc: "వేడి అల్పాహారం మరియు ఉదయం మందులు. అవసరం ఉన్న ప్రతి ఒక్కరికీ సహాయం అందుబాటులో ఉంటుంది.",
    },
  },
  {
    en: {
      time: "10 am",
      title: "Learning and therapy",
      desc: "Life skills, craft, physiotherapy and one-to-one time, at each person's pace.",
    },
    te: {
      time: "ఉ. 10 గం.",
      title: "నేర్చుకోవడం మరియు థెరపీ",
      desc: "ప్రతి వ్యక్తి వేగానికి తగినట్లుగా జీవన నైపుణ్యాలు, చేతిపనులు, ఫిజియోథెరపీ మరియు వ్యక్తిగత సమయం.",
    },
  },
  {
    en: {
      time: "1 pm",
      title: "Lunch",
      desc: "Freshly cooked home food, eaten together. Donors can offer this meal in someone's name.",
    },
    te: {
      time: "మ. 1 గం.",
      title: "మధ్యాహ్న భోజనం",
      desc: "తాజాగా వండిన ఇంటి భోజనం, అందరూ కలిసి భుజిస్తారు. దాతలు ఎవరి పేరు మీదనైనా ఈ భోజనాన్ని అందించవచ్చు.",
    },
  },
  {
    en: {
      time: "4 pm",
      title: "Fresh air",
      desc: "A walk, games or a quiet sit in the shade.",
    },
    te: {
      time: "సా. 4 గం.",
      title: "స్వచ్ఛమైన గాలి",
      desc: "నడక, ఆటలు లేదా నీడలో ప్రశాంతంగా కూర్చోవడం.",
    },
  },
  {
    en: {
      time: "6 pm",
      title: "Evening bhajan",
      desc: "Lamps are lit and everyone gathers to sing.",
    },
    te: {
      time: "సా. 6 గం.",
      title: "సాయంత్రం భజన",
      desc: "దీపాలు వెలిగించి అందరూ కలిసి భజనలు పాడతారు.",
    },
  },
  {
    en: {
      time: "9 pm",
      title: "Night care",
      desc: "Most people are asleep. A caretaker stays through the night.",
    },
    te: {
      time: "రా. 9 గం.",
      title: "రాత్రి సంరక్షణ",
      desc: "చాలా మంది నిద్రపోతారు. రాత్రంతా ఒక సంరక్షకుడు అందుబాటులో ఉంటారు.",
    },
  },
];

const pageText = {
  en: {
    heroTitle: "Life here",
    heroSubtitle: "From yoga in the early morning to bhajans in the evening.",
    scheduleHeading: "One day, hour by hour",
    badge: "Sample timetable, to be confirmed by the home",
  },
  te: {
    heroTitle: "ఇక్కడ జీవనం",
    heroSubtitle: "తెల్లవారుజామున యోగా నుండి సాయంత్రం భజనల వరకు.",
    scheduleHeading: "ఒక రోజు, గంట గంటకు",
    badge: "నమూనా సమయ పట్టిక, ఆశ్రమం ద్వారా నిర్ధారించబడాల్సి ఉంది",
  },
};

export default function LifeHerePage() {
  const { lang } = useLanguage();
  const t = pageText[lang];

  return (
    <div className="min-h-screen flex flex-col bg-white text-brand-charcoal">
      <Navbar />

      <main className="flex-1 pt-20">
        {/* HERO BANNER */}
        <section className="relative bg-[#F5A800] overflow-hidden">
          <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-14 sm:py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-xl space-y-3 z-10">
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#1E1B5E]">
                {t.heroTitle}
              </h1>
              <p className="text-base sm:text-lg font-medium text-[#1E1B5E]/90">
                {t.heroSubtitle}
              </p>
            </div>

            {/* Yoga Illustration (matching preview) */}
            <div className="flex items-end justify-center gap-8 sm:gap-12 self-center md:self-end -mb-14 sm:-mb-16">
              {/* Person 1 */}
              <svg
                width="96"
                height="150"
                viewBox="0 0 96 150"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <ellipse cx="48" cy="144" rx="44" ry="8" fill="#C81054" />
                {/* Legs */}
                <rect x="33" y="96" width="12" height="46" rx="2" fill="#1E1B5E" />
                <rect x="51" y="96" width="12" height="46" rx="2" fill="#1E1B5E" />
                {/* Shirt */}
                <rect x="28" y="54" width="40" height="44" rx="4" fill="#FFFFFF" />
                {/* Arms raised */}
                <path
                  d="M28 64 L18 14"
                  stroke="#5A3825"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <path
                  d="M68 64 L78 14"
                  stroke="#5A3825"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                {/* Head */}
                <circle cx="48" cy="34" r="14" fill="#5A3825" />
                <path
                  d="M34 32 A14 14 0 0 1 62 32 Z"
                  fill="#1F1612"
                />
              </svg>

              {/* Person 2 */}
              <svg
                width="96"
                height="150"
                viewBox="0 0 96 150"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <ellipse cx="48" cy="144" rx="44" ry="8" fill="#FFFFFF" />
                {/* Legs */}
                <rect x="33" y="96" width="12" height="46" rx="2" fill="#FFFFFF" />
                <rect x="51" y="96" width="12" height="46" rx="2" fill="#FFFFFF" />
                {/* Shirt */}
                <rect x="28" y="54" width="40" height="44" rx="4" fill="#F06E0C" />
                {/* Arms raised */}
                <path
                  d="M28 64 L18 14"
                  stroke="#8D5A3B"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <path
                  d="M68 64 L78 14"
                  stroke="#8D5A3B"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                {/* Head */}
                <circle cx="48" cy="34" r="14" fill="#8D5A3B" />
                <path
                  d="M34 32 A14 14 0 0 1 62 32 Z"
                  fill="#1F1612"
                />
              </svg>
            </div>
          </div>
        </section>

        {/* DAILY SCHEDULE SECTION */}
        <section className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-20">
          <div className="space-y-4 mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E1B5E]">
              {t.scheduleHeading}
            </h2>
            <span className="inline-block rounded-md border border-dashed border-[#1E1B5E]/60 px-3.5 py-1.5 text-xs font-medium text-[#1E1B5E]">
              {t.badge}
            </span>
          </div>

          <div className="border-t border-[#1E1B5E]/20 divide-y divide-[#1E1B5E]/20">
            {scheduleData.map((item) => {
              const row = item[lang];
              return (
                <div
                  key={item.en.time}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-2 text-base font-bold text-[#1E1B5E]">
                    {row.time}
                  </div>
                  <div className="sm:col-span-10 space-y-1">
                    <h3 className="text-lg font-extrabold text-[#1E1B5E]">
                      {row.title}
                    </h3>
                    <p className="text-sm sm:text-base text-brand-charcoal/90 leading-relaxed">
                      {row.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}