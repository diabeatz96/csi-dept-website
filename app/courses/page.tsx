'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams } from 'next/navigation';
import { Search, Filter, BookOpen, X, Calendar, Map as MapIcon, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { allCourses } from '@/data/courses';
import type { Course } from '@/data/types';
import ExternalLink from '@/components/resources/external-link';

// Links shown in the banner at the top of the page
const courseResources = [
    {
        title: 'Computer Science Course Schedule',
        description: 'Search for current semester courses across CUNY using Global Search Tool',
        href: 'https://globalsearch.cuny.edu/CFGlobalSearchTool/search.jsp',
        icon: Calendar,
    },
    {
        title: 'Sample Degree Milestone Map',
        description: 'A sample roadmap for Computer Science students at CSI',
        href: 'https://csi-cs-department.gitbook.io/cs-internship-handbook/college-of-staten-island-computer-science-department/college-of-staten-island-computer-science-department',
        icon: MapIcon,
    },
];

// Muted pastels, one per level, each with a slightly darker border of the same hue
// (cards use dark text, which passes WCAG AA contrast on all of these)
const levelColors: Record<string, string> = {
    "100": "bg-[#F2EADB] border-[#E2D4BA]", // sand
    "200": "bg-[#E4EBDF] border-[#CBD8C2]", // sage
    "300": "bg-[#E1E9F0] border-[#C7D5E2]", // mist blue
    "400": "bg-[#E8E4EF] border-[#D2CBDF]", // lavender grey
    "700": "bg-[#F0E2E2] border-[#DEC6C6]", // dusty rose
    // ISI is a separate subject track, so it stays neutral rather than joining the ladder
    "ISI": "bg-[#ECEBE9] border-[#D6D3D1]", // warm grey
};

const levelKey = [
    { label: 'Undergraduate', range: '100–400' },
    { label: 'Graduate', range: '700' },
];

// The tabs above the course grid. `as const` keeps the exact strings, so MainFilter below
// is the type 'all' | 'undergraduate' | 'graduate' | 'student project'.
const mainFilters = ['all', 'undergraduate', 'graduate', 'student project'] as const;
type MainFilter = (typeof mainFilters)[number];

// Which level pills each tab shows
const undergradLevels = ['100', '200', '300', '400', 'ISI'];
const gradLevels = ['700'];
const levelsByFilter: Record<MainFilter, string[]> = {
    'all': [...undergradLevels, ...gradLevels],
    'undergraduate': undergradLevels,
    'graduate': gradLevels,
    'student project': [], // This tab hides the pills
};

// --- Components ---

// Labels which course levels are undergraduate vs graduate, since cards don't carry that label
const CourseLevelKey = () => (
    <dl aria-label="Course level key" className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
        {levelKey.map((group) => (
            <div key={group.label} className="flex items-center gap-2">
                <dt className="font-bold text-slate-800">{group.label}</dt>
                <dd>{group.range}</dd>
            </div>
        ))}
    </dl>
);

const CourseCard = ({ course, isProjectMode }: { course: Course, isProjectMode: boolean }) => {

    const targetLink = (isProjectMode && course.projectHref) ? course.projectHref : course.href;

    const getColor = () => levelColors[course.level] ?? "bg-slate-100 border-slate-200";

    return (
        <Link
            href={targetLink}
            target="_blank"
            rel="noopener noreferrer"
            className="block h-full rounded-xl focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
            <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className={`group flex h-full min-h-44 cursor-pointer flex-col items-center gap-2 rounded-xl border p-5 text-center shadow-sm transition-shadow duration-300 hover:shadow-lg ${getColor()}`}
            >
                {/* Line 1: course number */}
                <span className="text-3xl font-extrabold tracking-wide text-slate-900">
                    {course.code}
                </span>

                {/* Middle: course title */}
                <h4 className="my-auto text-lg font-semibold leading-snug text-slate-700">
                    {course.title}
                </h4>
            </motion.div>
        </Link>
    );
};

const FilterPill = ({ label, isActive, onClick }: { label: string, isActive: boolean, onClick: () => void }) => (
    <button
        onClick={onClick}
        aria-pressed={isActive}
        className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 whitespace-nowrap flex items-center gap-2 border focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${isActive
            ? 'bg-slate-900 text-white border-slate-900 shadow-sm shadow-slate-900/20'
            : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
            }`}
    >
        {isActive && <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" aria-hidden="true" />}
        {label}
    </button>
);

// --- 3. Main Page ---

function CoursesPageContent() {
    const searchParams = useSearchParams();

    // Read filter from URL parameter
    const filterParam = searchParams.get('filter');
    const urlFilter = (filterParam === 'undergraduate' || filterParam === 'graduate') ? filterParam : null;

    // State
    const [mainFilter, setMainFilter] = useState<MainFilter>(urlFilter ?? 'all');
    const [subFilter, setSubFilter] = useState<string>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [isScrolled, setIsScrolled] = useState(false);

    // Switch tabs, and clear the level pill if the new tab doesn't show it
    const selectMainFilter = (filter: MainFilter) => {
        setMainFilter(filter);
        if (!levelsByFilter[filter].includes(subFilter)) setSubFilter('all');
    };

    // Switch tabs when the URL's ?filter= changes while the page is open. Comparing with the
    // previous value during render is React's recommended alternative to setting state in an effect.
    const [prevUrlFilter, setPrevUrlFilter] = useState(urlFilter);
    if (urlFilter !== prevUrlFilter) {
        setPrevUrlFilter(urlFilter);
        if (urlFilter) selectMainFilter(urlFilter);
    }

    // Handle Scroll for Sticky Shadow
    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Filter Logic
    const filteredCourses = useMemo(() => {
        return allCourses.filter(course => {
            // 1. Main Category 
            if (mainFilter === 'student project') {
            if (!course.isStudentProject) return false;
            } else if (mainFilter !== 'all' && course.type !== mainFilter) {
            return false;
            }
            // 2. Sub Category
            if (subFilter !== 'all' && course.level !== subFilter) return false;

            // 3. Search
            if (searchQuery) {
                const query = searchQuery.toLowerCase();
                const matchesCode = course.code.toLowerCase().includes(query);
                const matchesTitle = course.title.toLowerCase().includes(query);
                return matchesCode || matchesTitle;
            }

            return true;
        });
    }, [mainFilter, subFilter, searchQuery]);

    return (
        <div className="min-h-screen bg-slate-50/50 font-sans text-slate-900 ">
            {/* Visually hidden H1 for accessibility */}
            <h1 className="sr-only">Computer Science Course Catalog - CSI</h1>

            {/* --- Course Resources: compact banner in the CSI logo blue (dark text, since white fails contrast on it) --- */}
            <section aria-labelledby="course-resources-heading" className="bg-[#8AC2EB] pb-6 pt-24">
                <div className="mx-auto max-w-7xl px-6">
                    <h2
                        id="course-resources-heading"
                        className="mb-4 flex items-center justify-center gap-2 text-xl font-bold text-slate-900 md:text-2xl"
                    >
                        <BookOpen size={22} aria-hidden="true" />
                        Course Resources
                    </h2>

                    <ul className="grid gap-3 md:grid-cols-2">
                        {courseResources.map(({ title, description, href, icon: Icon }) => (
                            <li key={href}>
                                <ExternalLink
                                    href={href}
                                    className="group flex h-full items-center gap-4 rounded-xl bg-white px-5 py-4 shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                                >
                                    <span className="shrink-0 rounded-lg bg-[#8AC2EB]/25 p-2.5 text-[#0369A1]">
                                        <Icon size={22} aria-hidden="true" />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block font-bold text-slate-900 transition-colors group-hover:text-[#0369A1]">
                                            {title}
                                        </span>
                                        <span className="block text-sm text-slate-600">{description}</span>
                                    </span>
                                    <ArrowUpRight
                                        size={18}
                                        aria-hidden="true"
                                        className="shrink-0 text-slate-400 transition-colors group-hover:text-[#0369A1]"
                                    />
                                </ExternalLink>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* --- Sticky Header Section --- */}
            {/* Sticks just below the fixed navbar: --nav-h is the navbar height (set in navbar-edu.tsx); the navbar is 8px shorter once scrolled */}
            <div className={`sticky top-[calc(var(--nav-h,64px)-8px)] z-40 bg-white/90 backdrop-blur-xl transition-all duration-300 border-b border-slate-200 ${isScrolled ? 'shadow-sm py-4' : 'py-6'}`}>
                <div className="max-w-[1600px] mx-auto px-6">

                    <div className="flex flex-col gap-5">

                        {/* Top Row: Main Filters & Search */}
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">

                            <div className="flex items-center gap-4">
                        
                                {/* Main Filter Tabs */}
                                <div className="flex p-1.5 bg-slate-100 rounded-xl w-fit border border-slate-200" role="group" aria-label="Filter courses by program type">
                                    {mainFilters.map((filter) => (
                                        <button
                                            key={filter}
                                            onClick={() => selectMainFilter(filter)}
                                            aria-pressed={mainFilter === filter}
                                            className={`px-5 py-2 rounded-lg text-medium font-bold capitalize transition-all duration-300 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${mainFilter === filter
                                                ? 'bg-white text-slate-900 shadow-sm ring-1 ring-black/5'
                                                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
                                                }`}
                                        >
                                            {filter}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Search Bar */}
                            <div className="relative w-full lg:w-96 group">
                                <label htmlFor="course-search" className="sr-only">
                                    Search courses by code or name
                                </label>
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0369A1] transition-colors">
                                    <Search size={18} aria-hidden="true" />
                                </div>
                                <input
                                    id="course-search"
                                    type="text"
                                    placeholder="Search by code or name..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    autoComplete="off"
                                    aria-describedby="search-results-count"
                                    className="w-full pl-11 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0369A1]/20 focus:border-[#0369A1] transition-all shadow-inner"
                                />
                                {searchQuery && (
                                    <button
                                        onClick={() => setSearchQuery('')}
                                        aria-label="Clear search"
                                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 min-w-11 min-h-11 flex items-center justify-center rounded-full hover:bg-slate-200 text-slate-400 transition-colors focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                                    >
                                        <X size={16} aria-hidden="true" />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Bottom Row: Dynamic Sub-Filters (Level/Dept) on the left, color key on the right */}
                        <motion.div
                            layout
                            className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between"
                        >
                            {mainFilter !== 'student project' && (
                                <div className="min-w-0 overflow-x-auto pb-1 no-scrollbar">
                                    <div className="flex flex-nowrap items-center gap-3">
                                        <span className="text-xs font-extrabold text-slate-400 uppercase tracking-widest mr-2 flex items-center gap-1 shrink-0 py-1">
                                            <Filter size={12} aria-hidden="true" /> Section:
                                        </span>

                                        <FilterPill
                                            label="View All"
                                            isActive={subFilter === 'all'}
                                            onClick={() => setSubFilter('all')}
                                        />

                                        <div className="w-px h-6 bg-slate-200 mx-1 shrink-0"></div>

                                        {levelsByFilter[mainFilter].map((lvl) => (
                                            <FilterPill
                                                key={lvl}
                                                label={lvl === 'ISI' ? 'ISI Courses' : `${lvl} Level`}
                                                isActive={subFilter === lvl}
                                                onClick={() => setSubFilter(lvl)}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* ml-auto keeps the key on the right when the Student Project tab hides the pills */}
                            <div className="lg:ml-auto">
                                <CourseLevelKey />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* --- Course Grid Section --- */}
            <div className="max-w-[1600px] mx-auto px-6 py-12">

                {/* Explains the Student Project tab (only shown while that tab is selected) */}
                {mainFilter === 'student project' && (
                    <div className="mx-auto mb-8 max-w-3xl rounded-xl border border-slate-200 bg-white p-5 text-center shadow-sm">
                        <h2 className="mb-1.5 text-xl font-bold text-slate-900">Student Projects</h2>
                        <p className="text-base leading-relaxed text-slate-700">
                            Students build projects in many of our courses. Select a course below to see a
                            showcase of projects made in that course. The project list opens on a separate website.
                        </p>
                    </div>
                )}

                {/* Results Header */}
                <div className="mb-8 flex items-center justify-between">
                    <div className="flex items-center gap-2" aria-live="polite" aria-atomic="true" id="search-results-count">
                        <span className="font-bold text-slate-700">
                            {filteredCourses.length}
                            <span className="font-normal text-slate-500 ml-1">courses available</span>
                        </span>
                    </div>
                </div>

                {filteredCourses.length > 0 ? (
                    <motion.div
                        layout
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6"
                    >
                        <AnimatePresence mode='popLayout'>
                            {filteredCourses.map((course) => (
                                <CourseCard 
                                    key={course.code} 
                                    course={course} 
                                    isProjectMode={mainFilter === 'student project'} 
                                />
                            ))}
                        </AnimatePresence>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="py-16 text-center flex flex-col items-center justify-center"
                    >
                        <div className="inline-flex p-6 bg-slate-100 rounded-full mb-6 text-slate-300 shadow-inner">
                            <BookOpen size={64} strokeWidth={1.5} />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">No courses found</h3>
                        <p className="text-slate-500 max-w-md mx-auto">
                            We couldn&apos;t find any courses matching &ldquo;{searchQuery}&rdquo; in the {subFilter === 'all' ? 'current catalog' : `${subFilter} section`}.
                        </p>
                        <button
                            onClick={() => { setSearchQuery(''); setSubFilter('all'); setMainFilter('all'); }}
                            className="mt-6 text-[#0369A1] font-bold hover:underline"
                        >
                            Clear all filters
                        </button>
                    </motion.div>
                )}

            </div>
        </div>
    );
}

export default function CoursesPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-slate-50/50 flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-flex p-6 bg-slate-100 rounded-full mb-6 text-slate-300">
                        <BookOpen size={64} strokeWidth={1.5} />
                    </div>
                    <p className="text-slate-600">Loading courses...</p>
                </div>
            </div>
        }>
            <CoursesPageContent />
        </Suspense>
    );
}