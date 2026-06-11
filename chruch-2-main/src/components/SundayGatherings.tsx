import { useNavigate, Link } from 'react-router-dom';
import SectionTitle from './SectionTitle';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';

interface CardProps {
  image: string;
  label: string;
  title: string;
  link?: string;
}

function GatheringCard({ image, label, title, link }: CardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (link) {
      navigate(link);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`relative overflow-hidden rounded-md group aspect-video flex-shrink-0 snap-start
        w-[85vw] 
        sm:w-[calc(50%-0.375rem)] 
        md:w-[calc(33.333%-0.5rem)] 
        ${link ? 'cursor-pointer' : 'cursor-default'}`}
    >
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
        <p className="text-white/80 font-condensed text-xs uppercase tracking-widest leading-tight">
          {label}
        </p>
        <p className="text-white font-condensed font-black text-sm sm:text-base md:text-lg uppercase leading-tight mt-0.5">
          {title}
        </p>
      </div>
    </div>
  );
}

const cards: CardProps[] = [
  {
    image: 'https://images.pexels.com/photos/8363028/pexels-photo-8363028.jpeg?auto=compress&cs=tinysrgb&w=800',
    label: 'Our Locations',
    title: 'Places of Liberty',
    link: '/sunday-gatherings/places-of-liberty',
  },
  {
    image: 'https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg?auto=compress&cs=tinysrgb&w=800',
    label: 'Gaer Park Drive',
    title: 'Newport',
    link: '/sunday-gatherings/newport',
  },
  {
    image: 'https://images.pexels.com/photos/7974/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
    label: 'Scouts Hall',
    title: 'Risca',
    link: '/sunday-gatherings/risca',
  },
  {
    image: 'https://images.pexels.com/photos/8363028/pexels-photo-8363028.jpeg?auto=compress&cs=tinysrgb&w=800',
    label: 'Sunday 10:30 AM',
    title: 'Worship Services',
    link: '/sunday-gatherings',
  },
  {
    image: 'https://images.pexels.com/photos/4068314/pexels-photo-4068314.jpeg?auto=compress&cs=tinysrgb&w=800',
    label: 'Support Ministry',
    title: 'Giving & Donations',
    link: '/sunday-gatherings',
  },
  {
    image: 'https://images.pexels.com/photos/8363793/pexels-photo-8363793.jpeg?auto=compress&cs=tinysrgb&w=800',
    label: 'Prayer Ministry',
    title: 'Prayer Requests',
    link: '/sunday-gatherings',
  },
];

export default function SundayGatherings() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = scrollContainerRef.current.clientWidth * 0.8;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="max-w-5xl mx-auto px-4 py-8">
      <SectionTitle title="Sunday Gatherings" />
      <div className="relative group/section">
        {/* Left Arrow - Hidden on mobile */}
        <button
          onClick={() => scroll('left')}
          className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/70 hover:bg-black/90 text-white p-2 rounded-full opacity-0 group-hover/section:opacity-100 transition-opacity"
          aria-label="Scroll left"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Right Arrow - Hidden on mobile */}
        <button
          onClick={() => scroll('right')}
          className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/70 hover:bg-black/90 text-white p-2 rounded-full opacity-0 group-hover/section:opacity-100 transition-opacity"
          aria-label="Scroll right"
        >
          <ChevronRight size={24} />
        </button>

        {/* Scrollable Container */}
        <div
          ref={scrollContainerRef}
          className="flex gap-2 sm:gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          {cards.map((card) => (
            <GatheringCard key={card.title} {...card} />
          ))}
        </div>
      </div>
      <div className="text-center mt-6">
        <Link
          to="/sunday-gatherings"
          className="inline-block bg-gray-900 text-white px-6 py-3 rounded-md font-condensed font-bold uppercase hover:bg-gray-800 transition-colors"
        >
          View All Resources
        </Link>
      </div>
    </section>
  );
}
