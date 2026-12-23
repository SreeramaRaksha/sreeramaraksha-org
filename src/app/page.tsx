import Link from "next/link";
import {
  Heart,
  ShieldCheck,
  Utensils,
  BedDouble,
  Stethoscope,
  Sparkles,
  Users,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  CalendarHeart,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const services = [
  {
    icon: BedDouble,
    title: "Separate Bed & 24/7 Supervision",
    desc: "Safe, clean residential accommodation with dedicated beds and round-the-clock care staff.",
    color: "text-brand-indigo bg-brand-indigo/10",
  },
  {
    icon: Users,
    title: "Day-Care & Residential (6+ Years)",
    desc: "A structured, loving home for intellectually disabled individuals aged 6 to 60 and elderly residents.",
    color: "text-brand-green bg-brand-green/10",
  },
  {
    icon: Utensils,
    title: "Nutritious Meals (3 Times Daily)",
    desc: "Fresh, hygienic, home-style breakfast, lunch, and dinner tailored for daily health and strength.",
    color: "text-brand-orange bg-brand-orange/10",
  },
  {
    icon: Stethoscope,
    title: "Regular Medical Care & Check-ups",
    desc: "Consistent medication management, routine health check-ups, and timely medical support.",
    color: "text-brand-red bg-brand-red/10",
  },
  {
    icon: Sparkles,
    title: "Yoga, Walking & Recreation",
    desc: "Daily yoga, gentle physical walks, and engaging recreational therapy for joy and mobility.",
    color: "text-brand-sky bg-brand-sky/10",
  },
  {
    icon: Heart,
    title: "Emotional Support & Skill-Building",
    desc: "Patient, compassionate guidance that nurtures everyday life skills and genuine belonging.",
    color: "text-brand-yellow bg-brand-yellow/15",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-brand-cream text-brand-charcoal">
      <Navbar />

      <main className="flex-1 pt-20">
        {/* EYE-CATCHING PROMO / MOTIVE BANNER */}
        <div className="bg-brand-indigo text-white py-2.5 px-4 text-center text-xs sm:text-sm font-medium">
          <span className="inline-flex items-center gap-2 flex-wrap justify-center">
            <CalendarHeart className="h-4 w-4 text-brand-yellow shrink-0" />
            <span>
              <strong>Make This New Year Meaningful:</strong> Sponsor a resident&apos;s monthly care or donate meals on a special occasion.
            </span>
            <Link
              href="#donate"
              className="underline font-bold text-brand-yellow hover:text-white transition-colors ml-1"
            >
              Support Today &rarr;
            </Link>
          </span>
        </div>

        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-br from-white via-brand-cream to-orange-50/60 border-b border-gray-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-green/10 border border-brand-green/25 px-4 py-1.5 text-xs sm:text-sm font-bold text-brand-green">
                <ShieldCheck className="h-4 w-4" />
                Regd. by Govt. of Telangana • No. BK IV/9/2025
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-brand-indigo leading-[1.12]">
                Welcome to{" "}
                <span className="text-brand-orange">Sreerama Raksha</span>
              </h1>

              <p className="text-lg sm:text-xl font-medium text-brand-charcoal max-w-2xl leading-relaxed">
                A place to <strong>learn, grow, and connect</strong>. We provide a clean, dignified, and loving residential home for intellectually disabled individuals (ages 6 to 60) and old age care—handling meals, hygiene, medication, and daily joy since 2018.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="#donate"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-brand-orange/25 hover:bg-orange-600 transition-all"
                >
                  Sponsor a Resident
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  href="#about"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-brand-indigo bg-white px-7 py-3.5 text-base font-bold text-brand-indigo hover:bg-brand-indigo hover:text-white transition-all"
                >
                  Our Story &amp; Motive
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white p-7 sm:p-8 shadow-xl border border-gray-100 space-y-6">
                <div className="border-b border-gray-100 pb-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-brand-orange">
                    Our Ongoing Impact
                  </p>
                  <h2 className="text-2xl font-extrabold text-brand-indigo mt-1">
                    Caring Every Single Day
                  </h2>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-brand-cream p-4">
                    <span className="block text-3xl font-extrabold text-brand-indigo">2018</span>
                    <span className="text-xs font-semibold text-brand-charcoal">Serving Since</span>
                  </div>
                  <div className="rounded-2xl bg-brand-cream p-4">
                    <span className="block text-3xl font-extrabold text-brand-green">20–30+</span>
                    <span className="text-xs font-semibold text-brand-charcoal">Residents Cared For</span>
                  </div>
                  <div className="rounded-2xl bg-brand-cream p-4">
                    <span className="block text-3xl font-extrabold text-brand-orange">24/7</span>
                    <span className="text-xs font-semibold text-brand-charcoal">Supervision &amp; Care</span>
                  </div>
                  <div className="rounded-2xl bg-brand-cream p-4">
                    <span className="block text-3xl font-extrabold text-brand-sky">3x</span>
                    <span className="text-xs font-semibold text-brand-charcoal">Nutritious Meals Daily</span>
                  </div>
                </div>

                <p className="text-sm text-brand-charcoal/90 leading-relaxed">
                  Every contribution directly supports daily meals, clean accommodation, medication, and dignified care at our Rampally home in Hyderabad.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT / MOTIVE SECTION */}
        <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
              Our Story &amp; Mission
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-indigo">
              A Safe, Hygienic Home Built With Compassion
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-brand-charcoal">
              Founded by <strong>M. Krishna</strong>, Sreerama Raksha Trust was created so that intellectually disabled children and adults—and elderly residents who need extra support—never lack a clean home, timely medication, nutritious food, or emotional warmth.
            </p>
          </div>
        </section>

        {/* SERVICES OFFERED SECTION */}
        <section id="services" className="bg-white py-20 border-y border-gray-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-green">
                What We Provide
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-indigo mt-2">
                Residential Institute Services
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <div
                    key={service.title}
                    className="rounded-2xl border border-gray-100 bg-brand-cream/50 p-6 hover:shadow-md hover:bg-white transition-all"
                  >
                    <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl mb-4 ${service.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold text-brand-indigo mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-brand-charcoal">
                      {service.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* DONATE / HOW YOU CAN HELP SECTION */}
        <section id="donate" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="rounded-3xl bg-brand-indigo text-white p-8 sm:p-12 shadow-xl grid lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              <span className="inline-block rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                How You Can Help
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                Sponsor a Resident — Monthly, Quarterly, or Yearly
              </h2>
              <p className="text-indigo-100 text-base leading-relaxed">
                Your generosity directly covers nutritious meals, daily hygiene essentials, regular medical check-ups, and a warm place to sleep.
              </p>
            </div>

            <div className="rounded-2xl bg-white text-brand-charcoal p-6 sm:p-7 space-y-3 text-sm">
              <h3 className="text-lg font-extrabold text-brand-indigo border-b border-gray-100 pb-2">
                Direct Bank &amp; UPI Details
              </h3>
              <p><strong>Account Name:</strong> Sreerama Raksha Trust</p>
              <p><strong>Current Account No.:</strong> 120034696910</p>
              <p><strong>IFSC Code:</strong> CNRB0013096</p>
              <p><strong>MICR Code:</strong> 500015160</p>
              <p><strong>SWIFT / Foreign Exchange:</strong> CNRBINBBBFD</p>
              <div className="mt-3 rounded-xl bg-brand-cream border border-brand-orange/30 p-3 text-center">
                <span className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider">
                  UPI ID (BHIM / PhonePe / GPay)
                </span>
                <span className="text-base font-extrabold text-brand-indigo select-all">
                  sreeramaraksha@cnrb
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER / CONTACT SECTION */}
      <footer id="contact" className="bg-[#231854] text-indigo-100 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-10">
          <div className="space-y-3">
            <h3 className="text-xl font-extrabold text-white">Sreerama Raksha Trust</h3>
            <p className="text-sm text-indigo-200">
              A place to learn, grow, and connect. Residential Institute for Intellectually Disabled &amp; Old Age Home.
            </p>
            <p className="text-xs text-indigo-300">
              Regd. by Govt. of Telangana State • No. BK IV/9/2025
            </p>
          </div>

          <div className="space-y-3 text-sm">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs">
              Visit Our Home
            </h4>
            <p className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-brand-orange shrink-0 mt-0.5" />
              <span>
                No. 11-2/86, Plot No. 55, TPS Colony Main Road, RTC Colony, Near Godumakunta Common, 60 Ft. Road Beside Hanuman Temple, Rampally, Hyderabad – 501301
              </span>
            </p>
          </div>

          <div className="space-y-3 text-sm">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs">
              Contact M. Krishna (Founder)
            </h4>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-brand-orange shrink-0" />
              <span>7075593527 / 9989993527</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-brand-orange shrink-0" />
              <a href="mailto:sreeramaraksha2025@gmail.com" className="hover:text-white underline">
                sreeramaraksha2025@gmail.com
              </a>
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-white/10 text-center text-xs text-indigo-300">
          © {new Date().getFullYear()} Sreerama Raksha Trust. All rights reserved.
        </div>
      </footer>
    </div>
  );
}