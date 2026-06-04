import SectionTitle from './SectionTitle';

interface CardProps {
  image: string;
  label: string;
  title: string;
}

function ImageCard({ image, label, title }: CardProps) {
  return (
    <div className="relative overflow-hidden rounded-md cursor-pointer group aspect-[3/4] sm:aspect-[4/5]">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-3">
        <p className="text-white/80 font-condensed text-xs uppercase tracking-widest leading-tight">
          {label}
        </p>
        <p className="text-white font-condensed font-black text-xl sm:text-2xl uppercase leading-tight mt-0.5">
          {title}
        </p>
      </div>
    </div>
  );
}

const cards: CardProps[] = [
  {
    image:
      'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=600',
    label: 'Come & Join Us',
    title: 'Plan Your Visit',
  },
  {
    image:
      'https://images.pexels.com/photos/372326/pexels-photo-372326.jpeg?auto=compress&cs=tinysrgb&w=600',
    label: 'Who Is Jesus?',
    title: 'Exploring Faith?',
  },
  {
    image:
      'https://images.pexels.com/photos/3836097/pexels-photo-3836097.jpeg?auto=compress&cs=tinysrgb&w=600',
    label: 'Digging Deeper',
    title: 'New To Faith?',
  },
  {
    image:
      'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=600',
    label: 'Find Your Fit',
    title: 'Your Next Steps',
  },
];

export default function NewHere() {
  return (
    <section className="max-w-5xl mx-auto px-4 py-8">
      <SectionTitle title="I'm New Here" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {cards.map((card) => (
          <ImageCard key={card.title} {...card} />
        ))}
      </div>
    </section>
  );
}
