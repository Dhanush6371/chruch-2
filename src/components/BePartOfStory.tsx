import { Link } from 'react-router-dom';
import SectionTitle from './SectionTitle';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';

interface CardProps {
  image: string;
  title: string;
  link?: string;
}

function StoryCard({ image, title, link }: CardProps) {
  const content = (
    <div className="relative overflow-hidden rounded-md cursor-pointer group aspect-video min-w-[calc(33.333%-0.5rem)] md:min-w-[calc(33.333%-0.5rem)]">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <p className="text-white font-condensed font-black text-lg sm:text-xl uppercase leading-tight">
          {title}
        </p>
      </div>
    </div>
  );

  return link ? <Link to={link}>{content}</Link> : content;
}

const cards: CardProps[] = [
  {
    image:
      'https://images.pexels.com/photos/1181533/pexels-photo-1181533.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Join A Group',
  },
  {
    image:
      'https://images.pexels.com/photos/1813947/pexels-photo-1813947.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Get Involved',
  },
  {
    image:
      '/image.png',
    title: 'Worship With Us',
  },
  {
    image:
      'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Coffee House',
  },
  {
    image:
      'https://images.pexels.com/photos/374870/pexels-photo-374870.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Global Impact',
    link: '/exploring-faith',
  },
  {
    image:
      'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'The Life Of Liberty',
  },
];

export default function BePartOfStory() {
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
      <SectionTitle title="Be A Part Of The Story" />
      <div className="relative group">
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/70 hover:bg-black/90 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          aria-label="Scroll left"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/70 hover:bg-black/90 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          aria-label="Scroll right"
        >
          <ChevronRight size={24} />
        </button>
        <div
          ref={scrollContainerRef}
          className="flex gap-3 overflow-x-auto scrollbar-hide scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {cards.map((card) => (
            <StoryCard key={card.title} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
}
