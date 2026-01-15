"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Network, Server, Monitor, Camera, HardDrive, Code } from "lucide-react"

const skills = [
  {
    name: "Networking",
    level: "Expert",
    icon: Network,
    description: "Enterprise routing, switching, firewalls",
  },
  {
    name: "Linux Servers",
    level: "Advanced",
    icon: Server,
    description: "Ubuntu, CentOS, system administration",
  },
  {
    name: "Windows Server",
    level: "Advanced",
    icon: Monitor,
    description: "Active Directory, Group Policy, DNS",
  },
  {
    name: "CCTV & Surveillance",
    level: "Expert",
    icon: Camera,
    description: "AI analytics, NVR/DVR, IP cameras",
  },
  {
    name: "IT Infrastructure",
    level: "Expert",
    icon: HardDrive,
    description: "Data centers, cabling, hardware",
  },
  {
    name: "Python",
    level: "Intermediate",
    icon: Code,
    description: "Automation, scripting, tools",
  },
]

const levelColors: Record<string, string> = {
  Beginner: "text-muted-foreground",
  Intermediate: "text-yellow-400",
  Advanced: "text-emerald-400",
  Expert: "text-primary",
}

export default function SkillsSection() {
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
            Skills & Expertise
          </h2>
          <div className="w-16 h-px bg-primary mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="glass rounded-xl p-4 md:p-6 group cursor-default"
            >
              <div className="flex items-start gap-3 md:gap-4">
                <div className="p-2 md:p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                  <skill.icon className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1 md:mb-2 gap-2">
                    <h3 className="text-base md:text-lg font-semibold text-foreground truncate">{skill.name}</h3>
                    <span className={`text-xs md:text-sm font-medium ${levelColors[skill.level]} shrink-0`}>
                      {skill.level}
                    </span>
                  </div>
                  <p className="text-xs md:text-sm text-muted-foreground">{skill.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
