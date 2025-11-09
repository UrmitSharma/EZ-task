import React from 'react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { submitContactForm } from '../lib/api'

const schema = yup.object({
  name: yup.string().required('Name is required').min(2, 'Name must be at least 2 characters'),
  email: yup.string().email('Invalid email format').required('Email is required'),
  phone: yup.string(), // Phone is optional
  message: yup.string().required('Message is required').min(10, 'Message must be at least 10 characters'),
}).required()

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema)
  })

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    setSubmitMessage('')

    try {
      const result = await submitContactForm(data)
      if (result.success) {
        setSubmitMessage('Form Submitted')
        reset()
      } else {
        setSubmitMessage(result.message)
      }
    } catch (error) {
      setSubmitMessage('Failed to submit form. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-16 relative overflow-hidden min-h-screen flex items-center" style={{ backgroundColor: '#fef5f0' }}>
      {/* Mandala Background Pattern - Top Right */}
      <div 
        className="absolute top-0 right-0 opacity-15 z-0"
        style={{
          width: '500px',
          height: '500px',
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='500' height='500' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23d4a574' stroke-width='1.5' opacity='0.7'%3E%3Ccircle cx='250' cy='250' r='230'/%3E%3Ccircle cx='250' cy='250' r='200'/%3E%3Ccircle cx='250' cy='250' r='170'/%3E%3Ccircle cx='250' cy='250' r='140'/%3E%3Ccircle cx='250' cy='250' r='110'/%3E%3Ccircle cx='250' cy='250' r='80'/%3E%3Ccircle cx='250' cy='250' r='50'/%3E%3Cpath d='M250 20 L250 480 M20 250 L480 250'/%3E%3Cpath d='M80 80 L420 420 M420 80 L80 420'/%3E%3Cpath d='M120 120 L380 380 M380 120 L120 380'/%3E%3Cpath d='M250 20 Q370 120 250 220 Q130 120 250 20'/%3E%3Cpath d='M250 220 Q370 320 250 420 Q130 320 250 220'/%3E%3Cpath d='M250 20 Q130 120 250 220 Q370 120 250 20'/%3E%3Cpath d='M250 220 Q130 320 250 420 Q370 320 250 220'/%3E%3Cpath d='M20 250 Q120 130 220 250 Q120 370 20 250'/%3E%3Cpath d='M220 250 Q320 130 420 250 Q320 370 220 250'/%3E%3Cpath d='M20 250 Q120 370 220 250 Q120 130 20 250'/%3E%3Cpath d='M220 250 Q320 370 420 250 Q320 130 220 250'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      {/* Mandala Background Pattern - Bottom Left */}
      <div 
        className="absolute bottom-0 left-0 opacity-15 z-0"
        style={{
          width: '400px',
          height: '400px',
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='400' height='400' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23d4a574' stroke-width='1.5' opacity='0.7'%3E%3Ccircle cx='200' cy='200' r='180'/%3E%3Ccircle cx='200' cy='200' r='150'/%3E%3Ccircle cx='200' cy='200' r='120'/%3E%3Ccircle cx='200' cy='200' r='90'/%3E%3Ccircle cx='200' cy='200' r='60'/%3E%3Ccircle cx='200' cy='200' r='30'/%3E%3Cpath d='M200 20 L200 380 M20 200 L380 200'/%3E%3Cpath d='M60 60 L340 340 M340 60 L60 340'/%3E%3Cpath d='M200 20 Q300 100 200 180 Q100 100 200 20'/%3E%3Cpath d='M200 180 Q300 260 200 340 Q100 260 200 180'/%3E%3Cpath d='M20 200 Q100 100 180 200 Q100 300 20 200'/%3E%3Cpath d='M180 200 Q260 100 340 200 Q260 300 180 200'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16">
        {/* Contact Us Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#2c3e50' }}>
            Contact Us
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Section - Descriptive Text */}
          <div className="space-y-6">
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed" style={{ fontFamily: 'sans-serif' }}>
              Whether you have an idea, a question, or simply want to explore how we can work together, we're just a message away. Let's catch up over coffee. Great stories always begin with a good conversation.
            </p>
          </div>

          {/* Right Section - Contact Form */}
          <div className="space-y-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#2c3e50', fontFamily: 'serif, Georgia, Cambria' }}>
                Join the Story
              </h2>
              <p className="text-lg md:text-xl text-gray-700 mb-8" style={{ fontFamily: 'sans-serif' }}>
                Ready to bring your vision to life? Let's talk.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <input
                  type="text"
                  id="name"
                  {...register('name')}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                  placeholder="Your name*"
                />
                {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
              </div>
              
              <div>
                <input
                  type="email"
                  id="email"
                  {...register('email')}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                  placeholder="Your email*"
                />
                {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
              </div>
              
              <div>
                <input
                  type="tel"
                  id="phone"
                  {...register('phone')}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                  placeholder="Phone"
                />
                {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>}
              </div>
              
              <div>
                <textarea
                  id="message"
                  rows={5}
                  {...register('message')}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 resize-vertical transition-colors"
                  placeholder="Your message*"
                />
                {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>}
              </div>
              
              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Submit'}
                </button>
              </div>

              {submitMessage && (
                <div className={`p-4 rounded-lg ${submitMessage === 'Form Submitted' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                  {submitMessage}
                </div>
              )}

              {/* Contact Information */}
              <div className="pt-6 border-t border-gray-300">
                <div className="flex flex-col md:flex-row md:items-center md:gap-4 text-gray-700" style={{ fontFamily: 'sans-serif' }}>
                  <span>contact@ezlabs.com</span>
                  <span className="hidden md:inline">|</span>
                  <span>+91 98736 84567</span>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}