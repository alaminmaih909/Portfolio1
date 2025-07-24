"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function About() {
  return (
    <section id="about" className="w-full px-4 md:px-8 py-20 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          About Me
        </h2>
        <p className="text-gray-600 text-base md:text-lg mb-8">
          I'm a passionate Full-Stack Developer(JavaScript) from Bangladesh with a strong focus on building fast, scalable, and user-friendly web applications. I love turning real-world problems into smart web solutions using modern technologies.
        </p>

        {/* Highlights */}
        <div className="text-left grid md:grid-cols-2 gap-6 mb-10">
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Experience</h3>
            <p className="text-gray-600">
              1.5+ years of hands-on experience building full-stack applications using React, Node.js, and MongoDB.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">What I Offer</h3>
            <ul className="list-disc pl-5 text-gray-600">
              <li>Clean and Maintainable Code</li>
              <li>Fully Responsive Design</li>
              <li>API Development & Integration</li>
              <li>Fast Delivery & Ongoing Support</li>
            </ul>
          </div>
        </div>

        {/* Skills */}
        <div className="mb-10">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Tech Stack</h3>
          <div className="flex flex-wrap justify-center gap-2">
            <Badge variant="outline">React</Badge>
            <Badge variant="outline">Next.js</Badge>
            <Badge variant="outline">Node.js</Badge>
            <Badge variant="outline">Express.js</Badge>
            <Badge variant="outline">MongoDB</Badge>
            <Badge variant="outline">Tailwind CSS</Badge>
            <Badge variant="outline">JavaScript</Badge>
          </div>
        </div>

        {/* Resume Download Button */}
          { /* <Button asChild>
          <a href="/AlaminMiah-Resume.pdf" download>
            Download Resume
          </a>
        </Button> */}
      </div>
    </section>
  )
}
