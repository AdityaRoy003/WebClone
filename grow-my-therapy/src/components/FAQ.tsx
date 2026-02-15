'use client';

import { useState } from 'react';

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const faqs = [
        {
            question: "How do I know if therapy is right for me?",
            answer: "Therapy can benefit anyone navigating life challenges, emotional difficulties, or seeking personal growth. If you're feeling overwhelmed, stuck, or simply want to understand yourself better, therapy provides a supportive space to explore these feelings. I offer a free 15-minute consultation to discuss your needs and determine if we're a good fit."
        },
        {
            question: "What can I expect in our first session?",
            answer: "The first session is about getting to know each other. We'll discuss what brings you to therapy, your goals, and any immediate concerns. I'll explain my approach and answer your questions. This is also your opportunity to see if you feel comfortable working with me. There's no pressure—it's a collaborative process."
        },
        {
            question: "How long does therapy typically last?",
            answer: "The duration varies based on your individual needs and goals. Some clients find relief in a few months of focused work, while others benefit from longer-term therapy. We'll regularly review your progress together and adjust our approach as needed. You're always in control of your therapeutic journey."
        },
        {
            question: "Do you accept insurance?",
            answer: "I'm an out-of-network provider, which means I don't bill insurance directly. However, I can provide you with detailed receipts (superbills) that you can submit to your insurance company for potential reimbursement. Many clients find that out-of-network therapy offers more flexibility and privacy."
        },
        {
            question: "Are virtual sessions as effective as in-person?",
            answer: "Research shows that virtual therapy can be just as effective as in-person sessions for many concerns. I use a HIPAA-compliant video platform to ensure your privacy and security. Many clients appreciate the convenience and comfort of attending sessions from home, while others prefer the in-person experience. We can discuss what works best for you."
        },
        {
            question: "What if I need to cancel or reschedule?",
            answer: "Life happens, and I understand that. I ask for 24 hours' notice for cancellations or rescheduling. This allows me to offer the time to another client who may need it. Late cancellations or no-shows may be subject to a fee, but we can discuss your specific circumstances."
        }
    ];

    return (
        <section id="faq" className="py-24 bg-gradient-to-br from-neutral-cream to-primary/5">
            <div className="max-w-4xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-semibold text-secondary uppercase tracking-wider mb-4">FAQ</h2>
                    <h3 className="text-4xl md:text-5xl font-serif font-bold text-[#2D2D2D] mb-6">
                        Common Questions
                    </h3>
                    <p className="text-xl text-[#6B6B6B]">
                        Everything you need to know about starting therapy
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl shadow-md overflow-hidden transition-all hover:shadow-lg"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full px-8 py-6 text-left flex items-center justify-between group"
                            >
                                <span className="text-lg font-semibold text-[#2D2D2D] group-hover:text-primary transition-colors pr-8">
                                    {faq.question}
                                </span>
                                <svg
                                    className={`w-6 h-6 text-primary flex-shrink-0 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            <div
                                className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-96' : 'max-h-0'
                                    }`}
                            >
                                <div className="px-8 pb-6 text-[#6B6B6B] leading-relaxed">
                                    {faq.answer}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <p className="text-lg text-[#6B6B6B] mb-6">
                        Still have questions? I'm here to help.
                    </p>
                    <a
                        href="#contact"
                        className="inline-block px-8 py-4 bg-primary text-white rounded-full text-lg font-medium hover:bg-primary-dark transition-all hover:shadow-xl"
                    >
                        Get in Touch
                    </a>
                </div>
            </div>
        </section>
    );
}
