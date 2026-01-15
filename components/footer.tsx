"use client"

import { motion } from "framer-motion"

export default function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-border/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div className="text-sm text-muted-foreground">© 2026 Md Shahnawaz. All rights reserved.</div>
          <div className="text-xs text-muted-foreground/60">Built with precision.</div>
        </motion.div>
      </div>
    </footer>
  )
}
