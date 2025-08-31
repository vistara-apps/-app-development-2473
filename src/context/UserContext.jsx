import React, { createContext, useContext, useState } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children, user: initialUser }) => {
  const [user, setUser] = useState(initialUser || null)
  const [subscription, setSubscription] = useState({
    tier: 'free',
    features: ['basic-timer', 'simple-tracking']
  })

  const updateUser = (userData) => {
    setUser(userData)
    localStorage.setItem('fastingflow-user', JSON.stringify(userData))
  }

  const upgradeSubscription = (tier) => {
    const features = tier === 'premium' 
      ? ['basic-timer', 'simple-tracking', 'ai-coaching', 'dynamic-adjustments', 'voice-journaling']
      : ['basic-timer', 'simple-tracking', 'ai-coaching', 'dynamic-adjustments']
    
    setSubscription({ tier, features })
    localStorage.setItem('fastingflow-subscription', JSON.stringify({ tier, features }))
  }

  return (
    <UserContext.Provider value={{
      user,
      setUser: updateUser,
      subscription,
      upgradeSubscription,
      hasFeature: (feature) => subscription.features.includes(feature)
    }}>
      {children}
    </UserContext.Provider>
  )
}