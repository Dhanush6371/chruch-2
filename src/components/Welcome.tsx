import SectionTitle from './SectionTitle';

export default function Welcome() {
  return (
    <section className="max-w-5xl mx-auto px-4 py-10">
      <SectionTitle title="Welcome" />
      <div className="flex flex-col sm:flex-row gap-6 items-start">
        <p className="text-gray-700 text-sm leading-relaxed flex-1">
          Here at Liberty, we see a church who are a vibrant family of hope filled believers who
          know and demonstrate the love of God. A people empowered and anointed to help rebuild,
          renew and restore peoples lives, communities and nations. A people who walk in the freedom
          of who God created them to be reflecting His glory and honour.
        </p>
        <div
          className="w-full sm:w-44 h-36 shrink-0 relative overflow-hidden rounded-md flex items-center justify-center cursor-pointer group"
          style={{
            backgroundImage:
              'url(https://images.pexels.com/photos/1619317/pexels-photo-1619317.jpeg?auto=compress&cs=tinysrgb&w=400)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-black/75 group-hover:bg-black/65 transition-colors" />
          <div className="relative text-white font-condensed font-black text-3xl text-center leading-none tracking-wide">
            REBUILD
            <br />
            RESTORE
            <br />
            RENEW
          </div>
        </div>
      </div>
    </section>
  );
}
