import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function WhoIsJesusPage() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <div className="relative h-[40vh] md:h-[50vh] overflow-hidden">
                <img
                    src="https://images.pexels.com/photos/372326/pexels-photo-372326.jpeg?auto=compress&cs=tinysrgb&w=1600"
                    alt="Who is Jesus"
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
                            Who Is Jesus?
                        </h1>
                        <p className="text-white/90 font-condensed text-lg md:text-xl uppercase tracking-wide">
                            The Heart of Our Faith
                        </p>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <article className="max-w-4xl mx-auto px-6 py-12 md:py-16">
                {/* Introduction */}
                <div className="mb-12">
                    <p className="text-gray-700 text-lg leading-relaxed mb-6">
                        At the center of everything we believe and do is Jesus Christ. But who is He really?
                        This is the most important question anyone can ask, and we believe the answer changes everything.
                    </p>
                </div>

                {/* Section: Jesus in History */}
                <section className="mb-12">
                    <h2 className="font-condensed font-black text-3xl md:text-4xl uppercase text-gray-900 mb-6 border-b-4 border-gray-900 pb-2 inline-block">
                        Jesus in History
                    </h2>
                    <p className="text-gray-700 text-lg leading-relaxed mb-4">
                        Jesus lived in first-century Palestine, in what is now Israel. He was born in Bethlehem,
                        grew up in Nazareth, and spent about three years teaching throughout the region. The historical
                        evidence for Jesus' existence is overwhelming - even non-Christian historians agree He was a real person.
                    </p>
                    <p className="text-gray-700 text-lg leading-relaxed">
                        But Jesus wasn't just another teacher or philosopher. He made extraordinary claims about Himself
                        that set Him apart from every other religious leader in history.
                    </p>
                </section>

                {/* Section: What Made Jesus Different */}
                <section className="mb-12">
                    <h2 className="font-condensed font-black text-3xl md:text-4xl uppercase text-gray-900 mb-6 border-b-4 border-gray-900 pb-2 inline-block">
                        What Made Jesus Different
                    </h2>
                    <div className="grid md:grid-cols-2 gap-8 mb-6">
                        <div>
                            <h3 className="font-condensed font-bold text-xl uppercase text-gray-900 mb-3">
                                His Claims
                            </h3>
                            <ul className="space-y-3">
                                <li className="text-gray-700 text-lg leading-relaxed">
                                    • He claimed to be the Son of God
                                </li>
                                <li className="text-gray-700 text-lg leading-relaxed">
                                    • He said He was the way to eternal life
                                </li>
                                <li className="text-gray-700 text-lg leading-relaxed">
                                    • He claimed authority to forgive sins
                                </li>
                                <li className="text-gray-700 text-lg leading-relaxed">
                                    • He said He would rise from the dead
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-condensed font-bold text-xl uppercase text-gray-900 mb-3">
                                His Life
                            </h3>
                            <ul className="space-y-3">
                                <li className="text-gray-700 text-lg leading-relaxed">
                                    • He lived a perfect, sinless life
                                </li>
                                <li className="text-gray-700 text-lg leading-relaxed">
                                    • He performed miraculous healings
                                </li>
                                <li className="text-gray-700 text-lg leading-relaxed">
                                    • He showed incredible love and compassion
                                </li>
                                <li className="text-gray-700 text-lg leading-relaxed">
                                    • He willingly gave His life for others
                                </li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Section: Jesus' Death and Resurrection */}
                <section className="mb-12">
                    <h2 className="font-condensed font-black text-3xl md:text-4xl uppercase text-gray-900 mb-6 border-b-4 border-gray-900 pb-2 inline-block">
                        Why His Death Matters
                    </h2>
                    <p className="text-gray-700 text-lg leading-relaxed mb-6">
                        Jesus didn't die as a victim - He chose to give His life. Christians believe that Jesus'
                        death on the cross was the ultimate sacrifice for human sin. He took the punishment we
                        deserved so we could be forgiven and have a relationship with God.
                    </p>
                    <p className="text-gray-700 text-lg leading-relaxed mb-6">
                        But death wasn't the end of Jesus' story. Three days later, He rose from the dead,
                        proving His power over sin and death. This resurrection is the foundation of Christian faith
                        and offers hope of eternal life to all who believe.
                    </p>
                </section>

                {/* Section: What This Means for You */}
                <section className="mb-12">
                    <h2 className="font-condensed font-black text-3xl md:text-4xl uppercase text-gray-900 mb-6 border-b-4 border-gray-900 pb-2 inline-block">
                        What This Means for You
                    </h2>
                    <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-gray-900">
                        <p className="text-gray-700 text-lg leading-relaxed mb-4">
                            Jesus offers each of us a personal relationship with God. Through Him, we can:
                        </p>
                        <ul className="space-y-3 ml-6">
                            <li className="text-gray-700 text-lg leading-relaxed list-disc">
                                <strong className="text-gray-900">Be Forgiven:</strong> No matter what you've done,
                                God's forgiveness is available through Jesus
                            </li>
                            <li className="text-gray-700 text-lg leading-relaxed list-disc">
                                <strong className="text-gray-900">Have Purpose:</strong> Discover God's plan and
                                purpose for your life
                            </li>
                            <li className="text-gray-700 text-lg leading-relaxed list-disc">
                                <strong className="text-gray-900">Experience Peace:</strong> Find peace with God
                                and peace in your heart
                            </li>
                            <li className="text-gray-700 text-lg leading-relaxed list-disc">
                                <strong className="text-gray-900">Live Forever:</strong> Receive the promise of
                                eternal life with God
                            </li>
                        </ul>
                    </div>
                </section>

                {/* Section: Taking the Next Step */}
                <section className="mb-12">
                    <h2 className="font-condensed font-black text-3xl md:text-4xl uppercase text-gray-900 mb-6 border-b-4 border-gray-900 pb-2 inline-block">
                        How to Respond
                    </h2>
                    <p className="text-gray-700 text-lg leading-relaxed mb-6">
                        If you'd like to know Jesus personally, it starts with a simple prayer of faith.
                        You can tell God that you believe Jesus died for your sins and ask Him to be your
                        Lord and Savior. It's not about perfect words - it's about a sincere heart.
                    </p>
                    <p className="text-gray-700 text-lg leading-relaxed">
                        We'd love to help you take this step or answer any questions you might have.
                        Don't hesitate to reach out to one of our pastors or talk to someone after a service.
                    </p>
                </section>

                {/* Call to Action */}
                <div className="bg-gray-900 text-white p-8 rounded-lg text-center">
                    <h3 className="font-condensed font-black text-2xl md:text-3xl uppercase mb-4">
                        Want to Learn More?
                    </h3>
                    <p className="text-gray-200 text-lg mb-6">
                        We'd love to talk with you more about Jesus and what it means to follow Him.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            to="/im-new-here/planning-your-visit"
                            className="bg-white text-gray-900 px-8 py-3 rounded-md font-condensed font-bold uppercase hover:bg-gray-100 transition-colors"
                        >
                            Visit This Sunday
                        </Link>
                        <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-md font-condensed font-bold uppercase hover:bg-white/10 transition-colors">
                            Talk to a Pastor
                        </button>
                    </div>
                </div>
            </article>
        </div>
    );
}