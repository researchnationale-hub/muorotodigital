'use client'

import { createContext, useContext, useEffect, useRef, useState, ReactNode } from 'react'

interface RadioContextType {
  isPlaying: boolean
  volume: number
  currentTime: number
  duration: number
  isLoading: boolean
  hasStarted: boolean
  play: () => void
  pause: () => void
  setVolume: (volume: number) => void
  seek: (time: number) => void
  togglePlayPause: () => void
}

const RadioContext = createContext<RadioContextType | undefined>(undefined)


export function RadioProvider({ children }: { children: ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.7)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const liveStreamUrl = process.env.NEXT_PUBLIC_LIVE_STREAM_URL || 'https://uk4-vn.mixstream.net:8136/listen.mp3'
    // Initialize audio element
    if (typeof window !== 'undefined') {
      audioRef.current = new Audio(liveStreamUrl)
      audioRef.current.preload = 'none'

      const audio = audioRef.current

      const handleLoadStart = () => setIsLoading(true)
      const handleCanPlay = () => setIsLoading(false)
      const handlePlay = () => setIsPlaying(true)
      const handlePause = () => setIsPlaying(false)
      const handleVolumeChange = () => {
        if (audio) {
          setVolume(audio.volume)
        }
      }
      const handleError = (e: Event) => {
        console.error('Audio error:', e)
        setIsLoading(false)
        setIsPlaying(false)
      }

      audio.addEventListener('loadstart', handleLoadStart)
      audio.addEventListener('canplay', handleCanPlay)
      audio.addEventListener('play', handlePlay)
      audio.addEventListener('pause', handlePause)
      audio.addEventListener('volumechange', handleVolumeChange)
      audio.addEventListener('error', handleError)

      // Set initial volume
      audio.volume = volume

      return () => {
        audio.removeEventListener('loadstart', handleLoadStart)
        audio.removeEventListener('canplay', handleCanPlay)
        audio.removeEventListener('play', handlePlay)
        audio.removeEventListener('pause', handlePause)
        audio.removeEventListener('volumechange', handleVolumeChange)
        audio.removeEventListener('error', handleError)

        if (audio.src) {
          audio.pause()
          audio.src = ''
        }
      }
    }
  }, [])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  const play = async () => {
    if (audioRef.current) {
      try {
        setIsLoading(true)
        await audioRef.current.play()
        setHasStarted(true)
        setIsPlaying(true)
      } catch (error) {
        console.error('Error playing audio:', error)
        setIsLoading(false)
      }
    }
  }

  const pause = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      setIsPlaying(false)
    }
  }

  const togglePlayPause = () => {
    if (isPlaying) {
      pause()
    } else {
      play()
    }
  }

  const seek = (time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time
      setCurrentTime(time)
    }
  }

  const value: RadioContextType = {
    isPlaying,
    volume,
    currentTime,
    duration,
    isLoading,
    hasStarted,
    play,
    pause,
    setVolume,
    seek,
    togglePlayPause,
  }

  return <RadioContext.Provider value={value}>{children}</RadioContext.Provider>
}

export function useRadio() {
  const context = useContext(RadioContext)
  if (context === undefined) {
    throw new Error('useRadio must be used within a RadioProvider')
  }
  return context
}