import Image from 'next/image';

export default function About() {
    return (
        <section id="about" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    {/* Dr. Maya Reynolds Photo */}
                    <div className="relative">
                        <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                            <Image
                                src="/images/dr-maya-reynolds.jpg"
                                alt="Dr. Maya Reynolds, Licensed Clinical Psychologist"
                                width={600}
                                height={750}
                                className="object-cover w-full h-full"
                                priority
                            />
                        </div>
                        <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-secondary/20 rounded-full blur-3xl"></div>
                    </div>

                    {/* Content */}
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <h2 className="text-sm font-semibold text-secondary uppercase tracking-wider">About Dr. Maya Reynolds</h2>
                            <h3 className="text-4xl md:text-5xl font-serif font-bold text-[#2D2D2D]">
                                Your Partner in Healing
                            </h3>
                        </div>

                        <div className="space-y-4 text-lg text-[#6B6B6B] leading-relaxed">
                            <p>
                                With over 15 years of experience in trauma-informed therapy, I specialize in helping
                                individuals navigate life's most challenging moments with compassion and evidence-based care.
                            </p>
                            <p>
                                My approach integrates EMDR, Cognitive Behavioral Therapy (CBT), Somatic Experiencing, and
                                Relational Therapy to address anxiety, relationship issues, and career transitions. I believe in creating a
                                safe, non-judgmental space where you can explore your emotions and develop lasting coping strategies.
                            </p>
                            <p>
                                Based in Santa Monica, I offer both in-person sessions at my office and
                                virtual therapy for clients throughout California. Whether you're dealing with
                                past trauma, current stress, or seeking personal growth, I'm here to support your journey.
                            </p>
                        </div>

                        <div className="pt-6 space-y-4">
                            <h4 className="text-xl font-serif font-semibold text-[#2D2D2D]">Credentials & Training</h4>
                            <ul className="space-y-2 text-[#6B6B6B]">
                                <li className="flex items-start">
                                    <svg className="w-6 h-6 text-primary mr-3 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    <span>Ph.D. & M.A. in Clinical Psychology, Columbia University</span>
                                </li>
                                <li className="flex items-start">
                                    <svg className="w-6 h-6 text-primary mr-3 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    <span>B.A. in Psychology, New York University</span>
                                </li>
                                <li className="flex items-start">
                                    <svg className="w-6 h-6 text-primary mr-3 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    <span>Licensed Clinical Psychologist (California)</span>
                                </li>
                                <li className="flex items-start">
                                    <svg className="w-6 h-6 text-primary mr-3 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    <span>Certified EMDR Therapist</span>
                                </li>
                                <li className="flex items-start">
                                    <svg className="w-6 h-6 text-primary mr-3 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    <span>Advanced Training in Somatic Experiencing</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section >
    );
}
