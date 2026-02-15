'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#2C5F4F]/10">
            <div className="max-w-7xl mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    <Link href="/" className="flex items-center space-x-2">
                        <span className="text-2xl font-serif font-bold text-[#2C5F4F]">Dr. Maya Reynolds</span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="#about" className="text-[#2D2D2D] hover:text-[#2C5F4F] transition-colors">
                            About
                        </Link>
                        <Link href="#services" className="text-[#2D2D2D] hover:text-[#2C5F4F] transition-colors">
                            Services
                        </Link>
                        <Link href="#office" className="text-[#2D2D2D] hover:text-[#2C5F4F] transition-colors">
                            Our Office
                        </Link>
                        <Link href="#faq" className="text-[#2D2D2D] hover:text-[#2C5F4F] transition-colors">
                            FAQ
                        </Link>
                        <Link
                            href="#contact"
                            className="px-6 py-2.5 bg-[#2C5F4F] text-white rounded-full hover:bg-[#1F4438] transition-all hover:shadow-lg"
                        >
                            Book Consultation
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden p-2 text-[#2C5F4F] hover:bg-[#2C5F4F]/5 rounded-lg transition-colors"
                        aria-label="Toggle menu"
                    >
                        {isOpen ? (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={`md:hidden absolute top-full left-0 w-full bg-[#FAF7F2] border-b border-[#2C5F4F]/10 shadow-lg transition-all duration-300 ease-in-out ${isOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                    }`}
            >
                <div className="flex flex-col p-6 space-y-4">
                    <Link
                        href="#about"
                        onClick={() => setIsOpen(false)}
                        className="text-lg text-[#2D2D2D] hover:text-[#2C5F4F] font-medium py-2 border-b border-[#2C5F4F]/5"
                    >
                        About
                    </Link>
                    <Link
                        href="#services"
                        onClick={() => setIsOpen(false)}
                        className="text-lg text-[#2D2D2D] hover:text-[#2C5F4F] font-medium py-2 border-b border-[#2C5F4F]/5"
                    >
                        Services
                    </Link>
                    <Link
                        href="#office"
                        onClick={() => setIsOpen(false)}
                        className="text-lg text-[#2D2D2D] hover:text-[#2C5F4F] font-medium py-2 border-b border-[#2C5F4F]/5"
                    >
                        Our Office
                    </Link>
                    <Link
                        href="#faq"
                        onClick={() => setIsOpen(false)}
                        className="text-lg text-[#2D2D2D] hover:text-[#2C5F4F] font-medium py-2 border-b border-[#2C5F4F]/5"
                    >
                        FAQ
                    </Link>
                    <div className="pt-4">
                        <Link
                            href="#contact"
                            onClick={() => setIsOpen(false)}
                            className="block w-full text-center px-6 py-3 bg-[#2C5F4F] text-white rounded-full hover:bg-[#1F4438] transition-all shadow-md text-lg font-medium"
                        >
                            Book Consultation
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
