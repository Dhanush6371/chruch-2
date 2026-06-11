import { Instagram, Facebook, Youtube } from 'lucide-react';
import SectionTitle from './SectionTitle';

export default function UpcomingEvents() {
  return (
    <section className="max-w-5xl mx-auto px-4 py-8">
      <SectionTitle title="Upcoming Events" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Tea Party Card */}
        <div
          className="relative overflow-hidden rounded-md min-h-[280px] flex flex-col justify-between p-6 cursor-pointer group"
          style={{
            backgroundImage:
              'url(https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=800)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-white/60 group-hover:bg-white/55 transition-colors" />

          <div className="relative z-10 flex flex-col h-full gap-1">
            <p className="text-gray-700 text-xs tracking-widest uppercase font-medium">
              June 20th 2026
            </p>

            <h3 className="font-script text-5xl text-rose-500 leading-none mt-1">
              Refresh
            </h3>

            <h4 className="font-condensed font-bold text-2xl text-gray-900 uppercase tracking-wide leading-tight">
              Summer Tea Party
            </h4>

            <p className="text-gray-700 text-xs mt-1">
              Higros Scouts &amp; Community Hall NP10 9EF
            </p>
            <p className="text-gray-700 text-xs">Join us from 3pm</p>

            <div className="flex-1" />

            <p className="font-script text-lg text-gray-600 leading-tight">
              God is writing your story...
            </p>
            <p className="text-gray-500 text-[10px] tracking-wide">
              www.libertychurchuk.com/women
            </p>
          </div>
        </div>

        {/* Stay Up To Date Card */}
        <div className="rounded-md bg-[#d97b60] text-white p-6 flex flex-col gap-3 min-h-[280px]">
          <h3 className="font-condensed font-black text-3xl uppercase leading-tight tracking-wide">
            Stay Up
            <br />
            To Date
          </h3>

          <p className="text-sm leading-relaxed text-white/90">
            Find out what's happening in the life of Liberty and how you can get involved!
          </p>

          <p className="text-sm font-semibold leading-snug text-white/95">
            Click the link below to join our central Whatsapp communication
          </p>

          <p className="text-xs leading-relaxed text-white/80">
            Through our WhatsApp Announcements, we share upcoming information on what's happening
            in the week.
          </p>

          <a
            href="#"
            className="inline-block bg-gray-900 hover:bg-black text-white text-xs font-condensed font-semibold uppercase tracking-widest py-2.5 px-5 rounded transition-colors self-start mt-auto"
          >
            Receive updates via WhatsApp
          </a>

          <div className="mt-2">
            <p className="text-xs font-condensed font-semibold uppercase tracking-widest text-white/90 mb-2">
              Connect Via Social Media
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="text-white hover:text-white/70 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="text-white hover:text-white/70 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="text-white hover:text-white/70 transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
