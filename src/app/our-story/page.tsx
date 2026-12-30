"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Heart,
  ArrowRight,
  BedDouble,
  Bus,
  Utensils,
  Stethoscope,
  Building2,
  Calendar,
  User,
  Briefcase,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import FloatingPetals from "@/components/FloatingPetals";
import MugguCommunity from "@/components/MugguCommunity";
import { useLanguage } from "@/context/LanguageContext";

const roadmapData = [
  {
    year: "1995 & Earlier",
    en: {
      title: "A Life Built in Hyderabad—and a Silent Teacher at Home",
      desc: "Mamidi Krishna arrived in Hyderabad and built a multifaceted life: beginning with R.M.P. practice, scaling Anu Art Printers in Ameerpet to 20–30 people, and stepping into cinema as director and producer of Itlunna Mee Vennela as well as a Film Chamber Producer Council member. At home, his elder son Jai Sai studied through hostel life, 10th, Intermediate, and B.Tech, while his second son, Edukondalu (born 1995), lived with developmental challenges that left him non-verbal and unable to express pain except in silence.",
    },
    te: {
      title: "హైదరాబాద్‌లో బహుముఖ ప్రయాణం — ఇంట్లో ఒక మౌన స్ఫూర్తి",
      desc: "మామిడి కృష్ణ గారు హైదరాబాద్‌లో R.M.P. ప్రాక్టీస్‌తో మొదలై, అమీర్‌పేటలో 20–30 మంది సిబ్బందితో అను ఆర్ట్ ప్రింటర్స్‌ను నడిపారు; 'ఇట్లున్నా మీ వెన్నెల' చిత్ర దర్శక-నిర్మాతగా, ఫిల్మ్ ఛాంబర్ ప్రొడ్యూసర్ కౌన్సిల్ సభ్యుడిగా నిలిచారు. పెద్ద కుమారుడు జై సాయి హాస్టల్, 10వ తరగతి, ఇంటర్, B.Tech చదువుకోగా, 1995లో జన్మించిన రెండో కుమారుడు ఎడుకొండలు మాటలు రాక, నొప్పిని కూడా మౌనంగానే భరించే స్థితిలో ఉన్నారు.",
    },
  },
  {
    year: "Through 2008",
    en: {
      title: "Every State, Every Doctor, and the Breaking Point",
      desc: "Before social media shaped public awareness, the family searched across Indian states, consulted major doctors, and tried Lepakshi alongside other schools and hostels (kept unnamed for privacy). Too often, institutions offered only basic containment while staffing, medication, and dignity fell short. After a painful 2008 incident involving Edukondalu, the conviction hardened: these children are equals who deserve music, outings, warmth, and respect.",
    },
    te: {
      title: "అనేక రాష్ట్రాలు, వైద్యులు — 2008 మలుపు",
      desc: "దేశంలోని వివిధ రాష్ట్రాలు తిరిగి, ప్రముఖ వైద్యులను సంప్రదించి, లేపాక్షితో పాటు ఇతర పాఠశాలలు/హాస్టళ్లను పరిశీలించారు. అయినా సంరక్షణ, మందులు, గౌరవంలో లోపాలు కనిపించాయి. 2008లో ఎడుకొండలుకు ఎదురైన చేదు ఘటన తర్వాత ఒక స్పష్టమైన నిశ్చయం ఏర్పడింది: వీరు ఎవరికీ తక్కువ కాదు; సంగీతం, విహారాలు, ఆప్యాయత మరియు గౌరవం వీరి హక్కు.",
    },
  },
  {
    year: "2018 – Early 2026",
    en: {
      title: "Started With Two—And Quietly Gave Back to Others",
      desc: "In 2018, Sreerama Raksha began quietly with just two residents in Rampally—entirely self-funded, with zero public appeals. As the home grew from 10–15 people in Rampally, the family still visited other institutes on birthdays and special days with rice bags, meals, and fruit.",
    },
    te: {
      title: "ఇద్దరితో ఆరంభం — ఇతరులకూ అండగా",
      desc: "2018లో రాంపల్లిలో కేవలం ఇద్దరు నివాసులతో, ఎటువంటి ప్రచారం లేదా విరాళాల అభ్యర్థన లేకుండా శ్రీరామ రక్ష మొదలైంది. 10–15 మందికి చేరిన దశలోనూ పుట్టినరోజులు మరియు ప్రత్యేక సందర్భాల్లో ఇతర సంస్థలకు బియ్యం బస్తాలు, భోజనం, పండ్లు అందించేవారు.",
    },
  },
  {
    year: "April 2026",
    en: {
      title: "Shifted to Annajiguda (20–25 Residents)",
      desc: "In April 2026, the home moved from its smaller Rampally setup into a two-story building in Annajiguda to accommodate 20–25 residents with better room for specialized beds and nursing.",
    },
    te: {
      title: "అన్నోజిగూడకు మార్పు (20–25 మంది)",
      desc: "ఏప్రిల్ 2026లో రాంపల్లిలోని చిన్న వసతి నుండి అన్నోజిగూడలోని రెండు అంతస్తుల భవనానికి మారి, 20–25 మంది నివాసులకు తగిన స్థలం మరియు సంరక్షణ ఏర్పాట్లు చేశారు.",
    },
  },
  {
    year: "2027",
    en: {
      title: "First Year Opening Doors to Donors & CSR",
      desc: "For the first time in 2027, Sreerama Raksha is sharing its story publicly to invite donors and CSR partners—scaling lift/tilt beds (beyond the 4–5 already ordered), a transport vehicle for non-ambulatory residents, and year-round nutrition.",
    },
    te: {
      title: "2027లో దాతలు & CSR వైపు తొలి అడుగు",
      desc: "2027లో తొలిసారిగా దాతలు మరియు CSR భాగస్వాముల సహాయం కోరుతున్నారు—ఇప్పటికే ఆర్డర్ చేసిన 4–5 బెడ్లకు అదనంగా లిఫ్ట్/టిల్ట్ బెడ్లు, రవాణా వాహనం మరియు నిరంతర పోషకాహారం కోసం.",
    },
  },
];

