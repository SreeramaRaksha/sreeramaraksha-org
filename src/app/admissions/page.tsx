import Link from "next/link";
import { ArrowLeft, CheckCircle2, Phone, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";

const eligibility = [
  "Intellectually disabled individuals aged 6 to 60 years",
  "Elderly residents seeking safe, dignified residential care",
  "24/7 supervision, dedicated bed, and 3 nutritious meals daily",
  "Regular medical check-ups, medication management, and hygiene support",
];

export default function AdmissionsPage() {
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

        <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-gray-100 space-y-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
              Residential &amp; Day-Care
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-indigo mt-1">
              Admissions &amp; Care Inquiry
            </h1>
            <p className="text-base text-brand-charcoal mt-3 leading-relaxed">
              We provide a clean, structured, and compassionate home in Rampally, Hyderabad. Reach out directly to discuss availability and resident care needs.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-brand-indigo">
              What&apos;s Included
            </h2>
            <ul className="space-y-2.5">
              {eligibility.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm">
                  <CheckCircle2 className="h-5 w-5 text-brand-green shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="https://wa.me/917075593527?text=Hello%20Sreerama%20Raksha%20Trust%2C%20I%20would%20like%20to%20inquire%20about%20admissions."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand-green px-6 py-3 text-sm font-bold text-white hover:bg-green-700 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Inquiry
            </a>
            <a
              href="tel:+917075593527"
              className="inline-flex items-center gap-2 rounded-full border-2 border-brand-indigo px-6 py-3 text-sm font-bold text-brand-indigo hover:bg-brand-indigo hover:text-white transition-colors"
            >
              <Phone className="h-4 w-4" />
              Call 7075593527
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}