"use client"

import { useEffect, useState } from "react"

interface TextGenerateEffectProps {
  words: string
  speed?: number // typing speed in ms
}

export function TextGenerateEffect({ words, speed = 50 }: TextGenerateEffectProps) {
  const [displayedText, setDisplayedText] = useState("")
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (index < words.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + words[index])
        setIndex((prev) => prev + 1)

        // 🔊 Play typewriter sound
        const audio = new Audio("/type-sound.mp3")
        audio.volume = 0.3
        audio.play().catch(() => { }) // avoid error if autoplay is blocked
      }, speed)

      return () => clearTimeout(timeout)
    }
  }, [index, words, speed])

  return <span>{displayedText}</span>
}
