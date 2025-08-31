import React, { createContext, useContext, useState, useEffect } from 'react'
import { addHours, differenceInSeconds, format } from 'date-fns'

const FastingContext = createContext()

export const useFasting = () => {
  const context = useContext(FastingContext)
  if (!context) {
    throw new Error('useFasting must be used within a FastingProvider')
  }
  return context
}

export const FastingProvider = ({ children }) => {
  const [currentSession, setCurrentSession] = useState(null)
  const [sessions, setSessions] = useState([])
  const [fastingPlan, setFastingPlan] = useState({
    type: '16:8',
    startTime: '20:00',
    endTime: '12:00',
    adjustments: []
  })
  const [dailyCheckins, setDailyCheckins] = useState([])
  const [journalEntries, setJournalEntries] = useState([])

  useEffect(() => {
    // Load data from localStorage
    const storedSession = localStorage.getItem('fastingflow-session')
    const storedSessions = localStorage.getItem('fastingflow-sessions')
    const storedPlan = localStorage.getItem('fastingflow-plan')
    const storedCheckins = localStorage.getItem('fastingflow-checkins')
    const storedJournals = localStorage.getItem('fastingflow-journals')

    if (storedSession) setCurrentSession(JSON.parse(storedSession))
    if (storedSessions) setSessions(JSON.parse(storedSessions))
    if (storedPlan) setFastingPlan(JSON.parse(storedPlan))
    if (storedCheckins) setDailyCheckins(JSON.parse(storedCheckins))
    if (storedJournals) setJournalEntries(JSON.parse(storedJournals))
  }, [])

  const startFasting = () => {
    const session = {
      id: Date.now().toString(),
      startTime: new Date().toISOString(),
      endTime: null,
      type: 'fast'
    }
    setCurrentSession(session)
    localStorage.setItem('fastingflow-session', JSON.stringify(session))
  }

  const endFasting = () => {
    if (!currentSession) return

    const endTime = new Date().toISOString()
    const completedSession = {
      ...currentSession,
      endTime,
      duration: differenceInSeconds(new Date(endTime), new Date(currentSession.startTime))
    }

    const newSessions = [...sessions, completedSession]
    setSessions(newSessions)
    setCurrentSession(null)
    
    localStorage.setItem('fastingflow-sessions', JSON.stringify(newSessions))
    localStorage.removeItem('fastingflow-session')
  }

  const addCheckin = (feedback) => {
    const checkin = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      feedback,
      sentiment: analyzeSentiment(feedback)
    }
    
    const newCheckins = [...dailyCheckins, checkin]
    setDailyCheckins(newCheckins)
    localStorage.setItem('fastingflow-checkins', JSON.stringify(newCheckins))
    
    return checkin
  }

  const addJournalEntry = (text, audioUrl = null) => {
    const entry = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      text,
      audioUrl,
      sentiment: analyzeSentiment(text)
    }
    
    const newEntries = [...journalEntries, entry]
    setJournalEntries(newEntries)
    localStorage.setItem('fastingflow-journals', JSON.stringify(newEntries))
  }

  const updateFastingPlan = (newPlan) => {
    setFastingPlan(newPlan)
    localStorage.setItem('fastingflow-plan', JSON.stringify(newPlan))
  }

  const analyzeSentiment = (text) => {
    const positiveWords = ['good', 'great', 'amazing', 'wonderful', 'excellent', 'fantastic']
    const negativeWords = ['bad', 'terrible', 'awful', 'horrible', 'difficult', 'hard']
    
    const lowerText = text.toLowerCase()
    const hasPositive = positiveWords.some(word => lowerText.includes(word))
    const hasNegative = negativeWords.some(word => lowerText.includes(word))
    
    if (hasPositive && !hasNegative) return 'positive'
    if (hasNegative && !hasPositive) return 'negative'
    return 'neutral'
  }

  const getStats = () => {
    const completedSessions = sessions.filter(s => s.endTime)
    const totalHours = completedSessions.reduce((sum, s) => sum + (s.duration / 3600), 0)
    const avgDuration = completedSessions.length > 0 ? totalHours / completedSessions.length : 0
    const streak = calculateStreak()
    
    return {
      totalHours: Math.round(totalHours),
      avgDuration: Math.round(avgDuration * 10) / 10,
      sessionsCompleted: completedSessions.length,
      currentStreak: streak
    }
  }

  const calculateStreak = () => {
    // Simple streak calculation - consecutive days with fasting sessions
    const today = new Date()
    let streak = 0
    
    for (let i = 0; i < 30; i++) {
      const checkDate = new Date(today)
      checkDate.setDate(today.getDate() - i)
      const dayString = format(checkDate, 'yyyy-MM-dd')
      
      const hasSession = sessions.some(s => 
        s.endTime && format(new Date(s.startTime), 'yyyy-MM-dd') === dayString
      )
      
      if (hasSession) {
        streak++
      } else if (i > 0) {
        break
      }
    }
    
    return streak
  }

  return (
    <FastingContext.Provider value={{
      currentSession,
      sessions,
      fastingPlan,
      dailyCheckins,
      journalEntries,
      startFasting,
      endFasting,
      addCheckin,
      addJournalEntry,
      updateFastingPlan,
      getStats
    }}>
      {children}
    </FastingContext.Provider>
  )
}