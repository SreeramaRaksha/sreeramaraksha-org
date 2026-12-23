import Link from "next/link";
import { Image as ImageIcon, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";

const sampleCategories = [
  "Daily Care",
  "Activities",
  "Celebrations",
  "Donor Visits",
];

export default function GalleryPage() {
  return (
    <div className="min-h-screen flex flex-col bg-brand-cream text-brand-charcoal">
      <Navbar />

      <main className="flex-1 pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-indigo hover:text-brand-orange mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-indigo">
            Photo Gallery
          </h1>
          <p className="text-base text-brand-charcoal/90 mt-2 max-w-2xl">
            Moments of daily care, yoga, celebrations, and donor visits at Sreerama Raksha Trust, Rampally.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {sampleCategories.map((cat) => (
            <span
              key={cat}
              className="rounded-full bg-white border border-gray-200 px-4 py-1.5 text-xs font-bold text-brand-indigo"
            >
              {cat}
            </span>
          ))}
        </div>

        <div className="rounded-3xl border-2 border-dashed border-gray-300 bg-white/70 p-12 text-center space-y-3">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-indigo/10 text-brand-indigo">
            <ImageIcon className="h-7 w-7" />
          </div>
          <h2 className="text-xl font-bold text-brand-indigo">
            Gallery Photos Coming Soon
          </h2>
          <p className="text-sm text-brand-charcoal/80 max-w-md mx-auto">
            Upload photos through the Super User CMS at{" "}
            <Link href="/studio" className="font-bold text-brand-orange underline">
              /studio
            </Link>{" "}
            under <strong>Gallery Photos</strong> to display them here.
          </p>
        </div>
      </main>
    </div>
  );
}