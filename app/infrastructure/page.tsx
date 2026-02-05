'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Database, Zap, BarChart3, Lock, Cpu, Cloud } from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { PageWrapper, ScrollReveal } from '@/components/animations'
import * as React from 'react'

export default function Infrastructure() {
  const systems = [
    {
      icon: Database,
      name: 'WMS (Warehouse Management System)',
      description: 'Advanced inventory management with real-time tracking and optimization',
      features: ['Inventory tracking', 'Automated picking', 'FIFO compliance', 'Reporting dashboards'],
    },
    {
      icon: Zap,
      name: 'IoT Sensor Network',
      description: 'Real-time monitoring of temperature, humidity, and vehicle conditions',
      features: ['8000+ sensors', 'Live alerts', 'Data logging', 'Historical analysis'],
    },
    {
      icon: BarChart3,
      name: 'Analytics Platform',
      description: 'AI-powered insights for optimization and predictive maintenance',
      features: ['KPI dashboards', 'Trend analysis', 'Predictive models', 'Cost optimization'],
    },
    {
      icon: Cpu,
      name: 'Fleet Telematics',
      description: 'GPS tracking, route optimization, and vehicle diagnostics',
      features: ['Real-time GPS', 'Route planning', 'Fuel efficiency', 'Maintenance alerts'],
    },
    {
      icon: Lock,
      name: 'Security & Compliance',
      description: 'Enterprise-grade security with audit trails and regulatory compliance',
      features: ['Data encryption', 'Access control', 'Audit logs', 'Compliance reports'],
    },
    {
      icon: Cloud,
      name: 'Cloud Infrastructure',
      description: '99.99% uptime with redundant systems and disaster recovery',
      features: ['Multi-zone backup', 'Auto-scaling', 'Load balancing', 'API integration'],
    },
  ]

  const techStack = [
    { category: 'IoT & Sensors', items: ['Temperature sensors', 'Humidity sensors', 'GPS modules', 'Pressure sensors'] },
    { category: 'Cloud Platforms', items: ['AWS', 'Microsoft Azure', 'Google Cloud', 'On-premise servers'] },
    { category: 'Analytics', items: ['Machine Learning', 'Predictive Maintenance', 'Real-time Processing', 'Big Data'] },
    { category: 'Integration', items: ['REST APIs', 'MQTT', 'Webhooks', 'Third-party connectors'] },
  ]

  const capabilities = [
    {
      title: 'Real-Time Monitoring',
      description: '24/7 monitoring of all vehicles and storage units with instant alerts for any anomalies',
      metrics: ['8000+', 'Active Sensors'],
    },
    {
      title: 'Predictive Analytics',
      description: 'AI algorithms predict maintenance needs and optimize resource allocation',
      metrics: ['95%', 'Prediction Accuracy'],
    },
    {
      title: 'Mobile First',
      description: 'Mobile apps for customers, drivers, and operations teams with real-time data',
      metrics: ['100%', 'Mobile Compatible'],
    },
    {
      title: 'API Access',
      description: 'Comprehensive APIs for seamless integration with your systems',
      metrics: ['REST', 'API Standard'],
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
                  IT & Infrastructure
                </span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Enterprise-grade technology powering our logistics operations with AI and IoT
              </p>
            </motion.div>
          </div>
        </section>

        {/* Core Systems */}
        <section className="py-20 bg-slate-900 border-b border-blue-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Core Technology Systems
                </span>
              </h2>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 gap-8">
              {systems.map((system, idx) => {
                const Icon = system.icon
                return (
                  <ScrollReveal key={idx} delay={idx * 0.1}>
                    <motion.div
                      className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-blue-500/20 rounded-xl p-8 hover:border-cyan-400/50 h-full"
                      whileHover={{ y: -5 }}
                    >
                      <Icon className="w-12 h-12 text-cyan-400 mb-4" />
                      <h3 className="text-2xl font-bold text-white mb-2">{system.name}</h3>
                      <p className="text-gray-400 mb-6">{system.description}</p>
                      <div className="space-y-2">
                        {system.features.map((feature, fidx) => (
                          <div key={fidx} className="flex items-center gap-2 text-gray-300 text-sm">
                            <span className="w-2 h-2 bg-cyan-400 rounded-full" />
                            {feature}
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

        {/* Technology Stack */}
        <section className="py-20 bg-slate-950 border-b border-blue-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Technology Stack
                </span>
              </h2>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 gap-8">
              {techStack.map((tech, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.1}>
                  <motion.div
                    className="bg-slate-800/50 backdrop-blur border border-blue-500/20 rounded-lg p-6 hover:border-cyan-400/50"
                    whileHover={{ x: 5 }}
                  >
                    <h3 className="text-xl font-bold text-cyan-400 mb-4">{tech.category}</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {tech.items.map((item, iidx) => (
                        <motion.div
                          key={iidx}
                          className="bg-slate-700/30 rounded-lg p-3 text-center text-gray-300 text-sm hover:bg-slate-700/50"
                          whileHover={{ scale: 1.05 }}
                        >
                          {item}
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Key Capabilities */}
        <section className="py-20 bg-slate-900 border-b border-blue-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Key Capabilities
                </span>
              </h2>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 gap-8">
              {capabilities.map((capability, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.1}>
                  <motion.div
                    className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-blue-500/20 rounded-xl p-8 hover:border-cyan-400/50"
                    whileHover={{ y: -5 }}
                  >
                    <h3 className="text-xl font-bold text-white mb-3">{capability.title}</h3>
                    <p className="text-gray-400 mb-6">{capability.description}</p>
                    <div className="flex items-center gap-4">
                      <motion.div
                        className="text-3xl font-bold text-cyan-400"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                      >
                        {capability.metrics[0]}
                      </motion.div>
                      <p className="text-gray-400 text-sm">{capability.metrics[1]}</p>
                    </div>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Infrastructure Highlights */}
        <section className="py-20 bg-slate-950 border-b border-blue-500/20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Infrastructure Highlights
                </span>
              </h2>
            </ScrollReveal>

            <ScrollReveal>
              <motion.div
                className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-blue-500/20 rounded-xl p-8 space-y-6"
                whileHover={{ borderColor: '#06b6d4' }}
              >
                {[
                  { title: '99.99% Uptime SLA', description: 'Redundant systems across multiple data centers ensure uninterrupted service' },
                  { title: 'Enterprise Security', description: 'ISO 27001 certified with end-to-end encryption and regular security audits' },
                  { title: 'Scalability', description: 'Cloud-native architecture scales to handle 10x growth without performance degradation' },
                  { title: 'Integration Ready', description: 'APIs and webhooks enable seamless integration with your existing systems' },
                  { title: 'Real-Time Processing', description: 'Stream processing of sensor data with sub-second latency' },
                  { title: 'Compliance', description: 'Meets GDPR, HIPAA, and pharma industry compliance requirements' },
                ].map((highlight, idx) => (
                  <motion.div
                    key={idx}
                    className="border-l-2 border-cyan-400/50 pl-6"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <h4 className="font-semibold text-cyan-400 mb-2">{highlight.title}</h4>
                    <p className="text-gray-400">{highlight.description}</p>
                  </motion.div>
                ))}
              </motion.div>
            </ScrollReveal>
          </div>
        </section>

        {/* Data & Analytics */}
        <section className="py-20 bg-slate-900 border-b border-blue-500/20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Data & Analytics Insights
                </span>
              </h2>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { stat: '500GB+', label: 'Data Generated Daily' },
                { stat: '95%', label: 'Predictive Accuracy' },
                { stat: '100+', label: 'Custom Reports' },
              ].map((insight, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.1}>
                  <motion.div
                    className="bg-slate-800/50 backdrop-blur border border-blue-500/20 rounded-lg p-8 text-center hover:border-cyan-400/50"
                    whileHover={{ y: -5 }}
                  >
                    <motion.p
                      className="text-4xl font-bold text-cyan-400 mb-3"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                    >
                      {insight.stat}
                    </motion.p>
                    <p className="text-gray-400">{insight.label}</p>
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
                  Ready for Next-Gen Logistics?
                </span>
              </h2>
              <p className="text-gray-300 text-lg mb-8">
                Leverage our advanced technology platform for maximum efficiency and insights
              </p>
              <Link href="/contact">
                <motion.button
                  className="px-12 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Request API Access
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
