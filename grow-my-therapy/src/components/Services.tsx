export default function Services() {
    const services = [
        {
            title: "Anxiety & Stress Management",
            description: "Learn evidence-based techniques to manage overwhelming thoughts, reduce physical symptoms of anxiety, and develop healthy coping strategies. We work together to identify triggers and create a personalized toolkit for finding calm in daily life.",
            gradient: "from-[#2C5F4F]/10 to-[#4A8B7A]/5",
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
            ),
        },
        {
            title: "Relationship & Communication Therapy",
            description: "Navigate relationship challenges, improve communication patterns, and build deeper connections with partners, family, and friends. By exploring underlying dynamics and attachment styles, we can break old cycles and foster more fulfilling, authentic relationships.",
            gradient: "from-[#D4A574]/10 to-[#E8C9A0]/5",
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
            ),
        },
        {
            title: "Career Transitions & Life Changes",
            description: "Find clarity and confidence during major life transitions, career changes, or identity shifts. We'll work to identify your core values and strengths, helping you navigate uncertainty and move forward with purpose and resilience.",
            gradient: "from-[#8B7E74]/10 to-[#A89D93]/5",
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
            ),
        },
    ];

    return (
        <section id="services" className="py-24 bg-gradient-to-br from-[#FAF7F2] to-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-sm font-semibold text-[#D4A574] uppercase tracking-wider mb-4">Services</h2>
                    <h3 className="text-4xl md:text-5xl font-serif font-bold text-[#2D2D2D] mb-6">
                        How I Can Help You
                    </h3>
                    <p className="text-xl text-[#6B6B6B]">
                        Specialized therapy services tailored to your unique needs and goals
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border border-[#2C5F4F]/10 overflow-hidden"
                        >
                            {/* Gradient background */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity`}></div>

                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-[#2C5F4F]/10 rounded-xl flex items-center justify-center text-[#2C5F4F] mb-6 group-hover:bg-[#2C5F4F] group-hover:text-white transition-all group-hover:scale-110">
                                    {service.icon}
                                </div>

                                <h4 className="text-2xl font-serif font-semibold text-[#2D2D2D] mb-4">
                                    {service.title}
                                </h4>

                                <p className="text-[#6B6B6B] leading-relaxed">
                                    {service.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <p className="text-lg text-[#6B6B6B] mb-6">
                        All services available in-person at our Santa Monica office or via secure video sessions
                    </p>
                    <a
                        href="#contact"
                        className="inline-block px-8 py-4 bg-[#2C5F4F] text-white rounded-full text-lg font-medium hover:bg-[#1F4438] transition-all hover:shadow-xl shadow-lg"
                    >
                        Book Your First Session
                    </a>
                </div>
            </div>
        </section>
    );
}
