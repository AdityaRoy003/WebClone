export default function Footer() {
    return (
        <footer id="contact" className="bg-[#2D2D2D] text-white">
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid md:grid-cols-3 gap-12 mb-12">
                    {/* Contact Info */}
                    <div className="space-y-6">
                        <h3 className="text-2xl font-serif font-bold">Dr. Maya Reynolds</h3>
                        <p className="text-gray-300">
                            Licensed Clinical Psychologist
                            <br />
                            Santa Monica, CA
                        </p>
                        <div className="space-y-3">
                            <a href="mailto:contact@drmayareynolds.com" className="flex items-center space-x-3 text-gray-300 hover:text-secondary transition-colors">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <span>contact@drmayareynolds.com</span>
                            </a>
                            <a href="tel:+13105551234" className="flex items-center space-x-3 text-gray-300 hover:text-secondary transition-colors">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                <span>(310) 555-1234</span>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-6">
                        <h4 className="text-xl font-serif font-semibold">Quick Links</h4>
                        <nav className="flex flex-col space-y-3">
                            <a href="#about" className="text-gray-300 hover:text-secondary transition-colors">About</a>
                            <a href="#services" className="text-gray-300 hover:text-secondary transition-colors">Services</a>
                            <a href="#office" className="text-gray-300 hover:text-secondary transition-colors">Our Office</a>
                            <a href="#faq" className="text-gray-300 hover:text-secondary transition-colors">FAQ</a>
                        </nav>
                    </div>

                    {/* Office Hours */}
                    <div className="space-y-6">
                        <h4 className="text-xl font-serif font-semibold">Office Hours</h4>
                        <div className="space-y-2 text-gray-300">
                            <p>Monday - Thursday: 9am - 7pm</p>
                            <p>Friday: 9am - 5pm</p>
                            <p>Saturday: 10am - 3pm</p>
                            <p>Sunday: Closed</p>
                        </div>
                        <p className="text-sm text-gray-400 pt-4">
                            Virtual sessions available throughout California
                        </p>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-gray-700">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        <p className="text-gray-400 text-sm">
                            © 2026 Dr. Maya Reynolds. All rights reserved.
                        </p>
                        <div className="flex space-x-6 text-sm text-gray-400">
                            <a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-secondary transition-colors">Terms of Service</a>
                            <a href="#" className="hover:text-secondary transition-colors">HIPAA Notice</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
