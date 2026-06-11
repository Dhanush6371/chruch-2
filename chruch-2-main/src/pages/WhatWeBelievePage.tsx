import { Link } from 'react-router-dom';
import { ArrowLeft, Book, Cross, Heart, Users2 } from 'lucide-react';

export default function WhatWeBelievePage() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <div className="relative h-[40vh] md:h-[50vh] overflow-hidden">
                <img
                    src="https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=1600"
                    alt="What We Believe"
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
                            What We Believe
                        </h1>
                        <p className="text-white/90 font-condensed text-lg md:text-xl uppercase tracking-wide">
                            Our Biblical Foundation
                        </p>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <article className="max-w-4xl mx-auto px-6 py-12 md:py-16">
                {/* Introduction */}
                <div className="mb-12 text-center">
                    <p className="text-gray-700 text-xl leading-relaxed mb-4">
                        Our beliefs are rooted in the Bible and centered on Jesus Christ. Here are the
                        core truths that guide our faith and shape our church.
                    </p>
                </div>

                {/* Core Beliefs */}
                <section className="mb-12">
                    <h2 className="font-condensed font-black text-3xl md:text-4xl uppercase text-gray-900 mb-8 border-b-4 border-gray-900 pb-2 inline-block">
                        Our Core Beliefs
                    </h2>

                    <div className="space-y-10">
                        {/* The Bible */}
                        <div className="flex items-start gap-6">
                            <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center shrink-0">
                                <Book className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="font-condensed font-black text-2xl uppercase text-gray-900 mb-3">
                                    The Bible
                                </h3>
                                <p className="text-gray-700 text-lg leading-relaxed mb-4">
                                    We believe the Bible is God's inspired Word - completely trustworthy and our
                                    ultimate authority for faith and life. It reveals God's character, His plan
                                    for humanity, and how we can know Him personally.
                                </p>
                                <p className="text-gray-600 text-base italic">
                                    "All Scripture is God-breathed and is useful for teaching, rebuking, correcting
                                    and training in righteousness." - 2 Timothy 3:16
                                </p>
                            </div>
                        </div>

                        {/* The Trinity */}
                        <div className="flex items-start gap-6">
                            <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center shrink-0">
                                <Cross className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="font-condensed font-black text-2xl uppercase text-gray-900 mb-3">
                                    The Trinity
                                </h3>
                                <p className="text-gray-700 text-lg leading-relaxed mb-4">
                                    We believe in one God who exists in three persons: Father, Son, and Holy Spirit.
                                    Each person is fully God, yet there is one God. The Father creates and sustains,
                                    Jesus redeems and saves, and the Holy Spirit empowers and guides.
                                </p>
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <ul className="space-y-2 text-gray-700">
                                        <li><strong>God the Father:</strong> Creator and sustainer of all things</li>
                                        <li><strong>Jesus Christ:</strong> Son of God, our Savior and Lord</li>
                                        <li><strong>Holy Spirit:</strong> God's presence with us, empowering and guiding</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Salvation */}
                        <div className="flex items-start gap-6">
                            <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center shrink-0">
                                <Heart className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="font-condensed font-black text-2xl uppercase text-gray-900 mb-3">
                                    Salvation by Grace
                                </h3>
                                <p className="text-gray-700 text-lg leading-relaxed mb-4">
                                    We believe salvation is a free gift from God, received through faith in Jesus Christ.
                                    We cannot earn it by good works - it comes through God's grace alone. Jesus died
                                    on the cross to pay for our sins and rose again to give us new life.
                                </p>
                                <p className="text-gray-600 text-base italic">
                                    "For it is by grace you have been saved, through faith—and this is not from
                                    yourselves, it is the gift of God." - Ephesians 2:8
                                </p>
                            </div>
                        </div>

                        {/* The Church */}
                        <div className="flex items-start gap-6">
                            <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center shrink-0">
                                <Users2 className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="font-condensed font-black text-2xl uppercase text-gray-900 mb-3">
                                    The Church
                                </h3>
                                <p className="text-gray-700 text-lg leading-relaxed mb-4">
                                    We believe the church is the body of Christ - all believers united together.
                                    The local church exists to worship God, build up believers, and reach out
                                    to the world with God's love. Every member has gifts and a role to play.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Additional Beliefs */}
                <section className="mb-12">
                    <h2 className="font-condensed font-black text-3xl md:text-4xl uppercase text-gray-900 mb-6 border-b-4 border-gray-900 pb-2 inline-block">
                        What We Also Believe
                    </h2>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="font-condensed font-bold text-xl uppercase text-gray-900 mb-3">
                                Eternal Life
                            </h3>
                            <p className="text-gray-700 text-lg leading-relaxed mb-6">
                                We believe in eternal life with God for all who trust in Jesus Christ,
                                and the reality of heaven as our ultimate home.
                            </p>

                            <h3 className="font-condensed font-bold text-xl uppercase text-gray-900 mb-3">
                                The Great Commission
                            </h3>
                            <p className="text-gray-700 text-lg leading-relaxed mb-6">
                                Jesus commands us to make disciples of all nations. We're called to share
                                the good news of Jesus both locally and globally.
                            </p>

                            <h3 className="font-condensed font-bold text-xl uppercase text-gray-900 mb-3">
                                Spiritual Gifts
                            </h3>
                            <p className="text-gray-700 text-lg leading-relaxed">
                                We believe God gives each believer spiritual gifts to serve others and
                                build up the church. Everyone has something valuable to contribute.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-condensed font-bold text-xl uppercase text-gray-900 mb-3">
                                Prayer
                            </h3>
                            <p className="text-gray-700 text-lg leading-relaxed mb-6">
                                We believe prayer is vital communication with God. He hears and answers
                                our prayers according to His will and perfect timing.
                            </p>

                            <h3 className="font-condensed font-bold text-xl uppercase text-gray-900 mb-3">
                                Baptism & Communion
                            </h3>
                            <p className="text-gray-700 text-lg leading-relaxed mb-6">
                                We practice baptism by immersion as a symbol of new life in Christ,
                                and communion as a remembrance of Jesus' sacrifice.
                            </p>

                            <h3 className="font-condensed font-bold text-xl uppercase text-gray-900 mb-3">
                                Jesus' Return
                            </h3>
                            <p className="text-gray-700 text-lg leading-relaxed">
                                We believe Jesus will return to establish His kingdom fully.
                                This gives us hope and motivation to live faithfully today.
                            </p>
                        </div>
                    </div>
                </section>

                {/* How Beliefs Shape Life */}
                <section className="mb-12">
                    <h2 className="font-condensed font-black text-3xl md:text-4xl uppercase text-gray-900 mb-6 border-b-4 border-gray-900 pb-2 inline-block">
                        How Our Beliefs Shape Our Lives
                    </h2>

                    <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-gray-900">
                        <p className="text-gray-700 text-lg leading-relaxed mb-4">
                            These beliefs aren't just intellectual concepts - they transform how we live:
                        </p>
                        <ul className="space-y-3 ml-6">
                            <li className="text-gray-700 text-lg leading-relaxed list-disc">
                                <strong className="text-gray-900">Hope:</strong> Because of Jesus, we have hope
                                for this life and eternity
                            </li>
                            <li className="text-gray-700 text-lg leading-relaxed list-disc">
                                <strong className="text-gray-900">Purpose:</strong> We know we're created for
                                relationship with God and service to others
                            </li>
                            <li className="text-gray-700 text-lg leading-relaxed list-disc">
                                <strong className="text-gray-900">Community:</strong> We're committed to loving
                                and supporting each other as family
                            </li>
                            <li className="text-gray-700 text-lg leading-relaxed list-disc">
                                <strong className="text-gray-900">Mission:</strong> We actively share God's love
                                through our words and actions
                            </li>
                        </ul>
                    </div>
                </section>

                {/* Questions Welcome */}
                <section className="mb-12">
                    <h2 className="font-condensed font-black text-3xl md:text-4xl uppercase text-gray-900 mb-6 border-b-4 border-gray-900 pb-2 inline-block">
                        Questions Are Welcome
                    </h2>

                    <p className="text-gray-700 text-lg leading-relaxed mb-6">
                        If you have questions about what we believe, we'd love to discuss them with you.
                        Faith often grows through honest questions and thoughtful conversation. Some common
                        questions people ask include:
                    </p>

                    <div className="grid md:grid-cols-2 gap-6">
                        <ul className="space-y-2 text-gray-700 text-lg">
                            <li>• How can I know if God is real?</li>
                            <li>• What does it mean to have faith?</li>
                            <li>• How do I start a relationship with God?</li>
                        </ul>
                        <ul className="space-y-2 text-gray-700 text-lg">
                            <li>• What happens when we pray?</li>
                            <li>• How can I understand the Bible better?</li>
                            <li>• What does it mean to be a Christian?</li>
                        </ul>
                    </div>
                </section>

                {/* Call to Action */}
                <div className="bg-gray-900 text-white p-8 rounded-lg text-center">
                    <h3 className="font-condensed font-black text-2xl md:text-3xl uppercase mb-4">
                        Explore Faith With Us
                    </h3>
                    <p className="text-gray-200 text-lg mb-6">
                        Whether you're just beginning to explore faith or want to grow deeper,
                        we're here to journey with you.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            to="/im-new-here/who-is-jesus"
                            className="bg-white text-gray-900 px-8 py-3 rounded-md font-condensed font-bold uppercase hover:bg-gray-100 transition-colors"
                        >
                            Learn About Jesus
                        </Link>
                        <Link
                            to="/im-new-here/planning-your-visit"
                            className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-md font-condensed font-bold uppercase hover:bg-white/10 transition-colors"
                        >
                            Visit This Sunday
                        </Link>
                    </div>
                </div>
            </article>
        </div>
    );
}