"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

interface LoadingScreenProps {
  onSoundToggle: (enabled: boolean) => void
  soundEnabled: boolean
}

export default function LoadingScreen({ onSoundToggle, soundEnabled }: LoadingScreenProps) {
  const [loadingText, setLoadingText] = useState("Initializing System")
  const [loadingSubtitle, setLoadingSubtitle] = useState("Preparing Ella Rose Activation")
  const [systemStatus, setSystemStatus] = useState("Status: Connecting to Neural Network")
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const sequences = [
      {
        text: "Initializing System",
        subtitle: "Preparing Ella Rose Activation",
        status: "Status: Connecting to Neural Network",
        progress: 20,
      },
      {
        text: "Loading AI Persona",
        subtitle: "Calibrating Personality Matrix",
        status: "Status: Processing Behavioral Patterns",
        progress: 40,
      },
      {
        text: "Rendering Avatar",
        subtitle: "Generating Ultra-Realistic Features",
        status: "Status: Optimizing Visual Fidelity",
        progress: 60,
      },
      {
        text: "Synchronizing Data",
        subtitle: "Establishing Content Pipeline",
        status: "Status: Ready for Interaction",
        progress: 80,
      },
      {
        text: "Activation Complete",
        subtitle: "Ella Rose Online",
        status: "Status: System Operational",
        progress: 100,
      },
    ]

    let currentIndex = 0
    const interval = setInterval(() => {
      if (currentIndex < sequences.length) {
        const current = sequences[currentIndex]
        setLoadingText(current.text)
        setLoadingSubtitle(current.subtitle)
        setSystemStatus(current.status)
        setProgress(current.progress)
        currentIndex++
      }
    }, 800)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 z-50 bg-black overflow-hidden">
      {/* Video Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 via-black to-emerald-800/10" />

      {/* Sound Control */}
      <Button
        variant="ghost"
        size="sm"
        className="absolute top-6 right-6 text-emerald-400 hover:text-emerald-300 z-10"
        onClick={() => onSoundToggle(!soundEnabled)}
      >
        {soundEnabled ? "🔊 Sound On" : "🔇 Sound Off"}
      </Button>

      {/* Activation Display */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-80 h-80">
          {/* Main Avatar Placeholder */}
          <div className="w-full h-full rounded-full bg-gradient-to-br from-emerald-500/30 to-emerald-700/30 border-2 border-emerald-400/50 hologram-flicker overflow-hidden">
            <img
              src="/futuristic-ai-woman-with-emerald-lighting-effects.jpg"
              alt="Ella Rose Avatar"
              className="w-full h-full object-cover opacity-80"
            />
          </div>

          {/* Scan Lines */}
          <div className="absolute inset-0 overflow-hidden rounded-full">
            <div className="absolute w-full h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent scan-line" />
          </div>

          {/* Data Overlay Corners */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-emerald-400" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-emerald-400" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-emerald-400" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-emerald-400" />
          </div>
        </div>
      </div>

      {/* Loading Interface */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-center">
        {/* Hex Loader */}
        <div className="relative mb-8">
          <div className="w-16 h-16 mx-auto border-2 border-emerald-400/30 rounded-full">
            <div className="w-12 h-12 m-1 bg-emerald-500/20 rounded-full neural-pulse" />
          </div>
        </div>

        {/* Loading Text */}
        <div className="space-y-2 mb-6">
          <h2 className="text-2xl font-bold text-emerald-400 data-stream">{loadingText}</h2>
          <p className="text-emerald-300/80">{loadingSubtitle}</p>
          <p className="text-emerald-500/60 text-sm font-mono">{systemStatus}</p>
        </div>

        {/* Progress Bar */}
        <div className="w-80 mx-auto">
          <div className="w-full bg-emerald-900/30 rounded-full h-2 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-500 pulse-glow"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-emerald-400/60 text-xs mt-2 font-mono">{progress}% Complete</p>
        </div>
      </div>
    </div>
  )
}
