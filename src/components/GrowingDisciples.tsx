import { useNavigate } from 'react-router-dom';
import SectionTitle from './SectionTitle';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';

interface ImageCardProps {
  image: string;
  title: string;
  link?: string;
}

interface DarkCardProps {
  title: string;
  subtitle: string;
  accent?: string;
  link?: string;
}

function DiscImageCard({ image, title, link }: ImageCardProps) {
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
        <p className="text-white font-condensed font-black text-sm sm:text-base md:text-lg uppercase leading-tight">
          {title}
        </p>
      </div>
    </div>
  );
}

function DarkCard({ title, subtitle, accent, link }: DarkCardProps) {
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
        bg-gray-900 flex flex-col items-center justify-center p-4 hover:bg-gray-800 transition-colors
        ${link ? 'cursor-pointer' : 'cursor-default'}`}
    >
      {accent && (
        <p className="text-gray-400 font-condensed text-xs uppercase tracking-widest mb-1">
          {accent}
        </p>
      )}
      <p className="text-white font-condensed font-black text-xl sm:text-2xl md:text-3xl uppercase text-center leading-none">
        {title}
      </p>
      <p className="text-gray-300 font-condensed text-xs sm:text-sm uppercase tracking-wide text-center mt-2 leading-tight">
        {subtitle}
      </p>
    </div>
  );
}

export default function GrowingDisciples() {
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
      <SectionTitle title="Growing Disciples" />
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
          <DiscImageCard
            image="/image copy.png"
            title="Sunday Messages"
          />
          <DiscImageCard
            image="https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg?auto=compress&cs=tinysrgb&w=800"
            title="Teaching Service"
          />
          <DiscImageCard
            image="https://images.pexels.com/photos/7974/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800"
            title="More Resources"
          />
          <DarkCard
            title="Prayer"
            subtitle="Can We Pray For You?"
          />
          <DarkCard
            title="Praise"
            subtitle="How Is God Working?"
            accent="give thanks"
          />
          <DiscImageCard
            image="https://images.pexels.com/photos/4068314/pexels-photo-4068314.jpeg?auto=compress&cs=tinysrgb&w=800"
            title="Help Finance Our Work"
          />
        </div>
      </div>
    </section>
  );
}
