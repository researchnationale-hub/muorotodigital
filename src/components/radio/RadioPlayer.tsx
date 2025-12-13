'use client'

import { useState, useEffect } from 'react'
import { useRadio } from './RadioProvider'
import { Play, Pause, Volume2, VolumeX, Radio, Headphones } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function RadioPlayer() {
  const { isPlaying, volume, isLoading, hasStarted, play, pause, setVolume, togglePlayPause } = useRadio()
  const [isMuted, setIsMuted] = useState(false)
  const [previousVolume, setPreviousVolume] = useState(volume)
  const [showMobilePlayer, setShowMobilePlayer] = useState(false)

  useEffect(() => {
    setPreviousVolume(volume)
  }, [volume])

  const handleVolumeToggle = () => {
    if (isMuted) {
      setVolume(previousVolume)
      setIsMuted(false)
    } else {
      setVolume(0)
      setIsMuted(true)
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value)
    setVolume(newVolume)
    setIsMuted(newVolume === 0)
  }

  const handleListenLive = () => {
    play()
    setShowMobilePlayer(true)
  }

  if (!hasStarted) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          onClick={handleListenLive}
          className="bg-muoroto-green hover:bg-muoroto-green-dark text-white rounded-full px-6 py-3 shadow-lg animate-pulse-glow flex items-center space-x-2"
        >
          <Radio className="h-5 w-5" />
          <span className="font-semibold">Listen Live</span>
        </Button>
      </div>
    )
  }

  return (
    <>
      {/* Desktop Player */}
      <div className="hidden md:block fixed top-0 left-0 right-0 z-40 radio-player border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                {isPlaying && (
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                )}
                <Radio className="h-5 w-5 text-muoroto-green" />
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  Muoroto FM Live
                </span>
                {isPlaying && (
                  <span className="text-xs text-muoroto-green font-medium">ON AIR</span>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Play/Pause Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={togglePlayPause}
                disabled={isLoading}
                className="text-muoroto-green hover:text-muoroto-green-dark"
              >
                {isLoading ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-muoroto-green border-t-transparent"></div>
                ) : isPlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4" />
                )}
              </Button>

              {/* Volume Controls */}
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleVolumeToggle}
                  className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                >
                  {volume > 0 ? (
                    <Volume2 className="h-4 w-4" />
                  ) : (
                    <VolumeX className="h-4 w-4" />
                  )}
                </Button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={handleVolumeChange}
                  className="w-20 h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Player */}
      <div className={`md:hidden fixed bottom-0 left-0 right-0 z-50 radio-player-mobile ${showMobilePlayer ? '' : 'hidden'}`}>
        <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              {isPlaying && (
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              )}
              <Headphones className="h-5 w-5 text-muoroto-green" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Muoroto FM Live
              </span>
              {isPlaying && (
                <span className="text-xs text-muoroto-green font-medium">ON AIR</span>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowMobilePlayer(false)}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              −
            </Button>
          </div>

          <div className="flex items-center justify-center space-x-6">
            <Button
              variant="secondary"
              size="sm"
              onClick={togglePlayPause}
              disabled={isLoading}
              className="bg-muoroto-green hover:bg-muoroto-green-dark text-white rounded-full w-12 h-12"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
              ) : isPlaying ? (
                <Pause className="h-5 w-5" />
              ) : (
                <Play className="h-5 w-5 ml-1" />
              )}
            </Button>
          </div>

          {/* Mobile Volume Controls */}
          <div className="flex items-center justify-center space-x-3 mt-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleVolumeToggle}
              className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
            >
              {volume > 0 ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </Button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={handleVolumeChange}
              className="w-32 h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
            />
          </div>
        </div>
      </div>

      {/* Mobile Player Toggle (when hidden) */}
      {hasStarted && !showMobilePlayer && (
        <div className="md:hidden fixed bottom-4 right-4 z-50">
          <Button
            onClick={() => setShowMobilePlayer(true)}
            className="bg-muoroto-green hover:bg-muoroto-green-dark text-white rounded-full p-3 shadow-lg"
          >
            <Headphones className="h-5 w-5" />
          </Button>
        </div>
      )}

      {/* Add padding to account for fixed players */}
      <div className="h-16 md:hidden"></div>
      <div className="hidden md:h-16"></div>
    </>
  )
}