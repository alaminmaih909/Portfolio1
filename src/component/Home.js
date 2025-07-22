"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Home() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 md:px-12 bg-gray-50 mt-12">
      <div className="flex flex-col-reverse md:flex-row items-center gap-10 max-w-6xl w-full">

        {/* Left Side: Text */}
        <div className="text-center md:text-left flex-1">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Hi, I'm <span className="text-blue-600">Alamin Miah</span>
          </h1>
          <h2 className="text-xl md:text-2xl text-gray-700 mb-6">
            Full-Stack Web Developer (JavaScript). Specialize in Node.js (Backend) 
          </h2>
          <p className="text-gray-600 mb-6">
            I build fast, scalable, and modern web applications using React, Node.js, MongoDB, and Express.
            I love turning complex ideas into real-world web solutions.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button asChild>
              <a href="#contact">Contact Now</a>
            </Button>
            <Button variant="outline" asChild>
              <a href="#work">View Work</a>
            </Button>
          </div>
        </div>

        {/* Right Side: Image */}
        <div className="flex-1 flex justify-center">
          <Image
            src="/profile.png" // তুমি চাইলে তোমার ছবির লিংক বা local ফাইল দাও
            alt="Profile"
            width={400}
            height={400}
            className="rounded-full object-cover shadow-lg"
          />
        </div>
      </div>
    </section>
  )
}
