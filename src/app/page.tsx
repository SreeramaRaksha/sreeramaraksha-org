"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Utensils,
  BedDouble,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  CalendarHeart,
  ChevronLeft,
  ChevronRight,
  Quote,
  Target,
  Bus,
  FileCheck2,
  Image as ImageIcon,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import FloatingPetals from "@/components/FloatingPetals";
import ServicesSlider from "@/components/ServicesSlider";
import MugguCommunity from "@/components/MugguCommunity";
import { useLanguage } from "@/context/LanguageContext";

const sliderImages = [
  {
    src: "/images/logo.jpg",
    enCaption: "Our Residential Home in Rampally, Hyderabad",
    teCaption: "హైదరాబాద్ రాంపల్లిలోని మా నివాస ఆశ్రమం",
  },
  {
    src: "/images/logo.jpg",
    enCaption: "Serving Fresh, Nutritious Meals Daily",
    teCaption: "రోజుకు తాజా, పోషకమైన భోజనం",
  },
  {
    src: "/images/logo.jpg",
    enCaption: "Daily Yoga, Prayer & Compassionate Care",
    teCaption: "రోజువారీ యోగా, ప్రార్థన & ప్రేమపూర్వక సంరక్షణ",
  },
];

const dailyQuotes = [
  {
    en: "No one has ever become poor by giving. Your kindness feeds, shelters, and heals.",
    te: "ఇవ్వడం వల్ల ఎవరూ పేదవారు కాలేదు. మీ దయ ఆకలిని తీరుస్తుంది, ఆశ్రయం ఇస్తుంది.",
  },
  {
    en: "Service to humanity is service to God. Every meal you sponsor brings a smile.",
    te: "మానవ సేవే మాధవ సేవ. మీరు అందించే ప్రతి భోజనం ఒక చిరునవ్వును తీసుకువస్తుంది.",
  },
  {
    en: "A small act of generosity today can change someone's entire tomorrow.",
    te: "ఈరోజు మీరు చేసే చిన్న సహాయం ఒకరి భవిష్యత్తును మార్చగలదు.",
  },
];

const goals2027 = [
  {
    icon: BedDouble,
    en: {
      title: "New Beds & Mattresses",
      desc: "Upgrading clean, comfortable beds and bedding for all residential members.",
    },
    te: {
      title: "కొత్త మంచాలు & పరుపులు",
      desc: "నివాసులందరికీ శుభ్రమైన, సౌకర్యవంతమైన పడకలు అందించడం.",
    },
  },
  {
    icon: Bus,
    en: {
      title: "Transport Vehicle for Children",
      desc: "Acquiring a safe vehicle for hospital visits, check-ups, and outings.",
    },
    te: {
      title: "పిల్లల కోసం రవాణా వాహనం",
      desc: "ఆసుపత్రి పరీక్షలు మరియు బయటకు తీసుకెళ్లడానికి సురక్షితమైన వాహనం ఏర్పాటు.",
    },
  },
  {
    icon: Utensils,
    en: {
      title: "Year-Round Ration Support",
      desc: "Ensuring uninterrupted monthly rice, dal, vegetables, and essentials.",
    },
    te: {
      title: "ఏడాది పొడవునా రేషన్ మద్దతు",
      desc: "బియ్యం, పప్పు, కూరగాయలు మరియు నిత్యావసరాలకు నిరంతర సహాయం.",
    },
  },
];

