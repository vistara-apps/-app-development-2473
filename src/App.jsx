import React, { useState, useEffect } from 'react'
import { AppShell } from './components/AppShell'
import { DashboardView } from './components/DashboardView'
import { TimerView } from './components/TimerView'
import { ProgressView } from './components/ProgressView'
import { ChatView } from './components/ChatView'
import { OnboardingView } from './components/OnboardingView'
import { SubscriptionView } from './components/SubscriptionView'
import { FastingProvider } from './context/FastingContext'
import { UserProvider } from './context/UserContext'

function App() {
  const [currentView, setCurrentView] = useState('onboarding')
  const [user, setUser] = useState(null)

  useEffect(() => {
    // Check if user has completed onboarding
    const userData = localStorage.getItem('fastingflow-user')
    if (userData) {
      setUser(JSON.parse(userData))
      setCurrentView('dashboard')
    }
  }, [])

  const handleOnboardingComplete = (userData) => {
    setUser(userData)
    localStorage.setItem('fastingflow-user', JSON.stringify(userData))
    setCurrentView('dashboard')
  }

  const renderView = () => {
    switch (currentView) {
      case 'onboarding':
        return <OnboardingView onComplete={handleOnboardingComplete} />
      case 'dashboard':
        return <DashboardView />
      case 'timer':
        return <TimerView />
      case 'progress':
        return <ProgressView />
      case 'chat':
        return <ChatView />
      case 'subscription':
        return <SubscriptionView />
      default:
        return <DashboardView />
    }
  }

  if (currentView === 'onboarding') {
    return (
      <UserProvider>
        <OnboardingView onComplete={handleOnboardingComplete} />
      </UserProvider>
    )
  }

  return (
    <UserProvider user={user}>
      <FastingProvider>
        <AppShell currentView={currentView} onViewChange={setCurrentView}>
          {renderView()}
        </AppShell>
      </FastingProvider>
    </UserProvider>
  )
}

export default App