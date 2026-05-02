'use client'
import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'

interface TypingTextProps {
  texts: readonly string[]
  className?: string
  typingSpeed?: number
  deletingSpeed?: number
  pauseDuration?: number
}

export const TypingText = ({
  texts,
  className,
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseDuration = 2000
}: TypingTextProps) => {
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [loopNum, setLoopNum] = useState(0)

  useEffect(() => {
    if (texts.length === 0) return

    let timer: NodeJS.Timeout
    const i = loopNum % texts.length
    const fullText = texts[i]

    if (isDeleting) {
      if (displayText === '') {
        timer = setTimeout(() => {
          setIsDeleting(false)
          setLoopNum(prev => prev + 1)
        }, 500)
      } else {
        timer = setTimeout(() => {
          setDisplayText(prev => prev.slice(0, -1))
        }, deletingSpeed)
      }
    } else {
      if (displayText === fullText) {
        timer = setTimeout(() => setIsDeleting(true), pauseDuration)
      } else {
        timer = setTimeout(() => {
          setDisplayText(prev => fullText.slice(0, prev.length + 1))
        }, typingSpeed)
      }
    }

    return () => clearTimeout(timer)
  }, [displayText, isDeleting, loopNum, texts, typingSpeed, deletingSpeed, pauseDuration])

  return (
      <span className={cn("inline-block", className)}>
      {displayText}
      <span className="border-r-2 border-accent ml-1 animate-blink">
        &nbsp;
      </span>
    </span>
  )
}
