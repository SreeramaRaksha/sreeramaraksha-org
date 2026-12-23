import Link from "next/link";
import { ArrowLeft, HeartHandshake, MessageCircle, Mail } from "lucide-react";
import Navbar from "@/components/Navbar";

const waysToHelp = [
  {
    title: "Spend Time & Lead Activities",
    desc: "Host art, music, yoga, storytelling, or festival celebrations with our residents.",
  },
  {
    title: "Sponsor Meals or Essentials",
    desc: "Mark a birthday or anniversary by sponsoring breakfast, lunch, dinner, or monthly groceries.",
  },
  {
    title: "Medical & Skill Support",
    desc: "Doctors, therapists, and educators are always welcome to volunteer routine visits.",
  },
];

export default function VolunteerPage() {
  return (
    <div className="min-h-screen flex flex-col bg-brand-cream text-brand-charcoal">
      <Navbar />

      <main className="flex-1 pt-28 pb-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-indigo hover:text-brand-orange mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="space-y-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-green">
              Join Our Community
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-indigo mt-1">
              Volunteer With Sreerama Raksha
            </h1>
            <p className="text-base text-brand-charcoal mt-2 max-w-2xl">
              Your time and warmth bring genuine joy to our residents. Connect with us to plan a visit or contribute your skills.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {waysToHelp.map((way) => (
              <div
                key={way.title}
                className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm space-y-2"
              >
                <HeartHandshake className="h-6 w-6 text-brand-orange" />
                <h2 className="text-base font-bold text-brand-indigo">
                  {way.title}
                </h2>
                <p className="text-sm text-brand-charcoal/90 leading-relaxed">
                  {way.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl bg-brand-indigo text-white p-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold">Ready to visit Rampally?</h2>
              <p className="text-sm text-indigo-100 mt-1">
                Message M. Krishna on WhatsApp or email us to coordinate a date.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://wa.me/917075593527?text=Hello%20Sreerama%20Raksha%20Trust%2C%20I%20would%20like%20to%20volunteer."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-5 py-2.5 text-sm font-bold text-white hover:bg-orange-600"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </a>
              <a
                href="mailto:sreeramaraksha2025@gmail.com"
                className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/25"
              >
                <Mail className="h-4 w-4" />
                Email Us
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}