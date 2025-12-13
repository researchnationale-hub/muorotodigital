import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { RadioProvider, useRadio } from '../RadioProvider'

// Mock HTMLAudioElement
const mockPlay = vi.fn()
const mockPause = vi.fn()
const mockAddEventListener = vi.fn()
const mockRemoveEventListener = vi.fn()

// Mock window.Audio
Object.defineProperty(window, 'Audio', {
  writable: true,
  value: vi.fn().mockImplementation(() => ({
    play: mockPlay,
    pause: mockPause,
    addEventListener: mockAddEventListener,
    removeEventListener: mockRemoveEventListener,
    volume: 0.7,
    src: '',
    preload: 'none',
  })),
})

// Mock environment variable
process.env.NEXT_PUBLIC_LIVE_STREAM_URL = 'https://test-stream-url.com'

// Test component to access context
function TestComponent() {
  const { isPlaying, isLoading, hasStarted, play, pause, togglePlayPause } = useRadio()

  return (
    <div>
      <div data-testid="is-playing">{isPlaying.toString()}</div>
      <div data-testid="is-loading">{isLoading.toString()}</div>
      <div data-testid="has-started">{hasStarted.toString()}</div>
      <button onClick={play} data-testid="play-btn">
        Play
      </button>
      <button onClick={pause} data-testid="pause-btn">
        Pause
      </button>
      <button onClick={togglePlayPause} data-testid="toggle-btn">
        Toggle
      </button>
    </div>
  )
}

describe('RadioProvider', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('provides initial state correctly', () => {
    render(
      <RadioProvider>
        <TestComponent />
      </RadioProvider>
    )

    expect(screen.getByTestId('is-playing').textContent).toBe('false')
    expect(screen.getByTestId('is-loading').textContent).toBe('false')
    expect(screen.getByTestId('has-started').textContent).toBe('false')
  })

  it('handles play action correctly', async () => {
    // Mock successful play
    mockPlay.mockResolvedValue(undefined)

    render(
      <RadioProvider>
        <TestComponent />
      </RadioProvider>
    )

    const playBtn = screen.getByTestId('play-btn')
    fireEvent.click(playBtn)

    expect(mockPlay).toHaveBeenCalled()
  })

  it('handles pause action correctly', () => {
    render(
      <RadioProvider>
        <TestComponent />
      </RadioProvider>
    )

    const pauseBtn = screen.getByTestId('pause-btn')
    fireEvent.click(pauseBtn)

    expect(mockPause).toHaveBeenCalled()
  })

  it('toggles play/pause correctly', () => {
    render(
      <RadioProvider>
        <TestComponent />
      </RadioProvider>
    )

    const toggleBtn = screen.getByTestId('toggle-btn')

    // Initial state: not playing
    expect(screen.getByTestId('is-playing').textContent).toBe('false')

    // First click should call play
    fireEvent.click(toggleBtn)
    expect(mockPlay).toHaveBeenCalled()

    // Reset mock
    mockPlay.mockClear()

    // Second click should call pause
    fireEvent.click(toggleBtn)
    expect(mockPause).toHaveBeenCalled()
  })

  it('creates audio element with correct URL', () => {
    render(
      <RadioProvider>
        <TestComponent />
      </RadioProvider>
    )

    expect(window.Audio).toHaveBeenCalledWith(
      'https://test-stream-url.com'
    )
  })
})