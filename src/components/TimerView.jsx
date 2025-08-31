import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, Square, RotateCcw } from 'lucide-react'
import { Card } from './ui/Card'
import { Button } from './ui/Button'
import { ProgressCircle } from './ui/ProgressCircle'
import { useFasting } from '../context/FastingContext'
import { differenceInSeconds, addHours, format } from 'date-fns'

export const TimerView = () => {
  const { currentSession, fastingPlan, startFasting, endFasting } = useFasting()
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const getTimerData = () => {
    if (!currentSession) {
      return {
        isActive: false,
        progress: 0,
        elapsed: 0,
        remaining: 0,
        targetDuration: parseInt(fastingPlan.type.split(':')[0]) * 3600
      }
    }

    const startTime = new Date(currentSession.startTime)
    const targetDuration = parseInt(fastingPlan.type.split(':')[0]) * 3600
    const elapsed = differenceInSeconds(currentTime, startTime)
    const progress = Math.min((elapsed / targetDuration) * 100, 100)
    const remaining = Math.max(targetDuration - elapsed, 0)

    return {
      isActive: true,
      progress,
      elapsed,
      remaining,
      targetDuration
    }
  }

  const timer = getTimerData()

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const getEndTime = () => {
    if (!currentSession) return null
    const startTime = new Date(currentSession.startTime)
    const endTime = addHours(startTime, parseInt(fastingPlan.type.split(':')[0]))
    return format(endTime, 'h:mm a')
  }

  return (
    <div className="space-y-6">
      {/* Main Timer */}
      <Card className="glass-effect border-white/20 p-8">
        <div className="text-center">
          <div className="mb-8">
            <ProgressCircle 
              progress={timer.progress} 
              size={280}
              strokeWidth={12}
              className="mx-auto animate-pulse-glow"
            />
          </div>

          <motion.div 
            className="text-white mb-8"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-5xl font-mono font-bold mb-2">
              {formatDuration(timer.elapsed)}
            </h2>
            <p className="text-xl text-white/70 mb-1">
              {timer.isActive ? 'Fasting in progress' : 'Ready to start'}
            </p>
            {timer.isActive && (
              <p className="text-white/50">
                Target: {getEndTime()} • {formatDuration(timer.remaining)} remaining
              </p>
            )}
          </motion.div>

          <div className="flex justify-center space-x-4">
            {!timer.isActive ? (
              <Button
                onClick={startFasting}
                className="bg-accent text-white hover:bg-accent/90 px-8 py-4 text-lg"
              >
                <Play className="w-6 h-6 mr-2" />
                Start Fast
              </Button>
            ) : (
              <>
                <Button
                  onClick={endFasting}
                  variant="outline"
                  className="bg-white/10 border-white/30 text-white hover:bg-white/20 px-6 py-4"
                >
                  <Square className="w-5 h-5 mr-2" />
                  End Fast
                </Button>
              </>
            )}
          </div>
        </div>
      </Card>

      {/* Fasting Plan Info */}
      <Card className="glass-effect border-white/20 p-6">
        <div className="text-white">
          <h3 className="text-xl font-semibold mb-4">Current Plan</h3>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-white/70 text-sm mb-1">Fasting Type</p>
              <p className="text-2xl font-bold">{fastingPlan.type}</p>
              <p className="text-white/50 text-sm">
                {parseInt(fastingPlan.type.split(':')[0])} hours fasting, {parseInt(fastingPlan.type.split(':')[1])} hours eating
              </p>
            </div>
            <div>
              <p className="text-white/70 text-sm mb-1">Eating Window</p>
              <p className="text-lg font-semibold">
                {fastingPlan.endTime} - {fastingPlan.startTime}
              </p>
              <p className="text-white/50 text-sm">Daily schedule</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Tips Card */}
      <Card className="glass-effect border-white/20 p-6">
        <div className="text-white">
          <h3 className="text-lg font-semibold mb-3">💡 Fasting Tips</h3>
          <ul className="space-y-2 text-white/80">
            <li>• Stay hydrated with water, black coffee, or plain tea</li>
            <li>• Listen to your body and break the fast if you feel unwell</li>
            <li>• Keep busy during fasting hours to avoid thinking about food</li>
            <li>• Plan your first meal to be nutritious and satisfying</li>
          </ul>
        </div>
      </Card>
    </div>
  )
}