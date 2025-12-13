import { Radio, Headphones, Play } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useRadio } from '@/components/radio/RadioProvider'

export function HeroSection() {
  const { hasStarted, play } = useRadio()

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-muoroto-green/20 via-transparent to-muoroto-teal/20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-float">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-muoroto-green rounded-full mb-8 animate-pulse-glow">
            <Radio className="h-10 w-10 text-white" />
          </div>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6">
          <span className="text-gradient">Muoroto FM</span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 font-medium">
          Mugambo Wa Ma
        </p>

        <p className="text-lg text-gray-500 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
          (The Truthful Voice) - Your trusted source for news, music, and entertainment
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          {!hasStarted ? (
            <Button
              onClick={play}
              size="lg"
              className="bg-muoroto-green hover:bg-muoroto-green-dark text-white px-8 py-4 text-lg rounded-full animate-pulse-glow flex items-center space-x-2"
            >
              <Play className="h-6 w-6" />
              <span>Listen Live</span>
            </Button>
          ) : (
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-muoroto-green font-medium">ON AIR</span>
              </div>
              <span className="text-gray-600 dark:text-gray-400">
                Now Playing Live
              </span>
            </div>
          )}

          <Button
            variant="secondary"
            size="lg"
            className="px-8 py-4 text-lg rounded-full"
          >
            <Headphones className="h-5 w-5 mr-2" />
            View Schedule
          </Button>
        </div>

        {/* Live streaming info */}
        <div className="mt-16 glass rounded-xl p-6 max-w-md mx-auto">
          <div className="flex items-center justify-center space-x-3 text-sm text-gray-600 dark:text-gray-400">
            <Radio className="h-4 w-4 text-muoroto-green" />
            <span>Streaming 24/7 from Nairobi, Kenya</span>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-muoroto-yellow/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-muoroto-teal/20 rounded-full blur-3xl" />
    </section>
  )
}