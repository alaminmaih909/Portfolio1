"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function Work() {
  const projects = [
    {
      name: "E-Commerce App (Backend)",
      description: "A full-featured e-commerce website with shopping cart, user auth, and payment integration.",
      tech: ["express.js", "MongoDB"],
      live: "",
      code: "https://github.com/alaminmaih909/eCommerce_backend"
    },
    {
      name: "Inventory & POS System (Backend)",
      description: "Inventory and point-of-sale system for small businesses with reporting and customer modules. It is supscription based multi user inventory and pos management system.",
      tech: [ "Express.js", "MongoDB"],
      live: "",
      code: "https://github.com/alaminmaih909/inventory-pos-backend"
    },
  ]

  return (
    <section id="work" className="w-full px-4 md:px-8 py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-gray-900">
          My Work
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {project.name}
                </h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <Badge key={i} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 mt-4">
                {project.live && (
                  <Button asChild size="sm">
                    <a href={project.live} target="_blank" rel="noopener noreferrer">
                      View Live
                    </a>
                  </Button>
                )}
                <Button variant="outline" asChild size="sm">
                  <a href={project.code} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
