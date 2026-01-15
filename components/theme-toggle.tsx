"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Sun, Moon } from "lucide-react"

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const htmlEl = document.documentElement
    const hasDarkClass = htmlEl.classList.contains("dark")
    const saved = localStorage.getItem("theme")

    if (saved === "light") {
      setIsDark(false)
      htmlEl.classList.remove("dark")
    } else if (saved === "dark" || hasDarkClass) {
      setIsDark(true)
      htmlEl.classList.add("dark")
    }
  }, [])

  const toggleTheme = () => {
    const htmlEl = document.documentElement
    const newIsDark = !isDark
    setIsDark(newIsDark)

    if (newIsDark) {
      htmlEl.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      htmlEl.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }

  if (!mounted) {
    return (
      <div className="fixed top-4 right-4 z-50 p-3 rounded-full bg-card border border-border">
        <div className="w-5 h-5" />
      </div>
    )
  }

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
      onClick={toggleTheme}
      className="fixed top-4 right-4 z-50 p-3 rounded-full bg-card/80 backdrop-blur-md border border-border hover:border-primary/50 transition-all duration-300 shadow-lg hover:shadow-primary/20"
      aria-label="Toggle theme"
    >
      <motion.div
        initial={false}
        animate={{ rotate: isDark ? 0 : 180 }}
        transition={{ duration: 0.4, type: "spring", stiffness: 200 }}
      >
        {isDark ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
      </motion.div>
    </motion.button>
  )
}
