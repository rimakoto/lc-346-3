import { useEffect, useRef } from 'react'
import { useCampfireStore } from '@/store/campfire'

export function useAudioSystem() {
  const audioContextRef = useRef<AudioContext | null>(null)
  const cricketOscRef = useRef<OscillatorNode | null>(null)
  const cricketGainRef = useRef<GainNode | null>(null)
  const fireNoiseRef = useRef<AudioBufferSourceNode | null>(null)
  const fireGainRef = useRef<GainNode | null>(null)
  const isSoundOn = useCampfireStore((s) => s.isSoundOn)
  const fireIntensity = useCampfireStore((s) => s.fireIntensity)

  const createWhiteNoise = (ctx: AudioContext, duration: number) => {
    const bufferSize = ctx.sampleRate * duration
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1
    }
    return buffer
  }

  useEffect(() => {
    const initAudio = () => {
      if (audioContextRef.current) return
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext
      audioContextRef.current = new AudioCtx()
      const ctx = audioContextRef.current

      const cricketGain = ctx.createGain()
      cricketGain.gain.value = 0.06
      cricketGain.connect(ctx.destination)
      cricketGainRef.current = cricketGain

      const lfo = ctx.createOscillator()
      lfo.frequency.value = 4
      const lfoGain = ctx.createGain()
      lfoGain.gain.value = 0.04
      lfo.connect(lfoGain)
      lfoGain.connect(cricketGain.gain)

      const cricketOsc = ctx.createOscillator()
      cricketOsc.type = 'triangle'
      cricketOsc.frequency.value = 4500
      cricketOsc.connect(cricketGain)
      cricketOscRef.current = cricketOsc

      cricketOsc.start()
      lfo.start()

      const fireBuffer = createWhiteNoise(ctx, 10)
      const fireNoise = ctx.createBufferSource()
      fireNoise.buffer = fireBuffer
      fireNoise.loop = true

      const fireFilter = ctx.createBiquadFilter()
      fireFilter.type = 'lowpass'
      fireFilter.frequency.value = 1200

      const fireGain = ctx.createGain()
      fireGain.gain.value = 0.15

      fireNoise.connect(fireFilter)
      fireFilter.connect(fireGain)
      fireGain.connect(ctx.destination)

      fireNoise.start()
      fireNoiseRef.current = fireNoise
      fireGainRef.current = fireGain
    }

    const handleInteraction = () => {
      initAudio()
      window.removeEventListener('click', handleInteraction)
      window.removeEventListener('keydown', handleInteraction)
      window.removeEventListener('touchstart', handleInteraction)
    }

    window.addEventListener('click', handleInteraction)
    window.addEventListener('keydown', handleInteraction)
    window.addEventListener('touchstart', handleInteraction)

    return () => {
      window.removeEventListener('click', handleInteraction)
      window.removeEventListener('keydown', handleInteraction)
      window.removeEventListener('touchstart', handleInteraction)
      if (audioContextRef.current) {
        audioContextRef.current.close()
      }
    }
  }, [])

  useEffect(() => {
    if (!audioContextRef.current) return
    const ctx = audioContextRef.current

    if (isSoundOn && ctx.state === 'suspended') {
      ctx.resume()
    }

    const targetCricketGain = isSoundOn ? 0.06 : 0
    const targetFireGain = isSoundOn ? 0.08 + (fireIntensity / 100) * 0.12 : 0

    const now = ctx.currentTime
    if (cricketGainRef.current) {
      cricketGainRef.current.gain.setTargetAtTime(targetCricketGain, now, 0.3)
    }
    if (fireGainRef.current) {
      fireGainRef.current.gain.setTargetAtTime(targetFireGain, now, 0.3)
    }
  }, [isSoundOn, fireIntensity])

  return null
}
