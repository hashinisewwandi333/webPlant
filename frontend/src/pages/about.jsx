import React from 'react'
import { assets } from '../assets/assets'
import NewsLetterBox from'../components/NewsLetterBox'

const About = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16 text-gray-800">
      {/* Title */}
      <h1 className="text-4xl font-bold text-center mb-12 text-green-700">
        About Us
      </h1>

      {/* Image */}
      <div className="mb-10 flex justify-center">
        <img
          src={assets.about}
          alt="About Plant Gallery"
          className="rounded-xl shadow-lg w-full max-w-3xl object-cover"
        />
      </div>

      {/* Intro Section */}
      <div className="space-y-6 text-lg leading-relaxed">
        <p>
          Welcome to <span className="font-semibold text-green-700">Plant Gallery</span> – where we nurture your love for nature by bringing it closer to you, one plant at a time. 🌱
        </p>

        <p>
          Founded on the belief that everyone deserves to have a piece of nature in their lives – regardless of schedule or space – Plant Gallery is more than just a plant store. It's a lifestyle movement towards greener, more vibrant living spaces across Sri Lanka.
        </p>
      </div>

      {/* What We Offer */}
      <div className="mt-16">
        <h2 className="text-3xl font-semibold text-green-800 mb-4">What We Offer</h2>
        <p className="text-lg leading-relaxed">
          We offer a curated collection of indoor and outdoor plants, eco-friendly pots, care essentials, and personalized plant styling solutions. Whether you’re a beginner or a seasoned plant parent, we’ve got everything you need to grow your own green space with confidence and ease.
        </p>
      </div>

      {/* Our Promise */}
      <div className="mt-12">
        <h2 className="text-3xl font-semibold text-green-800 mb-4">Our Promise</h2>
        <p className="text-lg leading-relaxed">
          At Plant Gallery, we are committed to quality, sustainability, and exceptional service. Every plant is hand-picked and nurtured with care. We promise to guide you every step of the way with tips, support, and inspiration to help your plants thrive.
        </p>
      </div>

      {/* Join Our Green Community */}
      <div className="mt-12">
        <h2 className="text-3xl font-semibold text-green-800 mb-4">Join Our Green Community</h2>
        <p className="text-lg leading-relaxed">
          Join thousands of Sri Lankans who’ve embraced the joy of indoor gardening. Follow us on social media, share your plant stories, and be part of a community that’s growing greener every day. Let’s cultivate joy, one leaf at a time! 🍃
        </p>
      </div>

      {/* Footer CTA */}
      <div className="mt-16 text-center">
        <p className="text-xl font-medium mb-4">
          Ready to bring more green into your life?
        </p>
        
      </div>
      <NewsLetterBox/>
    </div>

  )
}

export default About
