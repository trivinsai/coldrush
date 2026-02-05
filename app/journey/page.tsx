'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { MapPin, TrendingUp, Users, Zap } from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { PageWrapper, ScrollReveal } from '@/components/animations'
import * as React from 'react'

export default function Journey() {
  const milestones = [
    {
      year: '2012',
      icon: MapPin,
      title: 'Foundation',
      highlights: ['2 Warehouses', '10 Vehicles', 'Mumbai HQ'],
    },
    {
      year: '2013-2014',
      icon: TrendingUp,
      title: 'Early Growth',
      highlights: ['5 New Locations', '50 Vehicles', 'Expanded to 8,000 Pallets'],
    },
    {
      year: '2015',
      icon: Zap,
      title: 'Technology Revolution',
      highlights: ['IoT Integration', 'Real-Time Monitoring', '30,000 Pallets Capacity'],
    },
    {
      year: '2016-2017',
      icon: Users,
      title: 'Scaling Operations',
      highlights: ['100+ Employees', '120 Vehicles', '40,000 Pallets'],
    },
    {
      year: '2018',
      icon: MapPin,
      title: 'National Expansion',
      highlights: ['12 Locations', '150 Vehicles', '55,000 Pallets'],
    },
    {
      year: '2019-2020',
      icon: TrendingUp,
      title: 'Industry Leadership',
      highlights: ['200 Vehicles', '17 Cold Storage Units', '200+ Enterprise Clients'],
    },
    {
      year: '2021-2022',
      icon: Zap,
      title: 'Digital Transformation',
      highlights: ['WMS Platform', 'AI Predictive Analytics', 'API Integration'],
    },
    {
      year: '2023-2024',
      icon: Users,
      title: 'Market Leader',
      highlights: ['225 Vehicles', '500+ Clients', '55,000+ Pallets Daily'],
    },
  ]

  const expansionPhases = [
    {
      phase: 'Phase 1: Foundation (2012-2013)',
      description: 'Established core infrastructure with 2 warehouses in Mumbai and initial fleet of 10 vehicles. Focused on building operational excellence and customer trust.',
      achievements: 8,
    },
    {
      phase: 'Phase 2: Growth (2014-2017)',
      description: 'Expanded to 12 locations across India. Upgraded fleet to 120 vehicles and implemented IoT monitoring systems for real-time tracking.',
      achievements: 15,
    },
    {
      phase: 'Phase 3: Leadership (2018-2024)',
      description: 'Became industry leader with 225 vehicles, 17 cold storage units, and 500+ enterprise clients. Launched advanced digital platforms and AI-driven solutions.',
      achievements: 25,
    },
  ]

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
                  Our Growth Journey
                </span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                From a small startup to India's leading temperature-controlled logistics provider
              </p>
            </motion.div>
          </div>
        </section>

        {/* Expansion Phases */}
        <section className="py-20 bg-slate-900 border-b border-blue-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Growth Phases
                </span>
              </h2>
            </ScrollReveal>

            <div className="space-y-8">
              {expansionPhases.map((phase, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.1}>
                  <motion.div
                    className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-blue-500/20 rounded-xl p-8 hover:border-cyan-400/50"
                    whileHover={{ x: 5 }}
                  >
                    <div className="flex flex-col md:flex-row justify-between md:items-start gap-6">
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-3">{phase.phase}</h3>
                        <p className="text-gray-300 leading-relaxed">{phase.description}</p>
                      </div>
                      <div className="flex-shrink-0">
                        <div className="text-center">
                          <motion.div
                            className="text-4xl font-bold text-cyan-400 mb-2"
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                          >
                            {phase.achievements}+
                          </motion.div>
                          <p className="text-gray-400 text-sm">Milestones</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Timeline */}
        <section className="py-20 bg-slate-950">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Year-by-Year Milestones
                </span>
              </h2>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {milestones.map((milestone, idx) => {
                const Icon = milestone.icon
                return (
                  <ScrollReveal key={idx} delay={idx * 0.05}>
                    <motion.div
                      className="bg-slate-800/50 backdrop-blur border border-blue-500/20 rounded-lg p-6 hover:border-cyan-400/50"
                      whileHover={{ y: -10 }}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <Icon className="w-6 h-6 text-cyan-400" />
                        <p className="text-cyan-400 font-bold text-lg">{milestone.year}</p>
                      </div>
                      <h4 className="text-lg font-semibold text-white mb-3">{milestone.title}</h4>
                      <ul className="space-y-2">
                        {milestone.highlights.map((highlight, hidx) => (
                          <li key={hidx} className="text-gray-400 text-sm flex items-start gap-2">
                            <span className="text-cyan-400 mt-1">•</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </ScrollReveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* Growth Metrics */}
        <section className="py-20 bg-slate-900 border-b border-blue-500/20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Growth Metrics
                </span>
              </h2>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  label: 'Fleet Growth',
                  from: '10 Vehicles',
                  to: '225 Vehicles',
                  growth: '2150%',
                },
                {
                  label: 'Storage Capacity',
                  from: '2 Warehouses',
                  to: '17 Cold Storage Units',
                  growth: '750%',
                },
                {
                  label: 'Enterprise Clients',
                  from: '5 Clients',
                  to: '500+ Clients',
                  growth: '10000%',
                },
              ].map((metric, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.1}>
                  <motion.div
                    className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-blue-500/20 rounded-xl p-8 text-center hover:border-cyan-400/50"
                    whileHover={{ y: -5 }}
                  >
                    <p className="text-gray-400 text-sm mb-2">{metric.label}</p>
                    <motion.p
                      className="text-4xl font-bold text-cyan-400 mb-4"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                    >
                      {metric.growth}
                    </motion.p>
                    <p className="text-gray-400 text-xs mb-4">{metric.from}</p>
                    <p className="text-white font-semibold">{metric.to}</p>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Future Vision */}
        <section className="py-20 bg-slate-950 border-b border-blue-500/20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Looking Ahead
                </span>
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                We're committed to continued innovation and expansion. Our roadmap includes expansion to 20 locations, AI-powered predictive maintenance, and entry into international markets. By 2026, we aim to become a global leader in temperature-controlled logistics, serving 1000+ enterprises worldwide.
              </p>
              <Link href="/contact">
                <motion.button
                  className="px-12 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Partner With Us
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
