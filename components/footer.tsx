'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
    Mail,
    Phone,
    Printer,
    MapPin,
    Facebook,
    Linkedin,
    ExternalLink
} from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        quickLinks: [
            { name: 'Tutoring', href: '/resources#tutoring', external: false },
            { name: 'Internship Prep Book', href: 'https://csi-cs-department.gitbook.io/cs-internship-handbook', external: true },
            { name: 'Academic Calendar', href: 'https://www.csi.cuny.edu/academics-and-research/academic-calendars-and-final-examination-schedule', external: true },
            { name: 'IT Help Desk', href: 'https://www.csi.cuny.edu/online-resources/office-information-technology-services/help-and-support', external: true },
        ],
    };

    return (
        <footer className="bg-slate-900 text-white border-t border-slate-800" role="contentinfo" aria-label="Site footer">
            <div className="max-w-[1600px] mx-auto px-4 md:px-6 py-8 md:py-10">
                {/* Shrinks to the width of the three columns and centers on large screens, so the bottom bar matches it */}
                <div className="lg:w-fit lg:mx-auto">
                    {/* Main Footer Content */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[auto_auto_auto] gap-8 md:gap-12 lg:gap-x-12 xl:gap-x-32 2xl:gap-x-40 mb-8">
                        {/* Brand Column */}
                        <div className="sm:col-span-2 lg:col-span-1">
                            <Link href="/" className="inline-flex items-center gap-4 md:gap-5">
                                <Image src="/cunycsiwhite.png" alt="" width={64} height={82} className="w-14 h-auto md:w-16 object-contain" aria-hidden="true" />
                                <div className="flex flex-col gap-1">
                                    <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-slate-400">
                                        Department of
                                    </span>
                                    <span className="text-2xl md:text-3xl font-bold leading-none text-white">
                                        Computer Science
                                    </span>
                                    <span className="text-sm md:text-base text-slate-300">
                                        College of Staten Island, CUNY
                                    </span>
                                </div>
                            </Link>
                        </div>

                        {/* Contact Column */}
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">
                                Contact
                            </h3>
                            <address className="space-y-1 md:space-y-2 not-italic">
                                <div className="flex items-center gap-2 md:gap-3 text-xs md:text-sm text-slate-300">
                                    <MapPin size={14} className="text-[#0369A1] shrink-0" aria-hidden="true" />
                                    <a
                                        href="https://www.google.com/maps/search/?api=1&query=College+of+Staten+Island%2C+2800+Victory+Blvd%2C+Staten+Island%2C+NY+10314"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="hover:text-[#0369A1] transition-colors min-h-6 flex items-center"
                                        aria-label="2800 Victory Blvd, Staten Island, NY 10314, Room 1N-215: view on Google Maps (opens in new tab)"
                                    >
                                        2800 Victory Blvd, Staten Island, NY 10314, Room 1N-215
                                    </a>
                                </div>
                                <div className="flex items-center gap-2 md:gap-3 text-xs md:text-sm text-slate-300">
                                    <Phone size={14} className="text-[#0369A1] shrink-0" aria-hidden="true" />
                                    <a href="tel:+17189822850" className="hover:text-[#0369A1] transition-colors min-h-6 flex items-center" aria-label="Call us at (718) 982-2850">
                                        (718) 982-2850
                                    </a>
                                </div>
                                <div className="flex items-center gap-2 md:gap-3 text-xs md:text-sm text-slate-300">
                                    <Printer size={14} className="text-[#0369A1] shrink-0" aria-hidden="true" />
                                    <span className="min-h-6 flex items-center">Fax: (718) 982-2856</span>
                                </div>
                                <div className="flex items-center gap-2 md:gap-3 text-xs md:text-sm text-slate-300">
                                    <Mail size={14} className="text-[#0369A1] shrink-0" aria-hidden="true" />
                                    <a href="mailto:laurie.guido@csi.cuny.edu" className="hover:text-[#0369A1] transition-colors min-h-6 flex items-center" aria-label="Email us at laurie.guido@csi.cuny.edu">
                                        laurie.guido@csi.cuny.edu
                                    </a>
                                </div>
                            </address>
                        </div>

                        {/* Quick Links Column */}
                        <nav aria-label="Quick links">
                            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">
                                Quick Links
                            </h3>
                            <ul className="space-y-3">
                                {footerLinks.quickLinks.map((link) => (
                                    <li key={link.name}>
                                        {link.external ? (
                                            <a
                                                href={link.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-slate-300 hover:text-[#0369A1] transition-colors text-sm flex items-center gap-2 group"
                                                aria-label={`${link.name} (opens in new tab)`}
                                            >
                                                {link.name}
                                                <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                                            </a>
                                        ) : (
                                            <Link
                                                href={link.href}
                                                className="text-slate-300 hover:text-[#0369A1] transition-colors text-sm flex items-center gap-2 group"
                                            >
                                                {link.name}
                                            </Link>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-slate-800 pt-6 md:pt-8">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                            {/* Copyright */}
                            <div className="text-xs md:text-sm text-slate-400 text-center md:text-left">
                                <p>© {currentYear} College of Staten Island, CUNY. All rights reserved.</p>
                                <p className="mt-1">Website redesigned by Jay Chen</p>
                            </div>

                            {/* Social Links */}
                            <div className="flex items-center gap-4" aria-label="Social media and external links">
                                <a
                                    href="https://www.facebook.com/computerscienceatcsi/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-11 h-11 rounded-full bg-slate-800 hover:bg-[#0369A1] flex items-center justify-center text-slate-300 hover:text-white transition-all duration-300 group"
                                    aria-label="Visit our Facebook page (opens in new tab)"
                                >
                                    <Facebook size={18} className="group-hover:scale-110 transition-transform" aria-hidden="true" />
                                </a>
                                <a
                                    href="https://www.linkedin.com/school/collegeofstatenisland/posts/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-11 h-11 rounded-full bg-slate-800 hover:bg-[#0369A1] flex items-center justify-center text-slate-300 hover:text-white transition-all duration-300 group"
                                    aria-label="Visit our LinkedIn page (opens in new tab)"
                                >
                                    <Linkedin size={18} className="group-hover:scale-110 transition-transform" aria-hidden="true" />
                                </a>
                                <a
                                    href="https://www.csi.cuny.edu"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-slate-400 hover:text-[#0369A1] text-xs md:text-sm font-bold uppercase tracking-widest transition-colors flex items-center gap-2 min-h-11"
                                    aria-label="Visit CSI main website (opens in new tab)"
                                >
                                    Visit CSI <ExternalLink size={14} aria-hidden="true" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}