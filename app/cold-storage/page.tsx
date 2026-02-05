'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Thermometer, AlertCircle, Lock, Gauge } from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { PageWrapper, ScrollReveal } from '@/components/animations'
import * as React from 'react'

export default function ColdStorage() {
  const storageUnits = [
    {
      temp: '-18°C to -20°C',
      name: 'Deep Freeze Storage',
      capacity: '2,500 Pallets',
      description: 'For frozen foods, ice cream, and frozen pharmaceuticals',
      features: ['Backup Power', 'Humidity Control', 'Real-time Monitoring'],
    },
    {
      temp: '2°C to 8°C',
      name: 'Cold Storage',
      capacity: '1,800 Pallets',
      description: 'For dairy, fresh meat, and temperature-sensitive medicines',
      features: ['Emergency Backup', 'Climate Control', 'Quarantine Zone'],
    },
    {
      temp: '15°C to 25°C',
      name: 'Ambient Storage',
      capacity: '3,700 Pallets',
      description: 'For dry goods, packaged foods, and non-refrigerated items',
      features: ['Dust Control', 'Pest Management', 'Fire Safety'],
    },
  ]

  const facilities = [
    {
      icon: Thermometer,
      title: 'Temperature Control',
      description: 'Precision climate control maintains exact temperatures within ±0.5°C variance',
    },
    {
      icon: AlertCircle,
      title: 'Real-Time Alerts',
      description: 'Instant notifications for any temperature deviation or equipment malfunction',
    },
    {
      icon: Lock,
      title: 'Security & Access',
      description: 'CCTV surveillance, biometric access, and complete audit trails',
    },
    {
      icon: Gauge,
      title: 'Compliance',
      description: 'ISO 9001, GHP, HACCP, and pharmaceutical storage certifications',
    },
  ]

  const compliance = [
    { standard: 'ISO 9001', description: 'Quality Management Systems' },
    { standard: 'GHP', description: 'Good Handling Practice' },
    { standard: 'HACCP', description: 'Hazard Analysis & Critical Control Points' },
    { standard: 'GDP', description: 'Good Distribution Practice' },
    { standard: 'GMP', description: 'Good Manufacturing Practice' },
    { standard: 'FDA Approved', description: 'US Food & Drug Administration' },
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
                  Cold Storage Solutions
                </span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                State-of-the-art refrigerated warehouses with 8,000+ pallet capacity and real-time monitoring
              </p>
            </motion.div>
          </div>
        </section>

        {/* Overview Section */}
        <section className="py-20 bg-slate-900 border-b border-blue-500/20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <ScrollReveal>
                <div>
                  <h2 className="text-4xl font-bold mb-6">
                    <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                      Our Infrastructure
                    </span>
                  </h2>
                  <p className="text-gray-300 text-lg leading-relaxed mb-4">
                    ColdRush operates 17 state-of-the-art cold storage facilities across 12 strategic locations in India. Each facility is equipped with advanced temperature control systems, real-time IoT monitoring, and backup power solutions.
                  </p>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    Our total capacity spans 8,000+ pallets with multiple temperature zones to accommodate diverse products from pharmaceuticals to frozen foods. Every unit maintains strict compliance with international standards and regulations.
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
                    { value: '17', label: 'Cold Storage Units' },
                    { value: '8,000+', label: 'Pallet Capacity' },
                    { value: '12', label: 'Locations' },
                    { value: '99.8%', label: 'Uptime' },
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

        {/* Storage Tiers */}
        <section className="py-20 bg-slate-950 border-b border-blue-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Temperature-Controlled Tiers
                </span>
              </h2>
              <p className="text-gray-400 text-lg">Specialized storage for every product requirement</p>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-8">
              {storageUnits.map((unit, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.1}>
                  <motion.div
                    className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-blue-500/20 rounded-xl p-8 hover:border-cyan-400/50 h-full"
                    whileHover={{ y: -10 }}
                  >
                    <div className="bg-slate-700/30 rounded-lg p-4 mb-4 text-center border border-cyan-400/30">
                      <Thermometer className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                      <p className="text-cyan-400 font-bold text-lg">{unit.temp}</p>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">{unit.name}</h3>
                    <p className="text-gray-400 text-sm mb-4">{unit.description}</p>
                    <p className="font-semibold text-cyan-400 mb-4">{unit.capacity}</p>
                    <div className="space-y-2">
                      {unit.features.map((feature, fidx) => (
                        <div key={fidx} className="flex items-center gap-2 text-gray-300 text-sm">
                          <span className="w-2 h-2 bg-cyan-400 rounded-full" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Facilities & Features */}
        <section className="py-20 bg-slate-900 border-b border-blue-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Advanced Features
                </span>
              </h2>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 gap-8">
              {facilities.map((facility, idx) => {
                const Icon = facility.icon
                return (
                  <ScrollReveal key={idx} delay={idx * 0.1}>
                    <motion.div
                      className="bg-slate-800/50 backdrop-blur border border-blue-500/20 rounded-lg p-6 hover:border-cyan-400/50"
                      whileHover={{ x: 5 }}
                    >
                      <Icon className="w-10 h-10 text-cyan-400 mb-4" />
                      <h3 className="text-xl font-semibold text-white mb-3">{facility.title}</h3>
                      <p className="text-gray-400">{facility.description}</p>
                    </motion.div>
                  </ScrollReveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* Compliance & Certifications */}
        <section className="py-20 bg-slate-950 border-b border-blue-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Certifications & Compliance
                </span>
              </h2>
              <p className="text-gray-400 text-lg">Meeting and exceeding international standards</p>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-6">
              {compliance.map((cert, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.05}>
                  <motion.div
                    className="bg-slate-800/50 backdrop-blur border border-blue-500/20 rounded-lg p-6 text-center hover:border-cyan-400/50"
                    whileHover={{ y: -5 }}
                  >
                    <p className="text-cyan-400 font-bold text-lg mb-2">{cert.standard}</p>
                    <p className="text-gray-400">{cert.description}</p>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Network Coverage */}
        <section className="py-20 bg-slate-900 border-b border-blue-500/20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Pan-India Coverage
                </span>
              </h2>
            </ScrollReveal>

            <ScrollReveal>
              <motion.div
                className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-blue-500/20 rounded-xl p-8"
                whileHover={{ borderColor: '#06b6d4' }}
              >
                <p className="text-gray-300 text-center text-lg leading-relaxed mb-6">
                  Our 12 strategically located facilities provide comprehensive coverage across India's major logistics hubs, ensuring efficient distribution and minimal transit times for your temperature-sensitive products.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow', 'Chandigarh', 'Surat'].map((city, idx) => (
                    <motion.div
                      key={idx}
                      className="bg-slate-700/30 rounded-lg p-4 text-center text-gray-300 hover:bg-slate-700/50"
                      whileHover={{ scale: 1.05 }}
                    >
                      {city}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </ScrollReveal>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-slate-900 to-slate-800">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <ScrollReveal>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Ready to Store With ColdRush?
                </span>
              </h2>
              <p className="text-gray-300 text-lg mb-8">
                Get premium cold storage with real-time monitoring and industry-leading compliance
              </p>
              <Link href="/contact">
                <motion.button
                  className="px-12 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Schedule a Tour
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
