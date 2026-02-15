export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Animated gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#FAF7F2] via-[#E8F5E9] to-[#F5E6D3]"></div>

            {/* Decorative circles */}
            <div className="absolute top-20 right-10 w-72 h-72 bg-[#2C5F4F]/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#D4A574]/10 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#8B7E74]/5 rounded-full blur-3xl"></div>

            <div className="relative max-w-7xl mx-auto px-6 py-20 text-center z-10">
                <div className="max-w-4xl mx-auto space-y-8">
                    {/* Badge */}
                    <div className="inline-flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border border-[#2C5F4F]/10">
                        <span className="text-sm font-medium text-[#2C5F4F]">Licensed Clinical Psychologist • Santa Monica, CA</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-serif font-bold text-[#2D2D2D] leading-tight">
                        Trauma-Informed Therapy
                        <span className="block text-[#2C5F4F] mt-2">in Santa Monica</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-[#6B6B6B] max-w-3xl mx-auto leading-relaxed">
                        Specialized counseling for anxiety, relationships, and life transitions.
                        Find healing and growth with a dedicated psychologist in Los Angeles.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
                        <a
                            href="#contact"
                            className="px-8 py-4 bg-[#2C5F4F] text-white rounded-full text-lg font-medium hover:bg-[#1F4438] transition-all hover:shadow-xl hover:scale-105 shadow-lg"
                        >
                            Schedule a Free Consultation
                        </a>
                        <a
                            href="#about"
                            className="px-8 py-4 bg-white border-2 border-[#2C5F4F] text-[#2C5F4F] rounded-full text-lg font-medium hover:bg-[#2C5F4F] hover:text-white transition-all shadow-md"
                        >
                            Learn More About Me
                        </a>
                    </div>

                    <div className="pt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-[#2C5F4F]/10">
                            <div className="text-4xl font-serif font-bold text-[#2C5F4F]">15+</div>
                            <div className="text-[#6B6B6B] mt-2">Years Experience</div>
                        </div>
                        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-[#2C5F4F]/10">
                            <div className="text-4xl font-serif font-bold text-[#2C5F4F]">500+</div>
                            <div className="text-[#6B6B6B] mt-2">Clients Helped</div>
                        </div>
                        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-[#2C5F4F]/10">
                            <div className="text-4xl font-serif font-bold text-[#2C5F4F]">90401</div>
                            <div className="text-[#6B6B6B] mt-2">In-Person & Virtual</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom wave */}
            <div className="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                    <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" fill="white" />
                </svg>
            </div>
        </section>
    );
}
