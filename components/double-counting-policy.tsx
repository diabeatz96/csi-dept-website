'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, CheckCircle2, GraduationCap } from 'lucide-react';
import { doubleCountingPolicy } from '@/data/programs';

// Graduate page version of the policy; the Undergraduate page uses components/undergraduate/double-counting.tsx
export default function DoubleCountingPolicy() {
    const criteria = doubleCountingPolicy.criteria.map((text, index) => ({ number: index + 1, text }));

    return (
        <section className="py-24 bg-white">
            <div className="max-w-8xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto"
                >
                    {/* Header */}
                    <div className="mb-12 text-center">
                        <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
                            <GraduationCap size={14} />
                            <span>BS/MS Accelerated Program</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                            Computer Science Graduate Course<br />
                            <span className="text-[#0369A1]">Double-Counting Policy</span>
                        </h2>
                    </div>

                    {/* Main Content Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="bg-slate-50 rounded-3xl p-8 md:p-12 shadow-lg border border-slate-200"
                    >
                        {/* PDF Link */}
                        <div className="mb-8 pb-8 border-b border-slate-200">
                            <a
                                href={doubleCountingPolicy.flyerHref}
                                className="inline-flex items-center gap-3 px-6 py-3 bg-[#0369A1] text-white rounded-lg font-semibold hover:bg-blue-800 transition-colors shadow-md hover:shadow-lg"
                            >
                                <FileText size={20} />
                                Open PDF Flyer
                                <Download size={18} />
                            </a>
                        </div>

                        {/* Policy Description */}
                        <div className="mb-10">
                            <p className="text-lg text-slate-700 leading-relaxed mb-6">
                                {doubleCountingPolicy.description}
                            </p>
                        </div>

                        {/* Criteria Section */}
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-[#0369A1] rounded-lg">
                                    <CheckCircle2 size={24} className="text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900">Criteria:</h3>
                            </div>

                            <div className="space-y-4">
                                {criteria.map((item, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: 0.3 + (index * 0.1) }}
                                        className="flex gap-4 p-4 bg-white rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all"
                                    >
                                        <div className="flex-shrink-0 w-8 h-8 bg-[#0369A1] text-white rounded-full flex items-center justify-center font-bold text-sm">
                                            {item.number}
                                        </div>
                                        <p className="text-slate-700 leading-relaxed pt-1">{item.text}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}

