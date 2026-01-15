"use client"

import { useState } from "react"

import type React from "react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import { Upload, X, ImageIcon } from "lucide-react"

const galleryPhotos = [
  {
    src: "/images/profile.jpeg",
    alt: "Professional Profile",
    caption: "Profile",
  },
  {
    src: "/images/office.jpeg",
    alt: "At Orion Integra Office",
    caption: "Office",
  },
  {
    src: "/images/data-20center.jpeg",
    alt: "Working in Data Center",
    caption: "Data Center",
  },
]

export default function PhotoGallery() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [photos, setPhotos] = useState<string[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    const newPhotos: string[] = []
    const filesToProcess = Math.min(files.length, 3 - photos.length)

    for (let i = 0; i < filesToProcess; i++) {
      const file = files[i]
      if (file.type.startsWith("image/")) {
        const reader = new FileReader()
        reader.onload = (event) => {
          if (event.target?.result) {
            newPhotos.push(event.target.result as string)
            if (newPhotos.length === filesToProcess) {
              setPhotos((prev) => [...prev, ...newPhotos].slice(0, 3))
            }
          }
        }
        reader.readAsDataURL(file)
      }
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index))
  }

  const triggerUpload = () => {
    fileInputRef.current?.click()
  }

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
            Photo Gallery
          </h2>
          <div className="w-16 h-px bg-primary mx-auto mb-4 md:mb-6" />
          <p className="text-sm md:text-base text-muted-foreground max-w-md mx-auto px-4">
            Moments from my professional journey
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass rounded-2xl p-4 md:p-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {galleryPhotos.map((photo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="relative aspect-square group"
              >
                <div className="relative w-full h-full overflow-hidden rounded-xl">
                  <Image
                    src={photo.src || "/placeholder.svg"}
                    alt={photo.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-white text-sm font-medium">{photo.caption}</p>
                  </div>
                </div>
              </motion.div>
            ))}
            {[0, 1, 2].map((index) => (
              <motion.div
                key={index + galleryPhotos.length}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * (index + galleryPhotos.length) }}
                className="relative aspect-square"
              >
                {photos[index] ? (
                  <div className="relative w-full h-full group">
                    <Image
                      src={photos[index] || "/placeholder.svg"}
                      alt={`Uploaded photo ${index + 1}`}
                      fill
                      className="rounded-xl object-cover"
                    />
                    <button
                      onClick={() => removePhoto(index)}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-background/80 text-foreground opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive hover:text-destructive-foreground"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={triggerUpload}
                    disabled={photos.length >= 3}
                    className="w-full h-full rounded-xl border-2 border-dashed border-border hover:border-primary/50 transition-colors flex flex-col items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed bg-background/30"
                  >
                    {photos.length >= 3 ? (
                      <ImageIcon className="w-8 h-8 text-muted-foreground" />
                    ) : (
                      <>
                        <Upload className="w-8 h-8 text-muted-foreground" />
                        <span className="text-xs md:text-sm text-muted-foreground">Upload Photo</span>
                      </>
                    )}
                  </button>
                )}
              </motion.div>
            ))}
          </div>

          <input ref={fileInputRef} type="file" accept="image/*" multiple onChange={handleUpload} className="hidden" />

          <p className="text-center text-[10px] md:text-xs text-muted-foreground mt-4 md:mt-6">
            {photos.length + galleryPhotos.length}/{galleryPhotos.length + 3} photos uploaded. Click any empty slot to
            add a photo.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
