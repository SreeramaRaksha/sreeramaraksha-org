"use client";

import { Heart, FileCheck2, Utensils, BedDouble, Bus, Stethoscope } from "lucide-react";
import Navbar from "@/components/Navbar";
import FloatingPetals from "@/components/FloatingPetals";
import { useLanguage } from "@/context/LanguageContext";

const rationOptions = [
  {
    icon: Utensils,
    amount: "₹2,500",
    en: { title: "One Day Meals", desc: "Sponsor breakfast, lunch, and dinner for all residents." },
    te: { title: "ఒక రోజు భోజనం", desc: "నివాసులందరికీ అల్పాహారం, మధ్యాహ్న & రాత్రి భోజనం." },
  },
  {
    icon: Stethoscope,
    amount: "₹5,000",
    en: { title: "Monthly Ration & Medicines", desc: "Supports rice, dal, vegetables, and essential medicines." },
    te: { title: "నెలవారీ రేషన్ & మందులు", desc: "బియ్యం, పప్పు, కూరగాయలు మరియు అవసరమైన మందుల కోసం." },
  },
  {
    icon: BedDouble,
    amount: "₹12,000",
    en: { title: "Sponsor a Resident (Monthly)", desc: "Covers accommodation, 3 meals daily, hygiene, and care." },
    te: { title: "నివాసి సంరక్షణ (నెలవారీ)", desc: "వసతి, 3 పూటలా భోజనం మరియు పూర్తి సంరక్షణ కోసం." },
  },
  {
    icon: Bus,
    amount: "Any Amount",
    en: { title: "2027 Goal: Children's Transport Vehicle", desc: "Contribute toward a safe vehicle for hospital visits & outings." },
    te: { title: "2027 లక్ష్యం: పిల్లల రవాణా వాహనం", desc: "ఆసుపత్రి పరీక్షలు మరియు ప్రయాణాల కోసం వాహన నిధి." },
  },
];

export default function DonatePage() {
  const { lang } = useLanguage();

  return (
    <div className="relative min-h-screen flex flex-col bg-[#FFF7ED] text-[#334155]">
      <FloatingPetals />
      <Navbar />

      <main className="relative z-10 flex-1 pt-28 pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCE8D5] border border-[#B44C0A]/30 px-4 py-1.5 text-xs sm:text-sm font-bold text-[#B44C0A]">
            <FileCheck2 className="h-4 w-4" />
            {lang === "en"
              ? "80G Tax Exemption Available for All Donors"
              : "దాతలందరికీ 80G పన్ను మినహాయింపు అందుబాటులో ఉంది"}
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#0F1B2B]">
            {lang === "en" ? "Support Our Home & Vision" : "మా ఆశ్రమానికి & లక్ష్యానికి సహకరించండి"}
          </h1>
          <p className="text-base sm:text-lg text-[#334155]">
            {lang === "en"
              ? "Every contribution goes directly toward daily ration, clean beds, medicines, and our 2027 goal of acquiring a safe transport vehicle."
              : "మీ ప్రతి విరాళం రోజువారీ రేషన్, శుభ్రమైన పడకలు, మందులు మరియు రవాణా వాహనం కోసం నేరుగా ఉపయోగపడుతుంది."}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {rationOptions.map((opt) => {
            const Icon = opt.icon;
            const text = opt[lang];
            return (
              <div
                key={opt.en.title}
                className="rounded-2xl bg-white border border-[#B44C0A]/20 p-7 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FCE8D5] text-[#B44C0A]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-serif text-2xl font-extrabold text-[#B44C0A]">
                      {opt.amount}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-[#0F1B2B]">
                    {text.title}
                  </h2>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    {text.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-3xl bg-[#0F1B2B] text-white p-8 sm:p-10 text-center space-y-4">
          <Heart className="h-8 w-8 text-[#F5C71A] fill-[#F5C71A] mx-auto" />
          <h2 className="font-serif text-3xl font-bold">
            {lang === "en" ? "Direct Bank & UPI Transfer" : "నేరుగా బ్యాంక్ & UPI బదిలీ"}
          </h2>
          <p className="text-sm sm:text-base text-slate-200">
            <strong>Sreerama Raksha Trust</strong> • A/C: <strong>120034696910</strong> • IFSC: <strong>CNRB0013096</strong> • UPI: <strong className="text-[#F5C71A]">sreeramaraksha@cnrb</strong>
          </p>
        </div>
      </main>
    </div>
  );
}
