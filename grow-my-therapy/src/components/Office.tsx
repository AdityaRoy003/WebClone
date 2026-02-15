import Image from 'next/image';

export default function Office() {
    return (
        <section id="office" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-sm font-semibold text-secondary uppercase tracking-wider mb-4">Our Space</h2>
                    <h3 className="text-4xl md:text-5xl font-serif font-bold text-[#2D2D2D] mb-6">
                        A Calm Space for Healing
                    </h3>
                    <p className="text-xl text-[#6B6B6B]">
                        Your comfort and safety are my top priorities. Our Santa Monica office provides a warm,
                        private environment designed to help you feel at ease.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Office images */}
                    <div className="space-y-6">
                        <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                            <Image
                                src="/images/office-1.jpg"
                                alt="Dr. Maya Reynolds therapy office waiting area"
                                width={800}
                                height={600}
                                className="object-cover w-full h-full"
                            />
                        </div>
                        <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                            <Image
                                src="/images/office-2.jpg"
                                alt="Dr. Maya Reynolds therapy office interior"
                                width={800}
                                height={600}
                                className="object-cover w-full h-full"
                            />
                        </div>
                    </div>

                    {/* Content */}
                    <div className="space-y-6">
                        <div className="space-y-4 text-lg text-[#6B6B6B] leading-relaxed">
                            <p>
                                Located in beautiful Santa Monica, our therapy office is designed to be a sanctuary
                                from the daily grind. Natural light, ocean breeze, and calming décor create an
                                atmosphere where you can truly relax and open up.
                            </p>
                            <p>
                                Every detail has been thoughtfully considered to ensure your privacy and comfort.
                                The space is soundproofed, confidential, and equipped with everything needed for
                                both in-person and hybrid therapy sessions.
                            </p>
                        </div>

                        <div className="space-y-4 pt-4">
                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-[#2D2D2D] mb-1">Office Location</h4>
                                    <p className="text-[#6B6B6B]">123th Street 45 W, Santa Monica, CA 90401</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-[#2D2D2D] mb-1">Complete Privacy</h4>
                                    <p className="text-[#6B6B6B]">Soundproofed rooms and confidential entrance for your peace of mind</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-[#2D2D2D] mb-1">Hybrid & Virtual Sessions</h4>
                                    <p className="text-[#6B6B6B]">Flexible options for in-person or secure video therapy throughout California</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
