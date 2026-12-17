'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Users,
  Award,
  Wrench,
  type LucideIcon
} from 'lucide-react';
import {
  emeritusFacultyNames,
  adjunctFacultyNames,
  officeStaff,
  technicalStaff,
} from '@/data/people';
import type { StaffMember } from '@/data/types';

// --- Components ---

const StaffCard = ({ member, index }: { member: StaffMember, index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    whileHover={{ y: -5 }}
    className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col"
  >
    <div className="p-6 flex items-center gap-5 border-b border-slate-100 bg-slate-50/50">
      <div className="w-16 h-16 rounded-full bg-slate-200 flex items-center justify-center text-slate-400 shrink-0">
        <User size={32} />
      </div>
      <div>
        <h4 className="font-bold text-lg text-slate-900">{member.name}</h4>
        <p className="text-sm text-[#0369A1] font-medium">{member.title}</p>
      </div>
    </div>

    <div className="p-6 space-y-3 text-sm text-slate-600">
      <div className="flex items-center gap-3">
        <Mail size={16} className="text-slate-400" />
        <a href={`mailto:${member.email}`} className="hover:text-[#0369A1] transition-colors truncate">
          {member.email}
        </a>
      </div>
      {member.office && (
        <div className="flex items-center gap-3">
          <MapPin size={16} className="text-slate-400" />
          <span>Office: {member.office}</span>
        </div>
      )}
      {member.phone && (
        <div className="flex items-center gap-3">
          <Phone size={16} className="text-slate-400" />
          <span>{member.phone}</span>
        </div>
      )}
    </div>
  </motion.div>
);

const NameListSection = ({ title, names, icon: Icon }: { title: string, names: string[], icon: LucideIcon }) => (
  <div className="mb-20">
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="flex items-center gap-3 mb-8"
    >
      <div className="p-2 bg-blue-100 text-[#0369A1] rounded-lg">
        <Icon size={24} />
      </div>
      <h3 className="text-2xl font-bold text-slate-900">{title}</h3>
    </motion.div>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {names.map((name, idx) => (
        <motion.div
          key={name}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.02 }}
          whileHover={{ y: -2, backgroundColor: "#eff6ff" }} // blue-50
          className="p-3 rounded-lg border border-slate-200 bg-white text-slate-700 text-base font-medium text-center shadow-sm cursor-default hover:border-blue-300 hover:text-blue-700 transition-all"
        >
          {name}
        </motion.div>
      ))}
    </div>
  </div>
);

const StaffSection = ({ title, members, icon: Icon }: { title: string, members: StaffMember[], icon: LucideIcon }) => (
  <div>
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex items-center gap-3 mb-10"
    >
      <div className="p-2 bg-blue-100 text-[#0369A1] rounded-lg">
        <Icon size={24} />
      </div>
      <h3 className="text-2xl font-bold text-slate-900">{title}</h3>
    </motion.div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {members.map((staff, idx) => (
        <StaffCard key={staff.id} member={staff} index={idx} />
      ))}
    </div>
  </div>
);

// --- Main Component ---

export default function DepartmentStaff() {
  return (
    <section className="py-11 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">
            Department Staff
          </h2>
          {/* <p className="text-lg text-slate-600">
            Our emeritus and adjunct faculty, and the dedicated team supporting the department&apos;s academic and operational excellence.
          </p> */}
        </motion.div>

        {/* Emeritus & Adjuncts Lists */}
        {/* <div className="border-b border-slate-100 mb-5">
          <NameListSection
            title="Emeritus Faculty"
            names={emeritusFacultyNames}
            icon={Award}
          />
          <NameListSection
            title="Adjunct Faculty"
            names={adjunctFacultyNames}
            icon={Users}
          />
        </div> */}

        {/* Staff Cards Sections */}
        <div className="space-y-20">
          <StaffSection
            title="Office Staff"
            members={officeStaff}
            icon={Briefcase}
          />
          <StaffSection
            title="Technology Team"
            members={technicalStaff}
            icon={Wrench}
          />
        </div>

      </div>
    </section>
  );
}