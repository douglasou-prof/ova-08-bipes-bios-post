import { useCallback, useEffect, useRef, useState } from 'react'
import type { Tone } from './scenarios'

const FREQUENCY = 880
const SHORT_SECONDS = 0.16
const LONG_SECONDS = 0.5
const GAP_SECONDS = 0.16
const MASTER_LEVEL = 0.25

type AudioContextCtor = typeof AudioContext

function getAudioContextCtor(): AudioContextCtor | null {
  if (typeof window === 'undefined') return null
  const win = window as unknown as {
    AudioContext?: AudioContextCtor
    webkitAudioContext?: AudioContextCtor
  }
  return win.AudioContext ?? win.webkitAudioContext ?? null
}

export function toneSeconds(tone: Tone): number {
  return tone === 'long' ? LONG_SECONDS : SHORT_SECONDS
}

export function useBeeper() {
  const contextRef = useRef<AudioContext | null>(null)
  const masterRef = useRef<GainNode | null>(null)
  const oscillatorsRef = useRef<OscillatorNode[]>([])
  const timersRef = useRef<number[]>([])
  const volumeRef = useRef(0.7)

  const [volume, setVolumeState] = useState(0.7)
  const [playing, setPlaying] = useState(false)
  const [activeStep, setActiveStep] = useState<number | null>(null)
  const [supported, setSupported] = useState(true)

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }, [])

  const stop = useCallback(() => {
    clearTimers()
    oscillatorsRef.current.forEach((osc) => {
      try {
        osc.stop()
      } catch {
        // oscilador já finalizado
      }
    })
    oscillatorsRef.current = []
    setPlaying(false)
    setActiveStep(null)
  }, [clearTimers])

  const setVolume = useCallback((value: number) => {
    const clamped = Math.min(1, Math.max(0, value))
    setVolumeState(clamped)
    volumeRef.current = clamped
    const master = masterRef.current
    const ctx = contextRef.current
    if (master && ctx) {
      master.gain.setTargetAtTime(clamped * MASTER_LEVEL, ctx.currentTime, 0.02)
    }
  }, [])

  // O AudioContext só é criado dentro de um gesto do usuário (clique em "Ligar").
  const ensureContext = useCallback(() => {
    const Ctor = getAudioContextCtor()
    if (!Ctor) {
      setSupported(false)
      return null
    }
    if (!contextRef.current) {
      const ctx = new Ctor()
      const master = ctx.createGain()
      master.gain.value = volumeRef.current * MASTER_LEVEL
      master.connect(ctx.destination)
      contextRef.current = ctx
      masterRef.current = master
    }
    const ctx = contextRef.current
    if (ctx.state === 'suspended') {
      void ctx.resume()
    }
    return ctx
  }, [])

  const play = useCallback(
    (pattern: Tone[]) => {
      const ctx = ensureContext()
      const master = masterRef.current
      if (!ctx || !master) return

      stop()
      setPlaying(true)

      const start = ctx.currentTime + 0.1
      let cursor = start

      pattern.forEach((tone, index) => {
        const duration = toneSeconds(tone)
        const osc = ctx.createOscillator()
        const envelope = ctx.createGain()

        osc.type = 'square'
        osc.frequency.setValueAtTime(FREQUENCY, cursor)
        envelope.gain.setValueAtTime(0.0001, cursor)
        envelope.gain.exponentialRampToValueAtTime(1, cursor + 0.012)
        envelope.gain.setValueAtTime(1, cursor + Math.max(0.02, duration - 0.02))
        envelope.gain.exponentialRampToValueAtTime(0.0001, cursor + duration)

        osc.connect(envelope)
        envelope.connect(master)
        osc.start(cursor)
        osc.stop(cursor + duration + 0.03)
        oscillatorsRef.current.push(osc)

        const delay = Math.max(0, (cursor - ctx.currentTime) * 1000)
        timersRef.current.push(window.setTimeout(() => setActiveStep(index), delay))

        cursor += duration + GAP_SECONDS
      })

      const total = Math.max(0, (cursor - ctx.currentTime) * 1000) + 80
      timersRef.current.push(
        window.setTimeout(() => {
          setPlaying(false)
          setActiveStep(null)
        }, total),
      )
    },
    [ensureContext, stop],
  )

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id))
      timersRef.current = []
      oscillatorsRef.current.forEach((osc) => {
        try {
          osc.stop()
        } catch {
          // oscilador já finalizado
        }
      })
      oscillatorsRef.current = []
      const ctx = contextRef.current
      if (ctx && ctx.state !== 'closed') {
        void ctx.close()
      }
      contextRef.current = null
      masterRef.current = null
    }
  }, [])

  return { play, stop, playing, activeStep, volume, setVolume, supported }
}
