"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export default function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-32 px-4 relative" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-[family-name:var(--font-display)]">
            About
          </h2>
          <div className="w-16 h-px bg-primary mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass rounded-2xl p-8 md:p-12"
        >
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
            A dedicated Network Engineer with over 5 years of hands-on experience in designing, deploying, and
            maintaining enterprise-grade IT infrastructure. Specialized in building robust network architectures and
            implementing AI-powered surveillance systems.
          </p>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Known for delivering reliable solutions in high-stakes environments—from corporate networks to large-scale
            CCTV deployments. Every project is approached with precision, ensuring systems that are secure, scalable,
            and built to last.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
