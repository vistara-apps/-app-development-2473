import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, Clock, Target, Moon, Sun } from 'lucide-react'
import { Button } from './ui/Button'
import { Input } from './ui/Input'
import { Card } from './ui/Card'

export const OnboardingView = ({ onComplete }) => {
  const [step, setStep] = useState(0)
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    weight: '',
    goal: '',
    sleepTime: '22:00',
    wakeTime: '07:00'
  })

  const steps = [
    {
      title: 'Welcome to FastingFlow',
      subtitle: 'Your AI-powered intermittent fasting coach',
      component: WelcomeStep
    },
    {
      title: 'Tell us about yourself',
      subtitle: 'Help us create your personalized fasting plan',
      component: PersonalInfoStep
    },
    {
      title: 'Your goals',
      subtitle: 'What do you want to achieve with intermittent fasting?',
      component: GoalsStep
    },
    {
      title: 'Sleep schedule',
      subtitle: 'When do you typically sleep and wake up?',
      component: ScheduleStep
    }
  ]

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1)
    } else {
      // Generate initial fasting plan based on user data
      const plan = generateInitialPlan(formData)
      onComplete({ ...formData, plan })
    }
  }

  const generateInitialPlan = (data) => {
    // Simple plan generation based on goals and schedule
    const plans = {
      'weight-loss': { type: '16:8', startTime: '20:00', endTime: '12:00' },
      'energy': { type: '14:10', startTime: '19:00', endTime: '09:00' },
      'gut-health': { type: '12:12', startTime: '18:00', endTime: '06:00' }
    }
    return plans[data.goal] || plans['weight-loss']
  }

  const updateFormData = (updates) => {
    setFormData(prev => ({ ...prev, ...updates }))
  }

  const CurrentStepComponent = steps[step].component

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-6">
      <Card className="w-full max-w-md glass-effect border-white/20">
        <div className="p-8">
          {/* Progress indicator */}
          <div className="flex justify-center mb-8">
            <div className="flex space-x-2">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index <= step ? 'bg-white' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">
                  {steps[step].title}
                </h2>
                <p className="text-white/70">
                  {steps[step].subtitle}
                </p>
              </div>

              <CurrentStepComponent 
                formData={formData} 
                updateFormData={updateFormData}
              />
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-between mt-8">
            {step > 0 && (
              <Button
                variant="outline"
                onClick={() => setStep(step - 1)}
                className="bg-white/10 border-white/30 text-white hover:bg-white/20"
              >
                Back
              </Button>
            )}
            <Button
              onClick={handleNext}
              className="ml-auto bg-white text-primary hover:bg-white/90"
            >
              {step === steps.length - 1 ? 'Get Started' : 'Next'}
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}

const WelcomeStep = () => (
  <div className="text-center">
    <div className="w-20 h-20 mx-auto mb-6 bg-white/20 rounded-full flex items-center justify-center">
      <Clock className="w-10 h-10 text-white" />
    </div>
    <p className="text-white/80 leading-relaxed">
      Get personalized intermittent fasting plans that adapt to your lifestyle. 
      Our AI coach will guide you every step of the way.
    </p>
  </div>
)

const PersonalInfoStep = ({ formData, updateFormData }) => (
  <div className="space-y-4">
    <div className="grid grid-cols-2 gap-4">
      <Input
        label="Age"
        type="number"
        value={formData.age}
        onChange={(e) => updateFormData({ age: e.target.value })}
        placeholder="25"
        className="bg-white/10 border-white/30 text-white placeholder-white/50"
      />
      <select
        value={formData.gender}
        onChange={(e) => updateFormData({ gender: e.target.value })}
        className="bg-white/10 border border-white/30 rounded-lg px-3 py-2 text-white"
      >
        <option value="">Gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
        <option value="other">Other</option>
      </select>
    </div>
    <Input
      label="Weight (lbs)"
      type="number"
      value={formData.weight}
      onChange={(e) => updateFormData({ weight: e.target.value })}
      placeholder="150"
      className="bg-white/10 border-white/30 text-white placeholder-white/50"
    />
  </div>
)

const GoalsStep = ({ formData, updateFormData }) => {
  const goals = [
    { id: 'weight-loss', label: 'Weight Loss', icon: Target },
    { id: 'energy', label: 'More Energy', icon: Sun },
    { id: 'gut-health', label: 'Gut Health', icon: Moon }
  ]

  return (
    <div className="space-y-3">
      {goals.map((goal) => {
        const Icon = goal.icon
        return (
          <button
            key={goal.id}
            onClick={() => updateFormData({ goal: goal.id })}
            className={`w-full p-4 rounded-lg border flex items-center space-x-3 transition-all duration-200 ${
              formData.goal === goal.id
                ? 'bg-white/20 border-white/50 text-white'
                : 'bg-white/5 border-white/20 text-white/70 hover:bg-white/10'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="font-medium">{goal.label}</span>
          </button>
        )
      })}
    </div>
  )
}

const ScheduleStep = ({ formData, updateFormData }) => (
  <div className="space-y-4">
    <div className="grid grid-cols-2 gap-4">
      <div>
        <label className="block text-white/80 text-sm mb-2">Sleep Time</label>
        <input
          type="time"
          value={formData.sleepTime}
          onChange={(e) => updateFormData({ sleepTime: e.target.value })}
          className="w-full bg-white/10 border border-white/30 rounded-lg px-3 py-2 text-white"
        />
      </div>
      <div>
        <label className="block text-white/80 text-sm mb-2">Wake Time</label>
        <input
          type="time"
          value={formData.wakeTime}
          onChange={(e) => updateFormData({ wakeTime: e.target.value })}
          className="w-full bg-white/10 border border-white/30 rounded-lg px-3 py-2 text-white"
        />
      </div>
    </div>
  </div>
)