const csrPillars = [
  {
    icon: BedDouble,
    en: {
      title: "Tilt & Lift Medical Beds",
      desc: "Expanding past the 4–5 lift/tilt beds already ordered so bedridden and incontinence-care residents stay safe and comfortable.",
    },
    te: {
      title: "టిల్ట్ & లిఫ్ట్ వైద్య మంచాలు",
      desc: "ఇప్పటికే ఆర్డర్ చేసిన 4–5 బెడ్లకు అదనంగా మరిన్ని బెడ్లు సమకూర్చి, మంచానికే పరిమితమైన వారికి సౌకర్యం కల్పించడం.",
    },
  },
  {
    icon: Bus,
    en: {
      title: "Accessible Transport Vehicle",
      desc: "Most residents cannot walk or ride two-wheelers; a dedicated vehicle is the top 2027 CSR priority for hospitals and care visits.",
    },
    te: {
      title: "ప్రత్యేక రవాణా వాహనం",
      desc: "చాలా మంది నడవలేరు లేదా ద్విచక్ర వాహనంపై కూర్చోలేరు. ఆసుపత్రులు మరియు అవసరాల కోసం వాహనం 2027 ప్రధాన లక్ష్యం.",
    },
  },
  {
    icon: Utensils,
    en: {
      title: "Sustained Daily Nutrition",
      desc: "Consistent meals, hydration, and dietary support scaled for 20–25+ residents under one roof.",
    },
    te: {
      title: "నిరంతర రోజువారీ పోషకాహారం",
      desc: "ఒకే గొడుగు కింద ఉన్న 20–25+ మంది నివాసులకు క్రమం తప్పని భోజనం మరియు పోషక మద్దతు.",
    },
  },
];

