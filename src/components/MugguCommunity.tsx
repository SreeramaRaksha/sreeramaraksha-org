"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, User } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface NodeStory {
  id: string;
  angleDeg: number;
  image?: string;
  imageHint?: string;
  en: {
    label: string;
    role: string;
    narrative: string;
    quote: string;
  };
  te: {
    label: string;
    role: string;
    narrative: string;
    quote: string;
  };
}

const MUGGU_NODES: NodeStory[] = [
  {
    id: "residents",
    angleDeg: -90,
    en: {
      label: "Residents",
      role: "Heart of the Home",
      narrative:
        "Children, adults with intellectual disabilities, and elders who bring warmth, resilience, and everyday joy to Rampally.",
      quote: "Every smile in the courtyard reminds us why this home exists.",
    },
    te: {
      label: "నివాసులు",
      role: "ఆశ్రమానికి ప్రాణం",
      narrative:
        "రాంపల్లి ఆశ్రమంలో ఆప్యాయత, ధైర్యం మరియు రోజువారీ ఆనందాన్ని నింపే పిల్లలు, పెద్దలు మరియు వృద్ధులు.",
      quote: "ప్రతి చిరునవ్వు ఈ ఇంటి ఉనికిని గుర్తు చేస్తుంది.",
    },
  },
  {
    id: "caretakers",
    angleDeg: -45,
    en: {
      label: "Caretakers",
      role: "24/7 Presence",
      narrative:
        "Dedicated staff who assist with morning routines, hygiene, medicines, and calm night watches so no one is left alone.",
      quote: "Patience at midnight is the quietest form of service.",
    },
    te: {
      label: "సంరక్షకులు",
      role: "24/7 తోడు",
      narrative:
        "ఉదయం దినచర్య, పరిశుభ్రత, మందులు మరియు రాత్రిపూట అండగా నిలిచే అంకితభావంగల సిబ్బంది.",
      quote: "అర్ధరాత్రి చూపే ఓపికే నిజమైన సేవ.",
    },
  },
  {
    id: "cooks",
    angleDeg: 0,
    image: "/images/story/cook.jpg",
    imageHint: "public/images/story/cook.jpg",
    en: {
      label: "Cooks",
      role: "Kitchen & Nourishment",
      narrative:
        "Hot home food cooked in our own kitchen—preparing breakfast, lunch, snacks, and dinner tailored to health and comfort.",
      quote: "A warm plate served on time is love you can taste.",
    },
    te: {
      label: "వంటవారు",
      role: "వంటగది & పోషణ",
      narrative:
        "ఆరోగ్యానికి అనుగుణంగా అల్పాహారం, మధ్యాహ్న భోజనం, స్నాక్స్ మరియు రాత్రి భోజనం సిద్ధం చేసే వంటశాల బృందం.",
      quote: "సమయానికి అందే వేడి భోజనం ప్రేమకు రూపం.",
    },
  },
  {
    id: "therapists",
    angleDeg: 45,
    en: {
      label: "Therapists",
      role: "Growth & Mobility",
      narrative:
        "Physiotherapists, educators, and specialists guiding daily exercises, sensory activities, and small independence milestones.",
      quote: "Small steps practiced daily build lasting confidence.",
    },
    te: {
      label: "థెరపిస్టులు",
      role: "ఎదుగుదల & చలనం",
      narrative:
        "రోజువారీ వ్యాయామాలు, నైపుణ్య శిక్షణ మరియు ఆత్మవిశ్వాసాన్ని పెంచే నిపుణులు.",
      quote: "రోజువారీ చిన్న అడుగులే పెద్ద నమ్మకాన్ని ఇస్తాయి.",
    },
  },
  {
    id: "families",
    angleDeg: 90,
    en: {
      label: "Families",
      role: "Trust & Bond",
      narrative:
        "Parents and relatives who place their faith in Sreerama Raksha, staying connected through visits, calls, and shared care.",
      quote: "Trust turns an institution into a true family.",
    },
    te: {
      label: "కుటుంబాలు",
      role: "నమ్మకం & అనుబంధం",
      narrative:
        "సందర్శనలు, సంభాషణలు మరియు ఉమ్మడి సంరక్షణతో శ్రీరామ రక్షపై నమ్మకం ఉంచే కుటుంబ సభ్యులు.",
      quote: "నమ్మకమే ఆశ్రమాన్ని నిజమైన కుటుంబంగా మారుస్తుంది.",
    },
  },
  {
    id: "donors",
    angleDeg: 135,
    en: {
      label: "Donors",
      role: "Sustaining Hands",
      narrative:
        "Monthly sponsors, meal contributors, and 80G supporters who keep rations stocked, medical care steady, and 2027 goals moving.",
      quote: "Generosity bridges intention and everyday survival.",
    },
    te: {
      label: "దాతలు",
      role: "ఆసరాగా నిలిచేవారు",
      narrative:
        "నెలవారీ స్పాన్సర్లు, భోజన దాతలు మరియు 80G మద్దతుదారులు రేషన్ మరియు వైద్య సేవలకు అండగా నిలుస్తున్నారు.",
      quote: "దాతృత్వం ఆశయాన్ని ఆచరణగా మారుస్తుంది.",
    },
  },
  {
    id: "volunteers",
    angleDeg: 180,
    image: "/images/story/volunteers.jpg",
    imageHint: "public/images/story/volunteers.jpg",
    en: {
      label: "Volunteers",
      role: "Community Bridge",
      narrative:
        "Weekend visitors, bhajan singers, and local helpers (2–3 core volunteers and friends) who bring fresh energy from outside.",
      quote: "Showing up is often the greatest gift you can bring.",
    },
    te: {
      label: "స్వచ్ఛంద సేవకులు",
      role: "సమాజ వారధి",
      narrative:
        "వారాంతపు సందర్శకులు, భజన బృందాలు మరియు స్థానిక సహాయకులు కొత్త ఉత్సాహాన్ని తీసుకువస్తారు.",
      quote: "సమయం కేటాయించడమే గొప్ప కానుక.",
    },
  },
  {
    id: "neighbours",
    angleDeg: 225,
    en: {
      label: "Neighbours",
      role: "Rampally Circle",
      narrative:
        "Local shopkeepers, temple well-wishers, and street neighbours who make our residents feel accepted in the wider community.",
      quote: "A welcoming street surrounds every caring home.",
    },
    te: {
      label: "ఇరుగుపొరుగు వారు",
      role: "రాంపల్లి సమాజం",
      narrative:
        "నివాసులను సమాజంలో భాగంగా చూసే స్థానిక దుకాణదారులు, ఆలయ శ్రేయోభిలాషులు మరియు ఇరుగుపొరుగు వారు.",
      quote: "ఆదరించే వీధి ప్రతి ఆశ్రమానికి బలం.",
    },
  },
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function buildBraidPaths(
  cx: number,
  cy: number,
  ringR: number,
  startDeg: number,
  endDeg: number
) {
  const steps = 16;
  const strands: string[] = ["", "", ""];
  const phases = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];

  for (let s = 0; s < 3; s++) {
    const pts: string[] = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const deg = startDeg + (endDeg - startDeg) * t;
      const wave = Math.sin(t * Math.PI * 2 + phases[s]) * 18;
      const p = polarToCartesian(cx, cy, ringR + wave, deg);
      pts.push(`${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
    }
    strands[s] = pts.join(" ");
  }
  return strands;
}

export default function MugguCommunity() {
  const { lang } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>("residents");
  const [visitedIds, setVisitedIds] = useState<string[]>([]);
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});

  const cx = 260;
  const cy = 260;
  const ringR = 176;
  const dotR = 132;

  const isCompleted = visitedIds.length === MUGGU_NODES.length;
  const selectedNode =
    MUGGU_NODES.find((n) => n.id === selectedId) ?? MUGGU_NODES[0];

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setVisitedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <section className="bg-[#5A1424] text-white py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-y border-white/15">
      <style>{`
        @keyframes mugguDraw {
          from { stroke-dashoffset: 260; }
          to { stroke-dashoffset: 0; }
        }
        .muggu-strand-active {
          stroke-dasharray: 260;
          animation: mugguDraw 0.75s ease-out forwards;
        }
        @keyframes floralBloom {
          from { opacity: 0; transform: scale(0.72) rotate(-18deg); }
          to { opacity: 1; transform: scale(1) rotate(0deg); }
        }
        .muggu-floral-bloom {
          transform-origin: 260px 260px;
          animation: floralBloom 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes residentBlink {
          0%, 100% { box-shadow: 0 0 0 0 rgba(245, 168, 0, 0.85); }
          50% { box-shadow: 0 0 0 12px rgba(245, 168, 0, 0); }
        }
        .resident-prompt-blink {
          animation: residentBlink 1.6s ease-in-out infinite;
        }
      `}</style>

      <div className="max-w-[1320px] mx-auto grid lg:grid-cols-12 gap-12 items-center">
        {/* Left: Heading + Narrative Card */}
        <div className="lg:col-span-5 space-y-6">
          <h2 className="font-serif text-3xl sm:text-5xl font-bold leading-tight text-white">
            {lang === "en"
              ? "It takes many people to make a home"
              : "ఒక ఇంటిని తీర్చిదిద్దడానికి ఎందరో అవసరం"}
          </h2>

          <div className="rounded-2xl bg-white/10 border border-white/20 p-6 space-y-4">
            <div className="flex items-start gap-4">
              {selectedNode.image && !imgFailed[selectedNode.id] ? (
                <div className="relative h-16 w-16 rounded-xl overflow-hidden border border-white/30 shrink-0 bg-white/10">
                  <Image
                    src={selectedNode.image}
                    alt={selectedNode[lang].label}
                    fill
                    className="object-cover"
                    onError={() =>
                      setImgFailed((prev) => ({
                        ...prev,
                        [selectedNode.id]: true,
                      }))
                    }
                  />
                </div>
              ) : (
                <div className="h-14 w-14 rounded-xl bg-[#F5A800]/20 border border-[#F5A800]/50 flex items-center justify-center shrink-0">
                  <User className="h-6 w-6 text-[#F5A800]" />
                </div>
              )}

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#F5A800]">
                  {selectedNode[lang].role}
                </p>
                <h3 className="font-serif text-2xl font-bold text-white">
                  {selectedNode[lang].label}
                </h3>
              </div>
            </div>

            <p className="text-sm sm:text-base text-white/95 leading-relaxed">
              {selectedNode[lang].narrative}
            </p>
            <p className="text-xs sm:text-sm italic text-[#FCE8D5] border-l-2 border-[#F5A800] pl-3">
              &ldquo;{selectedNode[lang].quote}&rdquo;
            </p>
            {selectedNode.imageHint && imgFailed[selectedNode.id] && (
              <p className="text-[11px] font-mono text-[#FCE8D5]/75">
                {lang === "en" ? "Photo slot:" : "ఫోటో స్థానం:"}{" "}
                {selectedNode.imageHint}
              </p>
            )}
          </div>

          {isCompleted && (
            <div className="rounded-2xl bg-[#FCE8D5] text-[#5A1424] p-5 space-y-1.5 shadow-lg">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest">
                <CheckCircle2 className="h-4 w-4" />
                {lang === "en" ? "Muggu Complete" : "ముగ్గు పూర్తయింది"}
              </div>
              <p className="font-serif text-xl font-bold">
                {lang === "en"
                  ? "Joined together, it is a home."
                  : "అందరూ కలిసినప్పుడే అది నిజమైన ఇల్లు."}
              </p>
            </div>
          )}
        </div>

        {/* Right: Maroon Ring with Multi-Strand White Wave & Center Bloom Only on Completion */}
        <div className="lg:col-span-7 relative flex items-center justify-center">
          <div className="relative w-full max-w-[560px] aspect-square">
            <svg
              viewBox="0 0 520 520"
              className="w-full h-full overflow-visible"
              role="img"
              aria-label="Interactive multi-strand white muggu"
            >
              {/* Outer 3-strand braided wave segments: ONLY the clicked node's segment fills */}
              {MUGGU_NODES.map((node) => {
                const startDeg = node.angleDeg;
                const endDeg = node.angleDeg + 45;
                const strands = buildBraidPaths(cx, cy, ringR, startDeg, endDeg);
                const isSegmentFilled = visitedIds.includes(node.id);

                return (
                  <g key={`braid-${node.id}`}>
                    {strands.map((d, sIdx) => (
                      <path
                        key={`strand-${node.id}-${sIdx}`}
                        d={d}
                        fill="none"
                        stroke={
                          isSegmentFilled
                            ? "#FFFFFF"
                            : "rgba(255,255,255,0.22)"
                        }
                        strokeWidth={isSegmentFilled ? 3 : 1.75}
                        strokeLinecap="round"
                        className={isSegmentFilled ? "muggu-strand-active" : ""}
                      />
                    ))}
                  </g>
                );
              })}

              {/* 8 inner radial dots */}
              {MUGGU_NODES.map((node) => {
                const dot = polarToCartesian(cx, cy, dotR, node.angleDeg + 22.5);
                const active = visitedIds.includes(node.id);
                return (
                  <circle
                    key={`dot-${node.id}`}
                    cx={dot.x}
                    cy={dot.y}
                    r={active ? 4.5 : 3.5}
                    fill={active ? "#F5A800" : "#FFFFFF"}
                    opacity={active ? 1 : 0.85}
                  />
                );
              })}

              {/* Center floral muggu: strictly hidden until all 8 nodes are visited */}
              {isCompleted && (
                <g className="muggu-floral-bloom">
                  {MUGGU_NODES.map((node) => (
                    <g
                      key={`petal-${node.id}`}
                      transform={`translate(${cx} ${cy}) rotate(${node.angleDeg + 90})`}
                    >
                      <path
                        d="M 0 -16 C 24 -56, 24 -98, 0 -126 C -24 -98, -24 -56, 0 -16 Z"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="2.8"
                      />
                      <path
                        d="M 0 -36 C 12 -64, 12 -88, 0 -104 C -12 -88, -12 -64, 0 -36 Z"
                        fill="none"
                        stroke="#FCE8D5"
                        strokeWidth="1.5"
                      />
                    </g>
                  ))}
                  <circle
                    cx={cx}
                    cy={cy}
                    r="14"
                    fill="none"
                    stroke="#F5A800"
                    strokeWidth="2.5"
                  />
                </g>
              )}
            </svg>

            {/* Interactive Pill Nodes Around the Ring */}
            {MUGGU_NODES.map((node) => {
              const pos = polarToCartesian(cx, cy, ringR, node.angleDeg);
              const leftPct = (pos.x / 520) * 100;
              const topPct = (pos.y / 520) * 100;
              const isSelected = node.id === selectedId;
              const isVisited = visitedIds.includes(node.id);
              const shouldBlinkPrompt =
                node.id === "residents" && !visitedIds.includes("residents");

              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => handleSelect(node.id)}
                  style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                  className={`-translate-x-1/2 -translate-y-1/2 absolute rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-extrabold whitespace-nowrap transition-all cursor-pointer shadow-md ${
                    shouldBlinkPrompt ? "resident-prompt-blink" : ""
                  } ${
                    isSelected
                      ? "bg-[#F5A800] text-[#0F1B2B] ring-4 ring-white/40 scale-105 z-20"
                      : isVisited
                        ? "bg-white text-[#5A1424] hover:bg-[#FCE8D5] z-10"
                        : "bg-[#5A1424] text-white border-2 border-white/85 hover:border-[#F5A800] z-10"
                  }`}
                >
                  {node[lang].label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}