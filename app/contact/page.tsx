'use client'

import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Send, Clock } from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { PageWrapper, ScrollReveal } from '@/components/animations'
import * as React from 'react'

export default function Contact() {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Address',
      details: ['B1-1001, Marathon Innova', 'Lower Parel, Mumbai – 400013', 'India'],
    },
    {
      icon: Phone,
      title: 'Phone',
      details: ['+91 (123) 456-7890', '+91 (987) 654-3210'],
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@coldrush.com', 'support@coldrush.com'],
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Mon - Fri: 9:00 AM - 6:00 PM', 'Sat - Sun: 10:00 AM - 4:00 PM', 'IST'],
    },
  ]

  const departments = [
    { name: 'Sales & Partnerships', email: 'sales@coldrush.com' },
    { name: 'Operations Support', email: 'operations@coldrush.com' },
    { name: 'Investor Relations', email: 'investors@coldrush.com' },
    { name: 'Technical Support', email: 'support@coldrush.com' },
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('[v0] Form submitted:', formData)
    // Show success message
    alert(`Thank you ${formData.name}! Your message has been sent. We'll get back to you soon.`)
    // Reset form
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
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
                  Get In Touch
                </span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                We're here to help. Reach out with any questions about our services or to schedule a consultation
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Information Cards */}
        <section className="py-20 bg-slate-900 border-b border-blue-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {contactInfo.map((info, idx) => {
                const Icon = info.icon
                return (
                  <ScrollReveal key={idx} delay={idx * 0.1}>
                    <motion.div
                      className="bg-slate-800/50 backdrop-blur border border-blue-500/20 rounded-lg p-6 hover:border-cyan-400/50"
                      whileHover={{ y: -5 }}
                    >
                      <Icon className="w-10 h-10 text-cyan-400 mb-4" />
                      <h3 className="text-lg font-semibold text-white mb-3">{info.title}</h3>
                      <div className="space-y-2">
                        {info.details.map((detail, didx) => (
                          <p key={didx} className="text-gray-400 text-sm">
                            {detail}
                          </p>
                        ))}
                      </div>
                    </motion.div>
                  </ScrollReveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* Main Contact Section */}
        <section className="py-20 bg-slate-950 border-b border-blue-500/20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Form */}
              <ScrollReveal>
                <motion.div
                  className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-blue-500/20 rounded-xl p-8"
                  whileHover={{ borderColor: '#06b6d4' }}
                >
                  <h2 className="text-3xl font-bold text-white mb-6">Send us a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Name */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                    >
                      <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full px-4 py-2 bg-slate-700/50 border border-blue-500/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-colors"
                      />
                    </motion.div>

                    {/* Email */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 }}
                    >
                      <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        className="w-full px-4 py-2 bg-slate-700/50 border border-blue-500/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-colors"
                      />
                    </motion.div>

                    {/* Phone */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 }}
                    >
                      <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 (123) 456-7890"
                        className="w-full px-4 py-2 bg-slate-700/50 border border-blue-500/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-colors"
                      />
                    </motion.div>

                    {/* Subject */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 }}
                    >
                      <label className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="How can we help?"
                        className="w-full px-4 py-2 bg-slate-700/50 border border-blue-500/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-colors"
                      />
                    </motion.div>

                    {/* Message */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 }}
                    >
                      <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us more about your inquiry..."
                        rows={4}
                        className="w-full px-4 py-2 bg-slate-700/50 border border-blue-500/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                      />
                    </motion.div>

                    {/* Submit Button */}
                    <motion.button
                      type="submit"
                      className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 flex items-center justify-center gap-2"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 }}
                    >
                      <Send className="w-5 h-5" />
                      Send Message
                    </motion.button>
                  </form>
                </motion.div>
              </ScrollReveal>

              {/* Quick Links */}
              <ScrollReveal delay={0.2}>
                <div className="space-y-8">
                  {/* Departments */}
                  <motion.div
                    className="bg-slate-800/50 backdrop-blur border border-blue-500/20 rounded-lg p-6 hover:border-cyan-400/50"
                    whileHover={{ y: -5 }}
                  >
                    <h3 className="text-2xl font-bold text-white mb-6">Contact Departments</h3>
                    <div className="space-y-4">
                      {departments.map((dept, idx) => (
                        <motion.a
                          key={idx}
                          href={`mailto:${dept.email}`}
                          className="block p-4 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors"
                          whileHover={{ x: 5 }}
                        >
                          <p className="font-semibold text-white">{dept.name}</p>
                          <p className="text-cyan-400 text-sm">{dept.email}</p>
                        </motion.a>
                      ))}
                    </div>
                  </motion.div>

                  {/* Map Placeholder */}
                  <motion.div
                    className="bg-slate-800/50 backdrop-blur border border-blue-500/20 rounded-lg p-6 h-64 flex items-center justify-center hover:border-cyan-400/50"
                    whileHover={{ borderColor: '#06b6d4' }}
                  >
                    <div className="text-center">
                      <MapPin className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
                      <p className="text-gray-300 font-medium">View on Map</p>
                      <p className="text-gray-400 text-sm mt-2">Lower Parel, Mumbai - 400013</p>
                    </div>
                  </motion.div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-slate-900 border-b border-blue-500/20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Frequently Asked Questions
                </span>
              </h2>
            </ScrollReveal>

            <div className="space-y-4">
              {[
                {
                  q: 'What regions do you service?',
                  a: 'We operate 12 locations across India with coverage in all major logistics hubs including Mumbai, Delhi, Bangalore, Chennai, and more.',
                },
                {
                  q: 'How do I track my shipment?',
                  a: 'You can track your shipment in real-time through our mobile app or web portal using your tracking ID.',
                },
                {
                  q: 'What are your rates?',
                  a: 'Rates vary based on volume, distance, and temperature requirements. Contact our sales team for a custom quote.',
                },
                {
                  q: 'Do you offer dedicated vehicles?',
                  a: 'Yes, we offer FTL (Full Truckload) services with dedicated vehicles for large consignments.',
                },
              ].map((faq, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.1}>
                  <motion.div
                    className="bg-slate-800/50 backdrop-blur border border-blue-500/20 rounded-lg p-6 hover:border-cyan-400/50"
                    whileHover={{ x: 5 }}
                  >
                    <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
                    <p className="text-gray-400 text-sm">{faq.a}</p>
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
                  Ready to Get Started?
                </span>
              </h2>
              <p className="text-gray-300 text-lg mb-8">
                Schedule a consultation with our team to discuss your logistics needs
              </p>
              <motion.button
                className="px-12 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Schedule Consultation
              </motion.button>
            </ScrollReveal>
          </div>
        </section>
      </PageWrapper>
      <Footer />
    </>
  )
}
