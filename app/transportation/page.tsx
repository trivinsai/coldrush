'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Truck, MapPin, Zap, Shield, Radio, BarChart3 } from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { PageWrapper, ScrollReveal } from '@/components/animations'
import * as React from 'react'

export default function Transportation() {
  const fleetTypes = [
    {
      icon: Truck,
      name: 'Multi-Temperature Vehicles',
      capacity: '5-15 Tons',
      features: ['Variable temperature zones', 'GPS tracking', 'Real-time monitoring'],
      units: '150 vehicles',
    },
    {
      icon: Truck,
      name: 'Insulated Transport',
      capacity: '8-20 Tons',
      features: ['Advanced insulation', 'Backup power', 'Humidity control'],
      units: '50 vehicles',
    },
    {
      icon: Truck,
      name: 'Specialized Pharma Transport',
      capacity: '2-10 Tons',
      features: ['±0.5°C precision', 'Validated systems', 'Complete documentation'],
      units: '25 vehicles',
    },
  ]

  const capabilities = [
    {
      icon: MapPin,
      title: 'Route Optimization',
      description: 'AI-powered routing minimizes transit time and energy consumption',
    },
    {
      icon: Zap,
      title: 'Real-Time Tracking',
      description: 'GPS and IoT sensors provide live vehicle and temperature data',
    },
    {
      icon: Shield,
      title: 'Security & Safety',
      description: 'Advanced security systems, trained drivers, and insurance coverage',
    },
    {
      icon: Radio,
      title: 'Communication Hub',
      description: '24/7 monitoring center with instant alert systems',
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Detailed insights on performance, consumption, and efficiency',
    },
    {
      icon: Truck,
      title: 'Flexible Scheduling',
      description: 'On-demand, scheduled, or dedicated transport solutions',
    },
  ]

  const services = [
    {
      name: 'Full Truckload (FTL)',
      description: 'Dedicated vehicles for large consignments with guaranteed capacity',
      benefits: ['Dedicated vehicle', 'Direct routing', 'Minimal handling'],
    },
    {
      name: 'Less Than Truckload (LTL)',
      description: 'Consolidated shipments for cost-effective small to medium loads',
      benefits: ['Cost-effective', 'Shared capacity', 'Scheduled pickups'],
    },
    {
      name: 'Just-In-Time Delivery',
      description: 'Precision timing to reduce inventory holding costs',
      benefits: ['Scheduled delivery', 'Minimal storage', 'Supply chain sync'],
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
                  Fleet & Transportation
                </span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                225 temperature-controlled vehicles ensuring reliable, on-time delivery across India
              </p>
            </motion.div>
          </div>
        </section>

        {/* Fleet Overview */}
        <section className="py-20 bg-slate-900 border-b border-blue-500/20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <ScrollReveal>
                <div>
                  <h2 className="text-4xl font-bold mb-6">
                    <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                      Our Modern Fleet
                    </span>
                  </h2>
                  <p className="text-gray-300 text-lg leading-relaxed mb-4">
                    ColdRush operates 225 state-of-the-art reefer vehicles equipped with GPS tracking, real-time temperature monitoring, and backup power systems. Each vehicle is regularly maintained and complies with all safety and environmental regulations.
                  </p>
                  <p className="text-gray-300 text-lg leading-relaxed mb-4">
                    Our fleet undergoes continuous modernization with the latest in IoT technology, ensuring maximum reliability and efficiency. We maintain industry-leading on-time delivery rates with comprehensive insurance coverage.
                  </p>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    All drivers are trained professionals with certifications in cold chain logistics, safety protocols, and customer service excellence.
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
                    { value: '225', label: 'Vehicles' },
                    { value: '99.2%', label: 'On-Time Rate' },
                    { value: '8M+', label: 'KM/Month' },
                    { value: '24/7', label: 'Monitoring' },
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

        {/* Fleet Types */}
        <section className="py-20 bg-slate-950 border-b border-blue-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Vehicle Types
                </span>
              </h2>
              <p className="text-gray-400 text-lg">Specialized solutions for every transport requirement</p>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-8">
              {fleetTypes.map((fleet, idx) => {
                const Icon = fleet.icon
                return (
                  <ScrollReveal key={idx} delay={idx * 0.1}>
                    <motion.div
                      className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-blue-500/20 rounded-xl p-8 hover:border-cyan-400/50 h-full"
                      whileHover={{ y: -10 }}
                    >
                      <Icon className="w-12 h-12 text-cyan-400 mb-4" />
                      <h3 className="text-2xl font-bold text-white mb-2">{fleet.name}</h3>
                      <p className="text-cyan-400 font-semibold mb-4">{fleet.capacity}</p>
                      <p className="text-cyan-400 text-sm mb-4 font-medium">{fleet.units}</p>
                      <div className="space-y-2">
                        {fleet.features.map((feature, fidx) => (
                          <div key={fidx} className="flex items-start gap-2 text-gray-300 text-sm">
                            <span className="text-cyan-400 mt-1">✓</span>
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </ScrollReveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* Capabilities */}
        <section className="py-20 bg-slate-900 border-b border-blue-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Advanced Capabilities
                </span>
              </h2>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {capabilities.map((capability, idx) => {
                const Icon = capability.icon
                return (
                  <ScrollReveal key={idx} delay={idx * 0.05}>
                    <motion.div
                      className="bg-slate-800/50 backdrop-blur border border-blue-500/20 rounded-lg p-6 hover:border-cyan-400/50"
                      whileHover={{ x: 5 }}
                    >
                      <Icon className="w-10 h-10 text-cyan-400 mb-4" />
                      <h3 className="text-lg font-semibold text-white mb-3">{capability.title}</h3>
                      <p className="text-gray-400">{capability.description}</p>
                    </motion.div>
                  </ScrollReveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-20 bg-slate-950 border-b border-blue-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Transport Services
                </span>
              </h2>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-8">
              {services.map((service, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.1}>
                  <motion.div
                    className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-blue-500/20 rounded-xl p-8 hover:border-cyan-400/50 h-full"
                    whileHover={{ y: -5 }}
                  >
                    <h3 className="text-2xl font-bold text-white mb-3">{service.name}</h3>
                    <p className="text-gray-400 mb-6">{service.description}</p>
                    <div className="space-y-2">
                      {service.benefits.map((benefit, bidx) => (
                        <div key={bidx} className="flex items-center gap-2 text-gray-300 text-sm">
                          <span className="w-2 h-2 bg-cyan-400 rounded-full" />
                          {benefit}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Performance Metrics */}
        <section className="py-20 bg-slate-900 border-b border-blue-500/20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Performance Metrics
                </span>
              </h2>
            </ScrollReveal>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                { label: 'On-Time Delivery', value: '99.2%' },
                { label: 'Temperature Accuracy', value: '±0.5°C' },
                { label: 'Fleet Utilization', value: '94%' },
                { label: 'Customer Satisfaction', value: '98.5%' },
              ].map((metric, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.1}>
                  <motion.div
                    className="bg-slate-800/50 backdrop-blur border border-blue-500/20 rounded-lg p-6 text-center hover:border-cyan-400/50"
                    whileHover={{ y: -5 }}
                  >
                    <motion.p
                      className="text-4xl font-bold text-cyan-400 mb-3"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                    >
                      {metric.value}
                    </motion.p>
                    <p className="text-gray-400">{metric.label}</p>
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
                  Need Reliable Transportation?
                </span>
              </h2>
              <p className="text-gray-300 text-lg mb-8">
                Our fleet is ready to transport your products with precision and care
              </p>
              <Link href="/contact">
                <motion.button
                  className="px-12 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Book Transportation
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
