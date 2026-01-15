"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Clock, Briefcase, Camera, Server } from "lucide-react"

const stats = [
  {
    label: "Experience",
    value: "5+",
    unit: "Years",
    icon: Clock,
  },
  {
    label: "Projects",
    value: "10+",
    unit: "Completed",
    icon: Briefcase,
  },
  {
    label: "Cameras Deployed",
    value: "150+",
    unit: "Units",
    icon: Camera,
  },
  {
    label: "Servers Managed",
    value: "25+",
    unit: "Systems",
    icon: Server,
  },
]

export default function DashboardSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-20 md:py-32 px-4 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 font-[family-name:var(--font-display)]">
            Career Snapshot
          </h2>
          <div className="w-16 h-px bg-primary mx-auto" />
        </motion.div>

        <div className="grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass rounded-xl p-4 md:p-8 text-center glow-border"
            >
              <div className="inline-flex p-2 md:p-3 rounded-lg bg-primary/10 text-primary mb-3 md:mb-4">
                <stat.icon className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-1 font-[family-name:var(--font-display)]">
                {stat.value}
              </div>
              <div className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-wider mb-1">
                {stat.unit}
              </div>
              <div className="text-xs md:text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-8 md:mt-12 grid grid-cols-3 gap-2 max-w-md mx-auto"
        >
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="h-1 rounded-full bg-primary/20"
              style={{
                opacity: 0.2 + (i / 12) * 0.8,
              }}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