const storyCopy = {
  en: {
    kicker: "Sreerama Raksha Trust • The Complete Story",
    heading: "A Film Director's Detour Into Unhurried Patience",
    lead: "Before Sreerama Raksha was ever a public name, it was one family's refusal to let a child's silence be met with indifference.",
    para1:
      "Mamidi Krishna came to Hyderabad and built a life across worlds that rarely intersect: practicing as an R.M.P. doctor, growing Anu Art Printers in Ameerpet into a studio of 20–30 people, and entering cinema as director and producer of Itlunna Mee Vennela—alongside advising films and serving as a Producer Council member in the Film Chamber. At home, his elder son Jai Sai navigated hostel life through 10th, Intermediate, and B.Tech, while his second son, Edukondalu (born 1995), had development pause around age three—unable to speak, and often crying silently when in pain.",
    para2:
      "Searching for care meant trying Lepakshi and several other schools and hostels (left unnamed here), traveling across states, and meeting countless doctors. When 2008 brought a heartbreaking setback, the lesson became unmistakable: residential care cannot stop at four walls. In 2018, the family opened Sreerama Raksha with just two residents—never advertising, funding it quietly themselves, and even carrying rice bags, meals, and fruit to other institutes on Edukondalu's birthdays.",
    photo1Label: "Mamidi Krishna — Founder & Father",
    photo1Sub: "R.M.P. background, Anu Art Printers (Ameerpet), Itlunna Mee Vennela",
    photo2Label: "Edukondalu — Born 1995",
    photo2Sub: "The quiet heart behind Sreerama Raksha's mission",
    careTag: "Daily Nursing Reality",
    careHeading: "Why Patience Is Our First Discipline",
    careBullets: [
      "Wheelchair-ridden and bedridden support with scheduled diaper changes and skin-integrity hygiene.",
      "Monthly blood pressure checks, strict medication routines, and immediate watch for fever, flu, or seasonal shifts.",
      "Contagious-illness precautions and individualized care for residents living with diabetes and co-occurring disabilities.",
    ],
    roadmapTag: "From Two Residents to 2027",
    roadmapHeading: "Our Journey Roadmap",
    csrTag: "Corporate & CSR Outreach (2027)",
    csrHeading: "How CSR Partners Can Help Us Scale",
    csrSub:
      "After self-funding from two beginnings and 10–15 residents in Rampally to 20–25 residents in our two-story Annajiguda home (shifted April 2026), 2027 marks our first structured appeal for institutional and CSR grants.",
    donateCta: "Sponsor & CSR Details",
    collabCta: "Partner With Us",
    ctaHeading: "Partner With Sreerama Raksha in 2027",
    ctaDesc:
      "Share CSR proposals, schedule a facility visit in Annajiguda, or sponsor tilt/lift beds, vehicle access, and daily nutrition.",
    ctaBtn: "Go to Donation & Support Page",
  },
  te: {
    kicker: "శ్రీరామ రక్ష ట్రస్ట్ • పూర్తి కథ",
    heading: "సినిమా ప్రయాణం నుండి అపారమైన ఓపిక వైపు",
    lead: "శ్రీరామ రక్ష ప్రజలకు తెలిసే ముందే, ఒక బిడ్డ మౌనాన్ని నిర్లక్ష్యం చేయకూడదనే కుటుంబ సంకల్పంతో మొదలైంది.",
    para1:
      "మామిడి కృష్ణ గారు హైదరాబాద్‌లో R.M.P. ప్రాక్టీస్, అమీర్‌పేటలో 20–30 మందితో అను ఆర్ట్ ప్రింటర్స్, 'ఇట్లున్నా మీ వెన్నెల' చిత్ర దర్శక-నిర్మాతగా మరియు ఫిల్మ్ ఛాంబర్ ప్రొడ్యూసర్ కౌన్సిల్ సభ్యుడిగా రాణించారు. పెద్ద కుమారుడు జై సాయి హాస్టల్, 10వ, ఇంటర్, B.Tech చదువుకోగా, 1995లో జన్మించిన ఎడుకొండలు ఎదుగుదల మూడేళ్ల దశలోనే ఆగిపోయింది—మాటలు లేక నొప్పిని మౌనంగానే భరించేవారు.",
    para2:
      "లేపాక్షితో పాటు ఇతర పాఠశాలలు/హాస్టళ్లు, వివిధ రాష్ట్రాలు, వైద్యుల చుట్టూ తిరిగిన అనుభవం తర్వాత 2008లో ఎదురైన చేదు ఘటనతో 2018లో ఇద్దరు నివాసులతో శ్రీరామ రక్షను ప్రారంభించారు. ఎటువంటి ప్రచారం లేకుండా స్వయంగా నడుపుతూ, ఎడుకొండలు పుట్టినరోజులకు ఇతర సంస్థలకు బియ్యం, భోజనం, పండ్లు అందించేవారు.",
    photo1Label: "మామిడి కృష్ణ — వ్యవస్థాపకులు & తండ్రి",
    photo1Sub: "R.M.P., అను ఆర్ట్ ప్రింటర్స్ (అమీర్‌పేట), ఇట్లున్నా మీ వెన్నెల",
    photo2Label: "ఎడుకొండలు — 1995లో జననం",
    photo2Sub: "శ్రీరామ రక్ష సేవకు మౌన స్ఫూర్తి",
    careTag: "రోజువారీ సంరక్షణ వాస్తవం",
    careHeading: "ఓపిక ఎందుకు మా మొదటి నియమం",
    careBullets: [
      "వీల్‌చైర్ మరియు మంచం మీద ఉండేవారికి సమయానికి డైపర్ మార్పులు మరియు చర్మ పరిశుభ్రత.",
      "నెలవారీ BP పరీక్షలు, కచ్చితమైన మందుల దినచర్య, జ్వరం/ఫ్లూ వంటి సీజనల్ మార్పులపై నిరంతర గమనిక.",
      "అంటువ్యాధుల నివారణ మరియు మధుమేహం, ఇతర వైకల్యాలు ఉన్న ప్రతి ఒక్కరికీ ప్రత్యేక శ్రద్ధ.",
    ],
    roadmapTag: "ఇద్దరి నుండి 2027 వరకు",
    roadmapHeading: "మా ప్రయాణ రోడ్‌మ్యాప్",
    csrTag: "CSR & సంస్థాగత సహకారం (2027)",
    csrHeading: "2027లో CSR భాగస్వాములు ఎలా సహకరించగలరు",
    csrSub:
      "ఇద్దరితో మొదలై రాంపల్లిలో 10–15 మంది, ఏప్రిల్ 2026లో అన్నోజిగూడలోని రెండు అంతస్తుల భవనానికి మారి 20–25 మందికి చేరిన తర్వాత, 2027లో తొలిసారిగా CSR మరియు దాతల సహాయం కోరుతున్నాము.",
    donateCta: "స్పాన్సర్ & CSR వివరాలు",
    collabCta: "మాతో సహకరించండి",
    ctaHeading: "2027లో శ్రీరామ రక్షతో భాగస్వాములు కండి",
    ctaDesc:
      "CSR ప్రతిపాదనలు పంచుకోండి, అన్నోజిగూడ ఆశ్రమాన్ని సందర్శించండి లేదా బెడ్లు, వాహనం మరియు భోజనానికి సహకరించండి.",
    ctaBtn: "విరాళం & మద్దతు పేజీకి వెళ్లండి",
  },
};

