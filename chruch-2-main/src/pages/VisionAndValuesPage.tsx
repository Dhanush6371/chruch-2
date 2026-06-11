import { Link } from 'react-router-dom';
import { ArrowLeft, Heart, Users, Globe, Compass } from 'lucide-react';

export default function VisionAndValuesPage() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <div className="relative h-[40vh] md:h-[50vh] overflow-hidden">
                <img
                    src="https://images.pexels.com/photos/3836097/pexels-photo-3836097.jpeg?auto=compress&cs=tinysrgb&w=1600"
                    alt="Vision and Values"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/70" />

                {/* Back Button */}
                <Link
                    to="/im-new-here"
                    className="absolute top-6 left-6 bg-white/90 hover:bg-white text-gray-900 p-3 rounded-full transition-colors shadow-lg"
                    aria-label="Back to I'm New Here"
                >
                    <ArrowLeft size={24} />
                </Link>

                {/* Title Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
                    <div className="max-w-4xl mx-auto">
                        <h1 className="text-white font-condensed font-black text-4xl md:text-6xl uppercase leading-none mb-2">
                            Our Vision & Values
                        </h1>
                        <p className="text-white/90 font-condensed text-lg md:text-xl uppercase tracking-wide">
                            What Drives Us Forward
                        </p>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="max-w-4xl mx-auto px-6 py-12 md:py-16">
                {/* Vision Statement */}
                <section className="mb-16 text-center">
                    <h2 className="font-condensed font-black text-3xl md:text-4xl uppercase text-gray-900 mb-8 border-b-4 border-gray-900 pb-2 inline-block">
                        Our Vision
                    </h2>
                    <div className="bg-gray-50 p-8 rounded-lg border-l-4 border-gray-900">
                        <p className="text-gray-900 text-2xl md:text-3xl font-condensed font-bold leading-relaxed mb-4">
                            "We see a church who are a vibrant family of hope filled believers who know and
                            demonstrate the love of God."
                        </p>
                        <p className="text-gray-700 text-lg leading-relaxed">
                            A people empowered and anointed to help rebuild, renew and restore peoples lives,
                            communities and nations. A people who walk in the freedom of who God created them
                            to be reflecting His glory and honour.
                        </p>
                    </div>
                </section>

                {/* Core Values */}
                <section className="mb-12">
                    <h2 className="font-condensed font-black text-3xl md:text-4xl uppercase text-gray-900 mb-8 border-b-4 border-gray-900 pb-2 inline-block">
                        Our Core Values
                    </h2>

                    <div className="space-y-8">
                        {/* Love */}
                        <div className="flex items-start gap-6">
                            <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center shrink-0">
                                <Heart className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="font-condensed font-black text-2xl uppercase text-gray-900 mb-3">
                                    Love
                                </h3>
                                <p className="text-gray-700 text-lg leading-relaxed">
                                    We believe love is the foundation of everything we do. God's love transforms us,
                                    and we're called to share that love with everyone we meet. Love guides our
                                    relationships, our service, and our mission in the world.
                                </p>
                            </div>
                        </div>

                        {/* Community */}
                        <div className="flex items-start gap-6">
                            <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center shrink-0">
                                <Users className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="font-condensed font-black text-2xl uppercase text-gray-900 mb-3">
                                    Community
                                </h3>
                                <p className="text-gray-700 text-lg leading-relaxed">
                                    We're better together. Church isn't just a Sunday gathering - it's a family
                                    that supports, encourages, and grows with each other throughout the week.
                                    Everyone has a place and everyone has something valuable to contribute.
                                </p>
                            </div>
                        </div>

                        {/* Purpose */}
                        <div className="flex items-start gap-6">
                            <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center shrink-0">
                                <Compass className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="font-condensed font-black text-2xl uppercase text-gray-900 mb-3">
                                    Purpose
                                </h3>
                                <p className="text-gray-700 text-lg leading-relaxed">
                                    God has a unique purpose for each person's life. We're committed to helping
                                    people discover their gifts, develop their potential, and deploy their talents
                                    to make a difference in the world around them.
                                </p>
                            </div>
                        </div>

                        {/* Impact */}
                        <div className="flex items-start gap-6">
                            <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center shrink-0">
                                <Globe className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="font-condensed font-black text-2xl uppercase text-gray-900 mb-3">
                                    Impact
                                </h3>
                                <p className="text-gray-700 text-lg leading-relaxed">
                                    We believe the church exists to make a positive difference in the world.
                                    Whether it's in our local community or around the globe, we're committed
                                    to rebuilding, renewing, and restoring lives and communities.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* How This Shapes Us */}
                <section className="mb-12">
                    <h2 className="font-condensed font-black text-3xl md:text-4xl uppercase text-gray-900 mb-6 border-b-4 border-gray-900 pb-2 inline-block">
                        How This Shapes Everything We Do
                    </h2>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="font-condensed font-bold text-xl uppercase text-gray-900 mb-3">
                                Our Worship
                            </h3>
                            <p className="text-gray-700 text-lg leading-relaxed mb-6">
                                We worship with authenticity and passion, creating space for everyone to
                                encounter God in their own way while celebrating together as a community.
                            </p>

                            <h3 className="font-condensed font-bold text-xl uppercase text-gray-900 mb-3">
                                Our Teaching
                            </h3>
                            <p className="text-gray-700 text-lg leading-relaxed">
                                We believe the Bible is relevant for today. Our teaching is practical,
                                accessible, and designed to help people apply God's truth to their daily lives.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-condensed font-bold text-xl uppercase text-gray-900 mb-3">
                                Our Outreach
                            </h3>
                            <p className="text-gray-700 text-lg leading-relaxed mb-6">
                                We're actively involved in our local communities and support missions around
                                the world, because we believe God's love should reach every person and place.
                            </p>

                            <h3 className="font-condensed font-bold text-xl uppercase text-gray-900 mb-3">
                                Our Relationships
                            </h3>
                            <p className="text-gray-700 text-lg leading-relaxed">
                                We prioritize authentic relationships and create environments where people
                                can be real, grow together, and support each other through life's journey.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Living These Values */}
                <section className="mb-12">
                    <h2 className="font-condensed font-black text-3xl md:text-4xl uppercase text-gray-900 mb-6 border-b-4 border-gray-900 pb-2 inline-block">
                        Living These Values Together
                    </h2>

                    <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-gray-900">
                        <p className="text-gray-700 text-lg leading-relaxed mb-4">
                            These aren't just words on a page - they're the heartbeat of our church family.
                            When you join us, you'll see these values in action:
                        </p>
                        <ul className="space-y-3 ml-6">
                            <li className="text-gray-700 text-lg leading-relaxed list-disc">
                                In the way we welcome newcomers and care for each other
                            </li>
                            <li className="text-gray-700 text-lg leading-relaxed list-disc">
                                In our commitment to helping people discover and use their gifts
                            </li>
                            <li className="text-gray-700 text-lg leading-relaxed list-disc">
                                In our involvement in community projects and global missions
                            </li>
                            <li className="text-gray-700 text-lg leading-relaxed list-disc">
                                In the way we approach challenges with hope and faith
                            </li>
                        </ul>
                    </div>
                </section>

                {/* Call to Action */}
                <div className="bg-gray-900 text-white p-8 rounded-lg text-center">
                    <h3 className="font-condensed font-black text-2xl md:text-3xl uppercase mb-4">
                        Be Part of Our Vision
                    </h3>
                    <p className="text-gray-200 text-lg mb-6">
                        We believe God has a place for you in this vision. Come and see how you can
                        be part of rebuilding, renewing, and restoring lives in our community and beyond.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            to="/im-new-here/planning-your-visit"
                            className="bg-white text-gray-900 px-8 py-3 rounded-md font-condensed font-bold uppercase hover:bg-gray-100 transition-colors"
                        >
                            Join Us Sunday
                        </Link>
                        <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-md font-condensed font-bold uppercase hover:bg-white/10 transition-colors">
                            Learn More
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}