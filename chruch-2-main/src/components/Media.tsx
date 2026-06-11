import { useNavigate, Link } from 'react-router-dom';
import SectionTitle from './SectionTitle';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';

interface CardProps {
    image: string;
    title: string;
    link?: string;
}

function MediaCard({ image, title, link }: CardProps) {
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

const cards: CardProps[] = [
    {
        image: "https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg?auto=compress&cs=tinysrgb&w=800",
        title: 'Listen Again',
        link: '/media/listen-again',
    },
    {
        image: "https://images.pexels.com/photos/7534456/pexels-photo-7534456.jpeg?auto=compress&cs=tinysrgb&w=800",
        title: 'Video Sessions',
        link: '/media/video-sessions',
    },
    {
        image: "https://images.pexels.com/photos/256559/pexels-photo-256559.jpeg?auto=compress&cs=tinysrgb&w=800",
        title: 'Study Resources',
        link: '/media/more-resources',
    },
    {
        image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=800",
        title: 'Live Stream',
        link: '/media/video-sessions',
    },
    {
        image: "https://images.pexels.com/photos/1741230/pexels-photo-1741230.jpeg?auto=compress&cs=tinysrgb&w=800",
        title: 'Prayer Resources',
        link: '/media/more-resources',
    },
    {
        image: "https://images.pexels.com/photos/1290141/pexels-photo-1290141.jpeg?auto=compress&cs=tinysrgb&w=800",
        title: 'Reading List',
        link: '/media/more-resources',
    },
];

export default function Media() {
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
            <SectionTitle title="Media" />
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
                        <MediaCard key={card.title} {...card} />
                    ))}
                </div>
            </div>
            <div className="text-center mt-6">
                <Link
                    to="/media"
                    className="inline-block bg-gray-900 text-white px-6 py-3 rounded-md font-condensed font-bold uppercase hover:bg-gray-800 transition-colors"
                >
                    View All Resources
                </Link>
            </div>
        </section>
    );
}