export default function OurStoryPage() {
  const { lang } = useLanguage();
  const t = storyCopy[lang];
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const renderPhotoSlot = (
    id: string,
    src: string,
    hint: string,
    label: string,
    sub: string
  ) => (
    <figure className="rounded-2xl bg-[#FFF7ED] border border-[#B44C0A]/20 overflow-hidden shadow-sm">
      <div className="relative aspect-[4/3] bg-[#FCE8D5]/70 flex items-center justify-center overflow-hidden">
        {!imgErrors[id] ? (
          <Image
            src={src}
            alt={label}
            fill
            className="object-cover"
            onError={() => setImgErrors((prev) => ({ ...prev, [id]: true }))}
          />
        ) : (
          <div className="text-center p-5 space-y-2">
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#B44C0A] shadow-sm">
              <User className="h-7 w-7" />
            </div>
            <p className="text-xs font-bold text-[#0F1B2B]">
              {lang === "en" ? "Photo Slot" : "ఫోటో స్థానం"}
            </p>
            <p className="text-[11px] font-mono text-[#334155] bg-white/90 px-2.5 py-1 rounded border border-[#B44C0A]/20">
              {hint}
            </p>
          </div>
        )}
      </div>
      <figcaption className="p-4 space-y-0.5">
        <div className="font-serif text-base font-bold text-[#0F1B2B]">
          {label}
        </div>
        <div className="text-xs text-[#334155]">{sub}</div>
      </figcaption>
    </figure>
  );

  return (
    <div className="relative min-h-screen flex flex-col bg-[#FFF7ED] text-[#334155]">
      <FloatingPetals />
      <Navbar />

      <main className="relative z-10 flex-1 pt-24">
        {/* CONTINUOUS EDITORIAL STORY WITH TWO INLINE PHOTO SLOTS */}
        <article className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#B44C0A]/15">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FCE8D5] border border-[#B44C0A]/25 px-4 py-1.5 text-xs sm:text-sm font-bold text-[#B44C0A]">
                <Building2 className="h-4 w-4" />
                {t.kicker}
              </span>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0F1B2B] leading-[1.12]">
                {t.heading}
              </h1>

              <p className="font-serif text-xl sm:text-2xl text-[#B44C0A] leading-snug">
                {t.lead}
              </p>
            </div>

            <div className="rounded-3xl bg-white/95 border border-[#B44C0A]/15 p-7 sm:p-10 shadow-sm space-y-6 text-base sm:text-lg leading-relaxed text-[#334155]">
              <p>{t.para1}</p>

              {/* Two inline portrait slots inside the single narrative */}
              <div className="grid sm:grid-cols-2 gap-6 py-2">
                {renderPhotoSlot(
                  "father",
                  "/images/story/father.jpg",
                  "public/images/story/father.jpg",
                  t.photo1Label,
                  t.photo1Sub
                )}
                {renderPhotoSlot(
                  "brother",
                  "/images/story/brother.jpg",
                  "public/images/story/brother.jpg",
                  t.photo2Label,
                  t.photo2Sub
                )}
              </div>

              <p>{t.para2}</p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/donate"
                className="inline-flex items-center gap-2 rounded-xl bg-[#B44C0A] px-7 py-3.5 text-sm sm:text-base font-bold text-white shadow-sm hover:bg-[#933D07] transition-colors"
              >
                <Heart className="h-4 w-4 fill-white" />
                {t.donateCta}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/collaborate"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-[#0F1B2B] bg-white px-7 py-3.5 text-sm sm:text-base font-bold text-[#0F1B2B] hover:bg-[#FCE8D5] transition-colors"
              >
                <Briefcase className="h-4 w-4" />
                {t.collabCta}
              </Link>
            </div>
          </div>
        </article>

        {/* DAILY NURSING & PATIENCE REALITY */}
        <section className="bg-white/90 py-14 px-4 sm:px-6 lg:px-8 border-b border-[#B44C0A]/15">
          <div className="max-w-5xl mx-auto rounded-3xl bg-[#FFF7ED] border border-[#B44C0A]/20 p-8 sm:p-10 space-y-6">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FCE8D5] text-[#B44C0A]">
                <Stethoscope className="h-5 w-5" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#B44C0A]">
                  {t.careTag}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F1B2B]">
                  {t.careHeading}
                </h2>
              </div>
            </div>

            <ul className="grid md:grid-cols-3 gap-5 text-sm sm:text-base text-[#334155]">
              {t.careBullets.map((bullet) => (
                <li
                  key={bullet}
                  className="rounded-2xl bg-white border border-[#B44C0A]/15 p-5 leading-relaxed"
                >
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ROADMAP: STARTED WITH TWO TO 2027 */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#B44C0A]">
              <Sparkles className="h-3.5 w-3.5" />
              {t.roadmapTag}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0F1B2B]">
              {t.roadmapHeading}
            </h2>
          </div>

          <div className="relative border-l-2 border-[#B44C0A]/30 ml-4 sm:ml-6 space-y-10 pl-8 sm:pl-10">
            {roadmapData.map((step) => {
              const s = step[lang];
              return (
                <div key={step.year} className="relative">
                  <span className="absolute -left-[41px] sm:-left-[49px] top-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#B44C0A] ring-4 ring-[#FCE8D5]" />
                  <div className="rounded-2xl bg-white border border-[#B44C0A]/15 p-6 shadow-sm space-y-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B44C0A]">
                      <Calendar className="h-3.5 w-3.5" />
                      {step.year}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0F1B2B]">
                      {s.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* MAROON INTERACTIVE MUGGU SECTION */}
        <MugguCommunity />

        {/* 2027 CSR & DONOR PRIORITIES */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B44C0A]">
              {t.csrTag}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0F1B2B]">
              {t.csrHeading}
            </h2>
            <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
              {t.csrSub}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {csrPillars.map((item) => {
              const Icon = item.icon;
              const copy = item[lang];
              return (
                <div
                  key={item.en.title}
                  className="rounded-2xl bg-white border border-[#B44C0A]/15 p-7 shadow-sm space-y-3"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FCE8D5] text-[#B44C0A]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#0F1B2B]">
                    {copy.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#334155]">
                    {copy.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* CLOSING CTA */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="rounded-3xl bg-[#0F1B2B] text-white p-8 sm:p-12 text-center space-y-5 shadow-xl">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">
              {t.ctaHeading}
            </h2>
            <p className="text-slate-200 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              {t.ctaDesc}
            </p>
            <div className="pt-2">
              <Link
                href="/donate"
                className="inline-flex items-center gap-2 rounded-xl bg-[#B44C0A] px-8 py-4 text-base font-extrabold text-white hover:bg-[#933D07] transition-colors"
              >
                <Heart className="h-5 w-5 fill-white" />
                {t.ctaBtn}
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}