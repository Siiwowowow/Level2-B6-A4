'use client'

import Image from 'next/image'
import React, { useState, useEffect } from 'react'

export default function HomeCarousel() {
  const slides = [
    {
      src: "/images/slide1.jpg",
      title: "আমাদের সেরা সেবা",
      description: "সর্বোচ্চ মানের সেবা ও পরিষেবা যা আপনাকে দেবে অসাধারণ অভিজ্ঞতা"
    },
    {
      src: "/images/slide2.jpg",
      title: "দ্রুত ডেলিভারি",
      description: "আমাদের দ্রুত সেবা আপনাকে সময় বাঁচাতে সাহায্য করবে"
    },
    {
      src: "/images/slide3.jpg",
      title: "গ্রাহক সন্তুষ্টি",
      description: "আপনার সন্তুষ্টি আমাদের মূল লক্ষ্য এবং অগ্রাধিকার"
    },
  ]

  const [current, setCurrent] = useState(0)

  // Auto-play
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [slides.length])

  const nextSlide = () => setCurrent((current + 1) % slides.length)
  const prevSlide = () => setCurrent((current - 1 + slides.length) % slides.length)

  return (
    <div className="w-full flex justify-center mt-10 mb-6">
      <div className="relative w-full max-w-7xl h-[300px] sm:h-[400px] md:h-[450px] lg:h-[500px] overflow-hidden rounded-lg">

        {/* Image */}
        <Image
          src={slides[current].src}
          alt={slides[current].title}
          fill
          className="object-cover transition-all duration-700 ease-in-out"
          quality={100}
          sizes="100vw"
        />

        {/* Full gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent z-10"></div>

        {/* Centered text on top */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center z-20 px-4">
          <h2 className="text-white text-lg sm:text-xl md:text-2xl font-bold">
            {slides[current].title}
          </h2>
          <p className="text-white text-sm sm:text-base md:text-lg mt-2">
            {slides[current].description}
          </p>
        </div>

        {/* Previous Button */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-2 -translate-y-1/2 bg-black/50 text-white px-3 py-1 rounded-full z-30"
        >
          ❮
        </button>

        {/* Next Button */}
        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-2 -translate-y-1/2 bg-black/50 text-white px-3 py-1 rounded-full z-30"
        >
          ❯
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 w-full flex justify-center space-x-2 z-30">
          {slides.map((_, idx) => (
            <span
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`h-2 w-2 rounded-full cursor-pointer ${
                idx === current ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