export default function HomePage() {
  const { lang } = useLanguage();
  const [slide, setSlide] = useState(0);

  // Auto-slide hero images every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((prev) => (prev + 1) % sliderImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Rotate Quote of the Day automatically by date
  const quoteIdx = new Date().getDate() % dailyQuotes.length;
  const activeQuote = dailyQuotes[quoteIdx][lang];

  return (
    <div className="relative min-h-screen flex flex-col bg-[#FFF7ED] text-[#334155]">
      <FloatingPetals />
      <Navbar />

      <main className="relative z-10 flex-1 pt-24">
        {/* TOP NEW YEAR BANNER */}
        <div className="bg-[#0F1B2B] text-white py-3 px-4 text-center text-xs sm:text-sm font-medium">
          <span className="inline-flex items-center gap-2 flex-wrap justify-center">
            <CalendarHeart className="h-4 w-4 text-[#F5C71A] shrink-0" />
            <span>
              <strong>
                {lang === "en"
                  ? "Make This New Year Meaningful:"
                  : "ఈ నూతన సంవత్సరాన్ని అర్థవంతం చేయండి:"}
              </strong>{" "}
              {lang === "en"
                ? "Sponsor a resident's monthly care or donate meals on a special occasion."
                : "ఒక నివాసి నెలవారీ సంరక్షణకు సహకరించండి లేదా భోజనం విరాళంగా ఇవ్వండి."}
            </span>
            <Link
              href="/donate"
              className="underline font-bold text-[#F5C71A] hover:text-white transition-colors ml-1"
            >
              {lang === "en" ? "Support Today →" : "ఈరోజే సహకరించండి →"}
            </Link>
          </span>
        </div>

        {/* QUOTE OF THE DAY BAR */}
        <div className="bg-[#FCE8D5] border-b border-[#B44C0A]/20 py-3 px-4 text-center">
          <p className="max-w-4xl mx-auto inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#B44C0A]">
            <Quote className="h-4 w-4 shrink-0" />
            <span className="italic">&ldquo;{activeQuote}&rdquo;</span>
          </p>
        </div>

        {/* HERO SECTION WITH IMAGE SLIDER */}
        <section className="relative overflow-hidden border-b border-[#B44C0A]/15">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-green/10 border border-brand-green/30 px-4 py-1.5 text-xs sm:text-sm font-bold text-brand-green">
                  <ShieldCheck className="h-4 w-4" />
                  {lang === "en"
                    ? "Regd. by Govt. of Telangana • No. BK IV/9/2025"
                    : "తెలంగాణ ప్రభుత్వ రిజిస్ట్రేషన్ • నం. BK IV/9/2025"}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCE8D5] border border-[#B44C0A]/30 px-4 py-1.5 text-xs sm:text-sm font-bold text-[#B44C0A]">
                  <FileCheck2 className="h-4 w-4" />
                  {lang === "en"
                    ? "80G Tax Exemption Available"
                    : "80G పన్ను మినహాయింపు ఉంది"}
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0F1B2B] leading-[1.12]">
                {lang === "en" ? "Welcome to " : "స్వాగతం — "}
                <span className="text-[#B44C0A]">
                  {lang === "en" ? "Sreerama Raksha" : "శ్రీరామ రక్ష"}
                </span>
              </h1>

              <p className="text-lg sm:text-xl font-medium text-[#334155] max-w-2xl leading-relaxed">
                {lang === "en"
                  ? "A place to learn, grow, and connect. We provide a clean, dignified, and loving residential home for intellectually disabled individuals (ages 6 to 60) and old age care—handling meals, hygiene, medication, and daily joy since 2018."
                  : "నేర్చుకోవడానికి, ఎదగడానికి మరియు ఆత్మీయంగా కలవడానికి ఒక నిలయం. 2018 నుండి మానసిక వికలాంగులు (6–60 సంవత్సరాలు) మరియు వృద్ధుల కోసం గౌరవప్రదమైన, ప్రేమపూర్వక నివాస వసతిని అందిస్తున్నాము."}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/donate"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#B44C0A] px-8 py-4 text-base sm:text-lg font-extrabold text-white shadow-lg shadow-[#B44C0A]/25 hover:bg-[#933D07] transition-all"
                >
                  {lang === "en"
                    ? "Sponsor a Resident"
                    : "నివాసికి స్పాన్సర్ చేయండి"}
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  href="/our-story"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-[#0F1B2B] bg-white px-7 py-4 text-base font-bold text-[#0F1B2B] hover:bg-[#FCE8D5] transition-all"
                >
                  {lang === "en" ? "Our Story & Motive" : "మా కథ & లక్ష్యం"}
                </Link>
              </div>
            </div>

            {/* Right: Auto-Sliding Image Showcase */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-[#0F1B2B] aspect-[16/11]">
                <Image
                  src={sliderImages[slide].src}
                  alt={sliderImages[slide].enCaption}
                  fill
                  className="object-cover transition-opacity duration-500"
                  priority
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6">
                  <p className="text-white font-serif text-lg sm:text-xl font-bold">
                    {lang === "en"
                      ? sliderImages[slide].enCaption
                      : sliderImages[slide].teCaption}
                  </p>
                </div>

                {/* Prev / Next Arrows */}
                <button
                  type="button"
                  onClick={() =>
                    setSlide(
                      (prev) =>
                        (prev - 1 + sliderImages.length) % sliderImages.length
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/85 p-2 text-[#0F1B2B] hover:bg-white shadow cursor-pointer"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSlide((prev) => (prev + 1) % sliderImages.length)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/85 p-2 text-[#0F1B2B] hover:bg-white shadow cursor-pointer"
                  aria-label="Next slide"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                {/* Dots */}
                <div className="absolute bottom-3 right-5 flex gap-2">
                  {sliderImages.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSlide(i)}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        i === slide ? "w-7 bg-[#F5C71A]" : "w-2.5 bg-white/60"
                      }`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE ONE-BY-ONE SERVICES SLIDER (10s + TYPEWRITER) */}
        <ServicesSlider />

        {/* AIMS & GOALS / RESOLUTIONS FOR 2027 */}
        <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="rounded-3xl bg-[#FCE8D5]/70 border border-[#B44C0A]/25 p-8 sm:p-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#B44C0A]">
                  <Target className="h-4 w-4" />
                  {lang === "en" ? "Resolutions for 2027" : "2027 లక్ష్యాలు"}
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0F1B2B] mt-1">
                  {lang === "en" ? "Our Aims & Goals" : "మా ఆశయాలు & లక్ష్యాలు"}
                </h2>
              </div>
              <Link
                href="/donate"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#B44C0A] hover:underline"
              >
                {lang === "en"
                  ? "Help Us Achieve These Goals →"
                  : "ఈ లక్ష్యాల సాధనలో సహకరించండి →"}
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {goals2027.map((g) => {
                const Icon = g.icon;
                const item = g[lang];
                return (
                  <div
                    key={g.en.title}
                    className="rounded-2xl bg-white p-6 shadow-sm border border-[#B44C0A]/15 space-y-3"
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FCE8D5] text-[#B44C0A]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#0F1B2B]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#334155] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* DONATE + QR CODE SECTION */}
        <section
          id="donate"
          className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-16"
        >
          <div className="rounded-3xl bg-[#0F1B2B] text-white p-8 sm:p-12 shadow-xl grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-block rounded-full bg-[#B44C0A] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                {lang === "en"
                  ? "80G Tax Exempt • How You Can Help"
                  : "80G పన్ను మినహాయింపు • సహాయం చేయండి"}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-tight">
                {lang === "en"
                  ? "Sponsor a Resident — Monthly, Quarterly, or Yearly"
                  : "ఒక నివాసికి సహకరించండి — నెలవారీ, త్రైమాసిక లేదా వార్షికంగా"}
              </h2>
              <p className="text-slate-200 text-base leading-relaxed">
                {lang === "en"
                  ? "Your generosity directly covers nutritious meals, daily hygiene essentials, regular medical check-ups, and a warm place to sleep."
                  : "మీ దాతృత్వం పోషకాహారం, రోజువారీ పరిశుభ్రత అవసరాలు, వైద్య పరీక్షలు మరియు వసతి కోసం నేరుగా ఉపయోగపడుతుంది."}
              </p>
              <Link
                href="/donate"
                className="inline-flex items-center gap-2 rounded-xl bg-[#B44C0A] px-6 py-3.5 text-base font-bold text-white hover:bg-[#933D07] transition-colors mt-2"
              >
                {lang === "en"
                  ? "See Ration & Care Options"
                  : "రేషన్ & సంరక్షణ వివరాలు చూడండి"}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-6 rounded-2xl bg-white text-[#334155] p-6 sm:p-7 grid sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-7 space-y-2 text-sm">
                <h3 className="font-serif text-xl font-bold text-[#0F1B2B] border-b border-gray-100 pb-2">
                  {lang === "en"
                    ? "Direct Bank & UPI Details"
                    : "నేరుగా బ్యాంక్ & UPI వివరాలు"}
                </h3>
                <p>
                  <strong>Account Name:</strong> Sreerama Raksha Trust
                </p>
                <p>
                  <strong>Current A/C No.:</strong> 120034696910
                </p>
                <p>
                  <strong>IFSC:</strong> CNRB0013096
                </p>
                <p>
                  <strong>MICR:</strong> 500015160
                </p>
                <p>
                  <strong>SWIFT:</strong> CNRBINBBBFD
                </p>
                <div className="mt-2 rounded-xl bg-[#FFF7ED] border border-[#B44C0A]/30 p-2.5 text-center">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider">
                    UPI ID (PhonePe / GPay / BHIM)
                  </span>
                  <span className="text-sm font-extrabold text-[#0F1B2B] select-all">
                    sreeramaraksha@cnrb
                  </span>
                </div>
              </div>

              {/* QR Code Slot */}
              <div className="sm:col-span-5 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#B44C0A]/40 bg-[#FFF7ED] p-4 text-center aspect-square">
                <ImageIcon className="h-8 w-8 text-[#B44C0A]/60 mb-2" />
                <span className="text-xs font-bold text-[#0F1B2B]">
                  {lang === "en" ? "UPI QR Code" : "UPI QR కోడ్"}
                </span>
                <span className="text-[10px] text-[#334155] mt-1">
                  Save as public/images/upi-qr.png
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ONGOING IMPACT (MOVED TO BOTTOM) */}
        <section className="bg-white/90 py-14 border-t border-[#B44C0A]/15">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-[#B44C0A]">
                {lang === "en" ? "Our Ongoing Impact" : "మా నిరంతర సేవ"}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0F1B2B] mt-1">
                {lang === "en"
                  ? "Caring Every Single Day"
                  : "ప్రతి రోజు ప్రేమతో సంరక్షణ"}
              </h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="rounded-2xl bg-[#FFF7ED] border border-[#B44C0A]/15 p-6 text-center">
                <span className="block text-3xl sm:text-4xl font-extrabold text-[#0F1B2B]">
                  2018
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#334155]">
                  {lang === "en" ? "Serving Since" : "సేవల ప్రారంభం"}
                </span>
              </div>
              <div className="rounded-2xl bg-[#FFF7ED] border border-[#B44C0A]/15 p-6 text-center">
                <span className="block text-3xl sm:text-4xl font-extrabold text-brand-green">
                  20–30+
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#334155]">
                  {lang === "en"
                    ? "Residents Cared For"
                    : "సంరక్షించబడుతున్నవారు"}
                </span>
              </div>
              <div className="rounded-2xl bg-[#FFF7ED] border border-[#B44C0A]/15 p-6 text-center">
                <span className="block text-3xl sm:text-4xl font-extrabold text-[#B44C0A]">
                  24/7
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#334155]">
                  {lang === "en"
                    ? "Supervision & Care"
                    : "పర్యవేక్షణ & సంరక్షణ"}
                </span>
              </div>
              <div className="rounded-2xl bg-[#FFF7ED] border border-[#B44C0A]/15 p-6 text-center">
                <span className="block text-3xl sm:text-4xl font-extrabold text-brand-sky">
                  3x
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#334155]">
                  {lang === "en"
                    ? "Nutritious Meals Daily"
                    : "రోజుకు పోషకాహారం"}
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer
        id="contact"
        className="relative z-10 bg-[#0F1B2B] text-slate-200 py-14"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-10">
          {/* Column 1: Brand + Social Links */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-serif text-2xl font-bold text-white">
              {lang === "en"
                ? "Sreerama Raksha Trust"
                : "శ్రీరామ రక్ష ట్రస్ట్"}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {lang === "en"
                ? "A place to learn, grow, and connect. Residential Institute for Intellectually Disabled & Old Age Home."
                : "మానసిక వికలాంగుల నివాస సంస్థ & వృద్ధాశ్రమం."}
            </p>
            <p className="text-xs text-slate-400">
              Regd. by Govt. of Telangana State • No. BK IV/9/2025 • 80G Tax
              Exempt
            </p>

            {/* Social Media Icons */}
            <div className="pt-2">
              <p className="text-xs font-bold uppercase tracking-wider text-white mb-3">
                {lang === "en" ? "Follow Us" : "మమ్మల్ని అనుసరించండి"}
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#1877F2] transition-colors"
                >
                  <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
                  </svg>
                </a>

                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#E4405F] transition-colors"
                >
                  <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                  </svg>
                </a>

                <a
                  href="https://www.youtube.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#FF0000] transition-colors"
                >
                  <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>

                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#0A66C2] transition-colors"
                >
                  <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Visit Our Home */}
          <div className="md:col-span-4 space-y-3 text-sm">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs">
              {lang === "en" ? "Visit Our Home" : "మా ఆశ్రమాన్ని సందర్శించండి"}
            </h4>
            <p className="flex items-start gap-2 leading-relaxed">
              <MapPin className="h-4 w-4 text-[#B44C0A] shrink-0 mt-0.5" />
              <span>
                No. 11-2/86, Plot No. 55, TPS Colony Main Road, RTC Colony, Near
                Godumakunta Common, 60 Ft. Road Beside Hanuman Temple, Rampally,
                Hyderabad – 501301
              </span>
            </p>
          </div>

          {/* Column 3: Contact Us */}
          <div className="md:col-span-4 space-y-3 text-sm">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs">
              {lang === "en"
                ? "Contact Us — M. Krishna (Founder)"
                : "సంప్రదించండి: ఎం. కృష్ణ (వ్యవస్థాపకులు)"}
            </h4>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-[#B44C0A] shrink-0" />
              <span>7075593527 / 9989993527</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-[#B44C0A] shrink-0" />
              <a
                href="mailto:sreeramaraksha2025@gmail.com"
                className="hover:text-white underline"
              >
                sreeramaraksha2025@gmail.com
              </a>
            </p>
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-white/10 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Sreerama Raksha Trust. All rights
          reserved.
        </div>
      </footer>
    </div>
  );
}