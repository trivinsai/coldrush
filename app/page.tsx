'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Thermometer, Truck, Database, AlertCircle, Zap, Shield } from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { PageWrapper, ScrollReveal, AnimatedCounter } from '@/components/animations'
import * as React from 'react'

export default function Home() {
  const stats = [
    { label: '12', description: 'Locations' },
    { label: '17', description: 'Cold Storage Units' },
    { label: '55,000', description: 'Pallets' },
    { label: '225', description: 'Reefer Vehicles' },
  ]

  const industries = [
    { icon: Thermometer, label: 'Pharmaceuticals' },
    { icon: Database, label: 'Food & Beverage' },
    { icon: Truck, label: 'FMCG' },
    { icon: AlertCircle, label: 'Chemicals' },
    { icon: Zap, label: 'Electronics' },
    { icon: Shield, label: 'Logistics' },
  ]

  const services = [
    {
      title: 'Real-Time Temperature Monitoring',
      description: 'IoT sensors across all units provide live temperature data and alerts',
      icon: Thermometer,
    },
    {
      title: 'Fleet Management',
      description: '225 reefer vehicles equipped with GPS tracking and cold chain monitoring',
      icon: Truck,
    },
    {
      title: 'Warehouse Management System',
      description: 'Advanced WMS for inventory, storage, and logistics optimization',
      icon: Database,
    },
  ]

  return (
    <>
      <Navbar />
      <PageWrapper>
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
          {/* Animated Background Elements */}
          <motion.div
            className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"
            animate={{ y: [0, 50, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-20 right-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl"
            animate={{ y: [0, -50, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
          />

          {/* Content */}
          <div className="relative z-10 text-center px-4 max-w-4xl">
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Reliable Transit
              </span>
              <br />
              <span className="text-white">&</span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Cold Storage Monitoring
              </span>
            </motion.h1>

            <motion.p
              className="text-xl text-gray-300 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Real-Time Updates for Your Supply Chain
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Link href="/cold-storage">
                <motion.button
                  className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Explore Services
                </motion.button>
              </Link>
              <Link href="/contact">
                <motion.button
                  className="px-8 py-3 border-2 border-cyan-400 text-cyan-400 font-semibold rounded-lg hover:bg-cyan-400/10"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Contact Us
                </motion.button>
              </Link>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-6 h-10 border-2 border-cyan-400 rounded-full flex items-start justify-center p-2">
              <motion.div className="w-1 h-2 bg-cyan-400 rounded-full" />
            </div>
          </motion.div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-slate-900 border-b border-blue-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  By The Numbers
                </span>
              </h2>
              <p className="text-gray-400 text-lg">Our infrastructure at a glance</p>
            </ScrollReveal>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.1}>
                  <motion.div className="text-center" whileHover={{ y: -5 }}>
                    <div className="text-4xl md:text-5xl font-bold text-cyan-400 mb-2">
                      <AnimatedCounter end={parseInt(stat.label.replace(/,/g, ''))} />
                      {stat.label.includes(',') ? '+' : ''}
                    </div>
                    <p className="text-gray-400">{stat.description}</p>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Industries Section */}
        <section className="py-20 bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Industries We Serve
                </span>
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {industries.map((industry, idx) => {
                const Icon = industry.icon
                return (
                  <ScrollReveal key={idx} delay={idx * 0.05}>
                    <motion.div
                      className="bg-slate-800/50 backdrop-blur border border-blue-500/20 rounded-lg p-6 text-center hover:border-cyan-400/50"
                      whileHover={{ y: -10, borderColor: '#06b6d4' }}
                    >
                      <Icon className="w-8 h-8 mx-auto mb-3 text-cyan-400" />
                      <p className="text-sm font-medium text-gray-300">{industry.label}</p>
                    </motion.div>
                  </ScrollReveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* Featured Services */}
        <section className="py-20 bg-slate-900 border-b border-blue-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Featured Services
                </span>
              </h2>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-8">
              {services.map((service, idx) => {
                const Icon = service.icon
                return (
                  <ScrollReveal key={idx} delay={idx * 0.1}>
                    <motion.div
                      className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-blue-500/20 rounded-xl p-8 hover:border-cyan-400/50"
                      whileHover={{ y: -10, borderColor: '#06b6d4' }}
                    >
                      <Icon className="w-12 h-12 text-cyan-400 mb-4" />
                      <h3 className="text-xl font-semibold text-white mb-3">{service.title}</h3>
                      <p className="text-gray-400">{service.description}</p>
                    </motion.div>
                  </ScrollReveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* Temperature Widget Preview */}
        <section className="py-20 bg-slate-950">
          <div className="max-w-4xl mx-auto px-4">
            <ScrollReveal className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Real-Time Monitoring
                </span>
              </h2>
            </ScrollReveal>

            <ScrollReveal>
              <motion.div
                className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-blue-500/20 rounded-xl p-8"
                whileHover={{ borderColor: '#06b6d4' }}
              >
                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    { label: 'Unit A', temp: '-18°C', status: 'Optimal' },
                    { label: 'Unit B', temp: '-20°C', status: 'Optimal' },
                    { label: 'Unit C', temp: '-22°C', status: 'Optimal' },
                  ].map((unit, idx) => (
                    <div key={idx} className="text-center">
                      <div className="text-3xl font-bold text-cyan-400 mb-2">{unit.temp}</div>
                      <p className="text-gray-300 font-medium">{unit.label}</p>
                      <motion.p
                        className="text-green-400 text-sm mt-2"
                        animate={{ opacity: [1, 0.5, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        {unit.status}
                      </motion.p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </ScrollReveal>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-slate-900 to-slate-800 border-b border-blue-500/20">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <ScrollReveal>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Ready to Transform Your Supply Chain?
                </span>
              </h2>
              <p className="text-gray-300 text-lg mb-8">
                Join 500+ companies trusting us with their temperature-sensitive logistics
              </p>
              <Link href="/contact">
                <motion.button
                  className="px-12 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Get Started Today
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
