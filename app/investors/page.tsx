'use client'

import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, TrendingUp, FileText, DollarSign } from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { PageWrapper, ScrollReveal } from '@/components/animations'
import * as React from 'react'

export default function Investors() {
  const [activeTab, setActiveTab] = React.useState('financial')

  const tabs = [
    { id: 'financial', label: 'Financial Results' },
    { id: 'reports', label: 'Annual Reports' },
    { id: 'policies', label: 'Policies' },
    { id: 'documents', label: 'Offer Documents' },
  ]

  const financialData = [
    { year: '2024', revenue: '₹125 Cr', growth: '+28%', margin: '18.5%' },
    { year: '2023', revenue: '₹98 Cr', growth: '+22%', margin: '16.2%' },
    { year: '2022', revenue: '₹80 Cr', growth: '+35%', margin: '14.8%' },
  ]

  const documents = {
    financial: [
      { name: 'Q4 2024 Results', date: 'Jan 2024', size: '2.4 MB', icon: TrendingUp },
      { name: 'Financial Statements 2023', date: 'Apr 2023', size: '3.1 MB', icon: FileText },
      { name: 'Audit Report 2023', date: 'May 2023', size: '1.8 MB', icon: FileText },
    ],
    reports: [
      { name: 'Annual Report 2023', date: 'Jun 2023', size: '5.2 MB', icon: FileText },
      { name: 'Sustainability Report 2023', date: 'Jul 2023', size: '2.9 MB', icon: FileText },
      { name: 'Corporate Governance Report 2023', date: 'Aug 2023', size: '1.5 MB', icon: FileText },
    ],
    policies: [
      { name: 'Dividend Policy', date: 'Jan 2023', size: '0.8 MB', icon: DollarSign },
      { name: 'Code of Conduct', date: 'Feb 2023', size: '1.2 MB', icon: FileText },
      { name: 'Related Party Transaction Policy', date: 'Mar 2023', size: '0.9 MB', icon: FileText },
    ],
    documents: [
      { name: 'DRHP (Draft Red Herring Prospectus)', date: 'Sep 2023', size: '8.5 MB', icon: FileText },
      { name: 'Prospectus', date: 'Oct 2023', size: '7.2 MB', icon: FileText },
      { name: 'Subsidiary Financials', date: 'Nov 2023', size: '2.1 MB', icon: FileText },
    ],
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <>
      <Navbar />
      <PageWrapper>
        {/* Hero Section */}
        <section className="pt-24 pb-16 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Investor Relations
                </span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Financial information, governance, and corporate documents for our investors
              </p>
            </motion.div>
          </div>
        </section>

        {/* Financial Highlights */}
        <section className="py-20 bg-slate-900 border-b border-blue-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Financial Highlights
                </span>
              </h2>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-8">
              {financialData.map((data, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.1}>
                  <motion.div
                    className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-blue-500/20 rounded-xl p-8 hover:border-cyan-400/50"
                    whileHover={{ y: -5 }}
                  >
                    <p className="text-cyan-400 font-semibold text-lg mb-4">{data.year}</p>
                    <div className="space-y-4">
                      <div>
                        <p className="text-gray-400 text-sm mb-1">Revenue</p>
                        <p className="text-3xl font-bold text-white">{data.revenue}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm mb-1">YoY Growth</p>
                        <p className="text-2xl font-bold text-green-400">{data.growth}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm mb-1">Operating Margin</p>
                        <p className="text-2xl font-bold text-cyan-400">{data.margin}</p>
                      </div>
                    </div>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Tab Navigation */}
        <section className="py-20 bg-slate-950 border-b border-blue-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Tabs */}
            <motion.div
              className="flex flex-wrap gap-2 mb-8 justify-center"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {tabs.map((tab) => (
                <motion.button
                  key={tab.id}
                  variants={itemVariants}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-2 rounded-lg font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
                      : 'bg-slate-800/50 text-gray-300 hover:bg-slate-800'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {tab.label}
                </motion.button>
              ))}
            </motion.div>

            {/* Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
              >
                {documents[activeTab as keyof typeof documents]?.map((doc, idx) => {
                  const Icon = doc.icon
                  return (
                    <motion.div
                      key={idx}
                      variants={itemVariants}
                      className="bg-slate-800/50 backdrop-blur border border-blue-500/20 rounded-lg p-6 hover:border-cyan-400/50"
                      whileHover={{ y: -5 }}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <Icon className="w-10 h-10 text-cyan-400" />
                        <motion.button
                          className="p-2 rounded-lg bg-slate-700/30 hover:bg-slate-700/50 text-cyan-400"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Download className="w-5 h-5" />
                        </motion.button>
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-2">{doc.name}</h3>
                      <div className="flex items-center justify-between text-sm text-gray-400">
                        <span>{doc.date}</span>
                        <span>{doc.size}</span>
                      </div>
                    </motion.div>
                  )
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* Key Metrics */}
        <section className="py-20 bg-slate-900 border-b border-blue-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Key Performance Indicators
                </span>
              </h2>
            </ScrollReveal>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                { label: 'Market Cap', value: '₹500 Cr' },
                { label: 'EBITDA Margin', value: '22%' },
                { label: 'Return on Equity', value: '18.5%' },
                { label: 'Debt-to-Equity', value: '0.45' },
              ].map((metric, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.1}>
                  <motion.div
                    className="bg-slate-800/50 backdrop-blur border border-blue-500/20 rounded-lg p-6 text-center hover:border-cyan-400/50"
                    whileHover={{ y: -5 }}
                  >
                    <p className="text-gray-400 text-sm mb-2">{metric.label}</p>
                    <motion.p
                      className="text-3xl font-bold text-cyan-400"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                    >
                      {metric.value}
                    </motion.p>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Governance */}
        <section className="py-20 bg-slate-950 border-b border-blue-500/20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Corporate Governance
                </span>
              </h2>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: 'Board of Directors',
                  items: ['7 Board Members', '3 Independent Directors', 'Industry Veterans', 'Regular Audits'],
                },
                {
                  title: 'Compliance',
                  items: ['ISO 9001 Certified', 'FSSAI Approved', 'Tax Compliant', 'Annual Audits'],
                },
                {
                  title: 'Investor Protection',
                  items: ['Transparent Reporting', 'Regulatory Compliance', 'Dividend Policy', 'Buyback Program'],
                },
                {
                  title: 'ESG Initiatives',
                  items: ['Carbon Neutral by 2030', 'Employee Wellness', 'Community Programs', 'Green Logistics'],
                },
              ].map((section, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.1}>
                  <motion.div
                    className="bg-slate-800/50 backdrop-blur border border-blue-500/20 rounded-lg p-6 hover:border-cyan-400/50"
                    whileHover={{ x: 5 }}
                  >
                    <h3 className="text-xl font-bold text-cyan-400 mb-4">{section.title}</h3>
                    <ul className="space-y-2">
                      {section.items.map((item, iidx) => (
                        <li key={iidx} className="flex items-center gap-2 text-gray-300 text-sm">
                          <span className="w-2 h-2 bg-cyan-400 rounded-full" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 bg-slate-900 border-b border-blue-500/20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Investor Support
                </span>
              </h2>
              <p className="text-gray-300 text-lg mb-8">
                Get in touch with our Investor Relations team for queries, presentations, or documentation
              </p>
              <div className="space-y-4">
                <p className="text-gray-400">
                  Email:{' '}
                  <a href="mailto:investors@coldrush.com" className="text-cyan-400 hover:text-cyan-300">
                    investors@coldrush.com
                  </a>
                </p>
                <p className="text-gray-400">
                  Phone:{' '}
                  <a href="tel:+911234567890" className="text-cyan-400 hover:text-cyan-300">
                    +91 (123) 456-7890
                  </a>
                </p>
              </div>
              <Link href="/contact">
                <motion.button
                  className="mt-8 px-12 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Contact IR Team
                </motion.button>
              </Link>
            </ScrollReveal>
          </div>
        </section>
      </PageWrapper>
      <Footer />
    </>
  )
}
