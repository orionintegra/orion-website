"use client"

import type React from "react"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState, useCallback } from "react"
import { Zap, Volume2, VolumeX } from "lucide-react"

const useGameSounds = () => {
  const audioContextRef = useRef<AudioContext | null>(null)
  const [soundEnabled, setSoundEnabled] = useState(true)

  const initAudio = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
    }
    if (audioContextRef.current.state === "suspended") {
      audioContextRef.current.resume()
    }
    return audioContextRef.current
  }, [])

  const playMoveSound = useCallback(() => {
    if (!soundEnabled) return
    const ctx = initAudio()
    if (!ctx) return

    const oscillator = ctx.createOscillator()
    const gainNode = ctx.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(ctx.destination)

    oscillator.type = "sine"
    oscillator.frequency.setValueAtTime(400, ctx.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.1)

    gainNode.gain.setValueAtTime(0.3, ctx.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1)

    oscillator.start(ctx.currentTime)
    oscillator.stop(ctx.currentTime + 0.1)
  }, [soundEnabled, initAudio])

  const playScoreSound = useCallback(() => {
    if (!soundEnabled) return
    const ctx = initAudio()
    if (!ctx) return

    const oscillator = ctx.createOscillator()
    const gainNode = ctx.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(ctx.destination)

    oscillator.type = "sine"
    oscillator.frequency.setValueAtTime(523, ctx.currentTime)
    oscillator.frequency.setValueAtTime(659, ctx.currentTime + 0.1)
    oscillator.frequency.setValueAtTime(784, ctx.currentTime + 0.2)

    gainNode.gain.setValueAtTime(0.3, ctx.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3)

    oscillator.start(ctx.currentTime)
    oscillator.stop(ctx.currentTime + 0.3)
  }, [soundEnabled, initAudio])

  const playStreakSound = useCallback(() => {
    if (!soundEnabled) return
    const ctx = initAudio()
    if (!ctx) return

    const notes = [523, 659, 784, 1047]
    notes.forEach((freq, i) => {
      const oscillator = ctx.createOscillator()
      const gainNode = ctx.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(ctx.destination)

      oscillator.type = "sine"
      oscillator.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.1)

      gainNode.gain.setValueAtTime(0.25, ctx.currentTime + i * 0.1)
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.1 + 0.15)

      oscillator.start(ctx.currentTime + i * 0.1)
      oscillator.stop(ctx.currentTime + i * 0.1 + 0.15)
    })
  }, [soundEnabled, initAudio])

  const playStartSound = useCallback(() => {
    if (!soundEnabled) return
    const ctx = initAudio()
    if (!ctx) return

    const oscillator = ctx.createOscillator()
    const gainNode = ctx.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(ctx.destination)

    oscillator.type = "triangle"
    oscillator.frequency.setValueAtTime(300, ctx.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.2)

    gainNode.gain.setValueAtTime(0.3, ctx.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25)

    oscillator.start(ctx.currentTime)
    oscillator.stop(ctx.currentTime + 0.25)
  }, [soundEnabled, initAudio])

  return { playMoveSound, playScoreSound, playStreakSound, playStartSound, soundEnabled, setSoundEnabled, initAudio }
}

export default function MiniGame() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [score, setScore] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [targetPosition, setTargetPosition] = useState({ x: 50, y: 50 })
  const [streak, setStreak] = useState(0)

  const { playMoveSound, playScoreSound, playStreakSound, playStartSound, soundEnabled, setSoundEnabled, initAudio } =
    useGameSounds()

  const moveTarget = useCallback(() => {
    setTargetPosition({
      x: Math.random() * 80 + 10,
      y: Math.random() * 70 + 15,
    })
    playMoveSound()
  }, [playMoveSound])

  const handleClick = () => {
    if (!isPlaying) {
      initAudio()
      playStartSound()
      setIsPlaying(true)
      setScore(0)
      setStreak(0)
      moveTarget()
      return
    }
  }

  const handleTargetClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    const newStreak = streak + 1

    if (newStreak % 5 === 0) {
      playStreakSound()
    } else {
      playScoreSound()
    }

    setScore((prev) => prev + 1 + Math.floor(streak / 5))
    setStreak(newStreak)
    moveTarget()
  }

  return (
    <section className="py-20 md:py-32 px-4 relative" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-6 md:mb-8"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 font-[family-name:var(--font-display)]">
            Quick Break
          </h2>
          <p className="text-sm md:text-base text-muted-foreground">Test your reflexes</p>
          <div className="w-16 h-px bg-primary mx-auto mt-4" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass rounded-2xl p-4 md:p-8"
        >
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <div className="text-xs md:text-sm text-muted-foreground">
              Score: <span className="text-foreground font-bold text-base md:text-lg">{score}</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-xs md:text-sm text-muted-foreground">
                Streak: <span className="text-primary font-bold">{streak}</span>
              </div>
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="p-2 rounded-lg bg-background/50 border border-border hover:bg-background/80 transition-colors"
                aria-label={soundEnabled ? "Mute sounds" : "Enable sounds"}
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-primary" />
                ) : (
                  <VolumeX className="w-4 h-4 text-muted-foreground" />
                )}
              </button>
            </div>
          </div>

          <div
            onClick={handleClick}
            className="relative h-48 sm:h-64 md:h-80 rounded-xl bg-background/50 border border-border cursor-pointer overflow-hidden"
          >
            {!isPlaying ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <Zap className="w-10 h-10 md:w-12 md:h-12 text-primary mx-auto mb-3 md:mb-4" />
                  <p className="text-sm md:text-base text-muted-foreground">Tap to start</p>
                </div>
              </div>
            ) : (
              <motion.button
                onClick={handleTargetClick}
                className="absolute w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30"
                style={{
                  left: `${targetPosition.x}%`,
                  top: `${targetPosition.y}%`,
                  transform: "translate(-50%, -50%)",
                }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
              >
                <Zap className="w-4 h-4 md:w-5 md:h-5 text-primary-foreground" />
              </motion.button>
            )}
          </div>

          <p className="text-center text-[10px] md:text-xs text-muted-foreground mt-3 md:mt-4">
            Tap the target as fast as you can. Streak bonus every 5 hits!
          </p>
        </motion.div>
      </div>
    </section>
  )
}
