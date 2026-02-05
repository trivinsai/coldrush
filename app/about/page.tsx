'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Lightbulb, Target, Award, Users, Shield as IconShield, TrendingUp as IconTrendingUp } from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { PageWrapper, ScrollReveal } from '@/components/animations'
import * as React from 'react'

export default function About() {
  const values = [
    {
      icon: Award,
      title: 'Reliability',
      description: 'Consistent 99.8% uptime across all temperature-controlled units and vehicles',
    },
    {
      icon: IconShield,
      title: 'Safety',
      description: 'Industry-leading compliance with pharmaceutical and food safety standards',
    },
    {
      icon: IconTrendingUp,
      title: 'Technology',
      description: 'Real-time IoT sensors and AI-powered predictive maintenance systems',
    },
    {
      icon: Users,
      title: 'Scale',
      description: '12 locations across key logistics hubs with continuous expansion',
    },
  ]

  const timeline = [
    {
      year: '2012',
      title: 'Founded',
      description: 'ColdRush Logistics established with 2 warehouses and 10 vehicles',
    },
    {
      year: '2015',
      title: 'IoT Integration',
      description: 'Implemented real-time temperature monitoring across all units',
    },
    {
      year: '2018',
      title: 'National Expansion',
      description: 'Expanded to 12 locations, fleet grew to 150 vehicles',
    },
    {
      year: '2021',
      title: 'Digital Transformation',
      description: 'Launched advanced WMS and predictive analytics platform',
    },
    {
      year: '2024',
      title: 'Industry Leader',
      description: '225 vehicles, 17 cold storage units, 500+ enterprise clients',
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
                  About ColdRush
                </span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Since 2012, we've been pioneering temperature-controlled logistics with unwavering commitment to reliability and innovation
              </p>
            </motion.div>
          </div>
        </section>

        {/* Company Story */}
        <section className="py-20 bg-slate-900 border-b border-blue-500/20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <ScrollReveal>
                <div>
                  <h2 className="text-4xl font-bold mb-6">
                    <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                      Our Story
                    </span>
                  </h2>
                  <p className="text-gray-300 text-lg leading-relaxed mb-4">
                    Founded in 2012, ColdRush Logistics emerged from a simple vision: to revolutionize temperature-controlled supply chains through innovation and reliability.
                  </p>
                  <p className="text-gray-300 text-lg leading-relaxed mb-4">
                    What began as a small operation with 2 warehouses and 10 vehicles has grown into a trusted partner for over 500 enterprises across India.
                  </p>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    Today, we manage 12 strategic locations, operate 225 reefer vehicles, and maintain 17 state-of-the-art cold storage units, all powered by cutting-edge IoT and AI technology.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <motion.div
                  className="grid grid-cols-2 gap-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                >
                  {[
                    { label: 'Est.', value: '2012' },
                    { label: 'Locations', value: '12' },
                    { label: 'Vehicles', value: '225' },
                    { label: 'Clients', value: '500+' },
                  ].map((stat, idx) => (
                    <motion.div
                      key={idx}
                      className="bg-slate-800/50 backdrop-blur border border-blue-500/20 rounded-lg p-6 text-center"
                      whileHover={{ y: -5, borderColor: '#06b6d4' }}
                    >
                      <div className="text-3xl font-bold text-cyan-400 mb-2">{stat.value}</div>
                      <p className="text-gray-400 text-sm">{stat.label}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="py-20 bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Vision & Mission
                </span>
              </h2>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 gap-8">
              <ScrollReveal delay={0.1}>
                <motion.div
                  className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-blue-500/20 rounded-xl p-8 h-full"
                  whileHover={{ y: -5, borderColor: '#06b6d4' }}
                >
                  <Lightbulb className="w-12 h-12 text-cyan-400 mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
                  <p className="text-gray-300 leading-relaxed">
                    To be the world's most trusted cold chain logistics partner, enabling businesses to safely deliver temperature-sensitive products across every corner of the world with zero compromise on quality.
                  </p>
                </motion.div>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <motion.div
                  className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-blue-500/20 rounded-xl p-8 h-full"
                  whileHover={{ y: -5, borderColor: '#06b6d4' }}
                >
                  <Target className="w-12 h-12 text-cyan-400 mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
                  <p className="text-gray-300 leading-relaxed">
                    To deliver uncompromising cold chain logistics through innovation, reliability, and technology, ensuring every product reaches its destination in perfect condition while maintaining the highest standards of safety and compliance.
                  </p>
                </motion.div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-20 bg-slate-900 border-b border-blue-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Core Values
                </span>
              </h2>
            </ScrollReveal>

            <div className="grid md:grid-cols-4 gap-8">
              {values.map((value, idx) => {
                const Icon = value.icon
                return (
                  <ScrollReveal key={idx} delay={idx * 0.1}>
                    <motion.div
                      className="bg-slate-800/50 backdrop-blur border border-blue-500/20 rounded-lg p-6 hover:border-cyan-400/50"
                      whileHover={{ y: -10 }}
                    >
                      <Icon className="w-10 h-10 text-cyan-400 mb-4" />
                      <h4 className="text-xl font-semibold text-white mb-2">{value.title}</h4>
                      <p className="text-gray-400 text-sm">{value.description}</p>
                    </motion.div>
                  </ScrollReveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 bg-slate-950">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Our Journey
                </span>
              </h2>
            </ScrollReveal>

            <div className="relative">
              {/* Vertical line */}
              <motion.div
                className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-cyan-500"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
              />

              {/* Timeline items */}
              <div className="space-y-12">
                {timeline.map((item, idx) => (
                  <ScrollReveal key={idx} delay={idx * 0.1}>
                    <motion.div
                      className={`flex ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8`}
                      whileInView={{ opacity: 1 }}
                      initial={{ opacity: 0 }}
                      viewport={{ once: true }}
                    >
                      {/* Content */}
                      <div className="md:w-1/2">
                        <motion.div
                          className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-blue-500/20 rounded-lg p-6 hover:border-cyan-400/50"
                          whileHover={{ x: idx % 2 === 0 ? 5 : -5 }}
                        >
                          <p className="text-cyan-400 font-semibold text-lg">{item.year}</p>
                          <h3 className="text-xl font-bold text-white mt-2 mb-2">{item.title}</h3>
                          <p className="text-gray-400">{item.description}</p>
                        </motion.div>
                      </div>

                      {/* Dot */}
                      <div className="md:w-auto">
                        <motion.div
                          className="w-6 h-6 bg-cyan-400 rounded-full border-4 border-slate-950 mx-auto"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: idx * 0.1 }}
                        />
                      </div>

                      {/* Spacer */}
                      <div className="md:w-1/2" />
                    </motion.div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-slate-900 border-b border-blue-500/20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Leadership Team
                </span>
              </h2>
              <p className="text-gray-400 text-lg">Dedicated professionals driving innovation in cold chain logistics</p>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: 'Rajesh Kumar', role: 'Founder & CEO', expertise: '15+ years in logistics' },
                { name: 'Priya Sharma', role: 'VP Operations', expertise: 'Cold chain management' },
                { name: 'Vikram Patel', role: 'CTO', expertise: 'IoT & AI solutions' },
              ].map((member, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.1}>
                  <motion.div
                    className="bg-slate-800/50 backdrop-blur border border-blue-500/20 rounded-lg p-6 text-center hover:border-cyan-400/50"
                    whileHover={{ y: -10 }}
                  >
                    <Users className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-white mb-2">{member.name}</h3>
                    <p className="text-cyan-400 text-sm font-medium mb-2">{member.role}</p>
                    <p className="text-gray-400 text-sm">{member.expertise}</p>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-slate-900 to-slate-800">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <ScrollReveal>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Join Our Growing Network
                </span>
              </h2>
              <p className="text-gray-300 text-lg mb-8">
                Partner with ColdRush for reliable, innovative cold chain solutions
              </p>
              <Link href="/contact">
                <motion.button
                  className="px-12 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Get In Touch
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
