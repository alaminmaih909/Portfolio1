"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Code, Server, Smartphone } from "lucide-react"

export default function Service() {
  const services = [
    {
      title: "Full Stack Web Development",
      icon: <Code className="h-6 w-6 text-blue-600" />,
      description: "Build modern, fast, and scalable web apps using MERN Stack (MongoDB, Express, React, Node.js)."
    },
    {
      title: "REST API Development",
      icon: <Server className="h-6 w-6 text-green-600" />,
      description: "Secure and scalable REST API with authentication, validation, and clean architecture."
    },
    {
      title: "Responsive UI Design",
      icon: <Smartphone className="h-6 w-6 text-purple-600" />,
      description: "Design pixel-perfect, mobile-friendly UI using Tailwind CSS or Bootstrap."
    },
  ]

  return (
    <section id="service" className="w-full px-4 md:px-8 py-20 bg-white">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10">
          My Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8 text-left">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-50 p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="flex items-center gap-3 mb-4">
                {service.icon}
                <h3 className="text-xl font-semibold text-gray-800">{service.title}</h3>
              </div>
              <p className="text-gray-600 text-sm">{service.description}</p>
            </div>
          ))}
        </div>

        {/* Optional CTA */}
        <div className="mt-12">
          <Button asChild>
            <a href="#contact">Hire Me</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
