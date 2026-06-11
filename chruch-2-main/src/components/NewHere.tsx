import SectionTitle from './SectionTitle';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';

interface CardProps {
  image: string;
  label: string;
  title: string;
  link: string;
}

function ImageCard({ image, label, title, link }: CardProps) {
  return (
    <Link to={link} className="relative overflow-hidden rounded-md cursor-pointer group aspect-video flex-shrink-0 snap-start
      w-[85vw] 
      sm:w-[calc(50%-0.375rem)] 
      md:w-[calc(33.333%-0.5rem)]">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
        <p className="text-white/80 font-condensed text-xs uppercase tracking-widest leading-tight">
          {label}
        </p>
        <p className="text-white font-condensed font-black text-sm sm:text-base md:text-lg uppercase leading-tight mt-0.5">
          {title}
        </p>
      </div>
    </Link>
  );
}

const cards: CardProps[] = [
  {
    image: 'https://images.pexels.com/photos/372326/pexels-photo-372326.jpeg?auto=compress&cs=tinysrgb&w=800',
    label: 'Discover',
    title: 'Who is Jesus?',
    link: '/im-new-here/who-is-jesus',
  },
  {
    image: 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=800',
    label: 'Come & Join Us',
    title: 'Planning Your Visit',
    link: '/im-new-here/planning-your-visit',
  },
  {
    image: 'https://images.pexels.com/photos/3836097/pexels-photo-3836097.jpeg?auto=compress&cs=tinysrgb&w=800',
    label: 'Our Heart',
    title: 'Our Vision and Values',
    link: '/im-new-here/vision-and-values',
  },
  {
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=800',
    label: 'Our Foundation',
    title: 'What We Believe',
    link: '/im-new-here/what-we-believe',
  },
  {
    image: 'https://images.pexels.com/photos/1619317/pexels-photo-1619317.jpeg?auto=compress&cs=tinysrgb&w=800',
    label: 'Making a Difference',
    title: 'Global Picture',
    link: '/im-new-here/global-picture',
  },
];

export default function NewHere() {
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
      <SectionTitle title="I'm New Here" />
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
            <ImageCard key={card.title} {...card} />
          ))}
        </div>
      </div>
      <div className="text-center mt-6">
        <Link
          to="/im-new-here"
          className="inline-block bg-gray-900 text-white px-6 py-3 rounded-md font-condensed font-bold uppercase hover:bg-gray-800 transition-colors"
        >
          View All Resources
        </Link>
      </div>
    </section>
  );
}
