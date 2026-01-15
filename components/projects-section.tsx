"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Building2, Warehouse, Factory, ShieldCheck } from "lucide-react"

const projects = [
  {
    title: "Enterprise Network Overhaul",
    description:
      "Complete redesign and deployment of network infrastructure for a 200+ employee corporate office, including redundant links and VLAN segmentation.",
    icon: Building2,
    tags: ["Networking", "Enterprise"],
  },
  {
    title: "Warehouse Surveillance System",
    description:
      "Installation and configuration of 50+ IP cameras with AI-powered analytics for intrusion detection and inventory monitoring.",
    icon: Warehouse,
    tags: ["CCTV", "AI Analytics"],
  },
  {
    title: "Industrial IT Infrastructure",
    description:
      "End-to-end IT setup for manufacturing facility including server room design, structured cabling, and network security implementation.",
    icon: Factory,
    tags: ["Infrastructure", "Security"],
  },
  {
    title: "Multi-Site Security Deployment",
    description:
      "Centralized surveillance management system across 5 locations with remote monitoring capabilities and automated alerts.",
    icon: ShieldCheck,
    tags: ["Multi-Site", "Monitoring"],
  },
]

export default function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-20 md:py-32 px-4 relative" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 font-[family-name:var(--font-display)]">
            Work Highlights
          </h2>
          <div className="w-16 h-px bg-primary mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -4 }}
              className="glass rounded-xl p-5 md:p-8 group"
            >
              <div className="flex items-start gap-3 md:gap-4 mb-3 md:mb-4">
                <div className="p-2 md:p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors shrink-0">
                  <project.icon className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-foreground pt-1 md:pt-2">{project.title}</h3>
              </div>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-3 md:mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 md:px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
