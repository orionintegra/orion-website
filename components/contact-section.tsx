"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Mail, Phone, Linkedin, Instagram } from "lucide-react"

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "integraorion@gmail.com",
    href: "mailto:integraorion@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 62003 99921",
    href: "tel:+916200399921",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Connect on LinkedIn",
    href: "https://linkedin.com/in/mdsnz",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@ig_snz",
    href: "https://instagram.com/ig_snz",
  },
]

export default function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-20 md:py-32 px-4 relative" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 font-[family-name:var(--font-display)]">
            Get In Touch
          </h2>
          <div className="w-16 h-px bg-primary mx-auto mb-4 md:mb-6" />
          <p className="text-sm md:text-base text-muted-foreground max-w-md mx-auto px-4">
            Open to discussing projects, opportunities, or just connecting with fellow professionals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
          {contacts.map((contact, index) => (
            <motion.a
              key={contact.label}
              href={contact.href}
              target={contact.href.startsWith("http") ? "_blank" : undefined}
              rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="glass rounded-xl p-4 md:p-6 flex items-center gap-3 md:gap-4 group cursor-pointer"
            >
              <div className="p-2 md:p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                <contact.icon className="w-4 h-4 md:w-5 md:h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-wider mb-0.5 md:mb-1">
                  {contact.label}
                </div>
                <div className="text-sm md:text-base text-foreground group-hover:text-primary transition-colors truncate">
                  {contact.value}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
