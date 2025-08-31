import React from 'react'
import { Check, Crown, Zap } from 'lucide-react'
import { Card } from './ui/Card'
import { Button } from './ui/Button'
import { useUser } from '../context/UserContext'

export const SubscriptionView = () => {
  const { subscription, upgradeSubscription } = useUser()

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: 'forever',
      icon: Zap,
      description: 'Perfect for getting started',
      features: [
        'Basic fasting timer',
        'Simple progress tracking',
        'Basic statistics',
        'Manual plan creation'
      ],
      limitations: [
        'No AI coaching',
        'No dynamic adjustments',
        'No voice journaling'
      ]
    },
    {
      id: 'core',
      name: 'Core',
      price: '$9.99',
      period: 'per month',
      icon: Crown,
      description: 'AI-powered personalization',
      features: [
        'Everything in Free',
        'AI-driven schedule generation',
        'Dynamic daily adjustments',
        'Chatbot check-ins',
        'Advanced analytics',
        'Personalized insights'
      ],
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '$19.99',
      period: 'per month',
      icon: Crown,
      description: 'Complete wellness journey',
      features: [
        'Everything in Core',
        'Voice journaling & transcription',
        'Mood correlation analysis',
        'Advanced AI insights',
        'Priority support',
        'Beta features access'
      ]
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center text-white">
        <h2 className="text-3xl font-bold mb-2">Choose Your Plan</h2>
        <p className="text-white/70">Unlock the full potential of AI-powered fasting</p>
      </div>

      {/* Current Plan */}
      <Card className="glass-effect border-white/20 p-6">
        <div className="text-center text-white">
          <h3 className="text-lg font-semibold mb-2">Current Plan</h3>
          <p className="text-2xl font-bold capitalize">{subscription.tier}</p>
          <p className="text-white/70 text-sm">
            {subscription.tier === 'free' ? 'No monthly charges' : 
             subscription.tier === 'core' ? '$9.99/month' : 
             '$19.99/month'}
          </p>
        </div>
      </Card>

      {/* Plans Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const Icon = plan.icon
          const isCurrentPlan = subscription.tier === plan.id
          const isPopular = plan.popular
          
          return (
            <Card
              key={plan.id}
              className={`glass-effect border-white/20 p-6 relative ${
                isPopular ? 'ring-2 ring-accent' : ''
              }`}
            >
              {isPopular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center text-white mb-6">
                <Icon className="w-8 h-8 mx-auto mb-3 text-accent" />
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p className="text-white/70 text-sm mb-3">{plan.description}</p>
                <div className="mb-2">
                  <span className="text-3xl font-bold">{plan.price}</span>
                  {plan.period && (
                    <span className="text-white/70 text-sm ml-1">/{plan.period}</span>
                  )}
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <Check className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-white/80 text-sm">{feature}</span>
                  </div>
                ))}
                
                {plan.limitations && plan.limitations.map((limitation, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <div className="w-4 h-4 border border-white/30 rounded mt-0.5 flex-shrink-0" />
                    <span className="text-white/50 text-sm">{limitation}</span>
                  </div>
                ))}
              </div>

              <Button
                onClick={() => upgradeSubscription(plan.id)}
                disabled={isCurrentPlan}
                className={`w-full ${
                  isCurrentPlan
                    ? 'bg-white/20 text-white/70 cursor-not-allowed'
                    : isPopular
                    ? 'bg-accent text-white hover:bg-accent/90'
                    : 'bg-white/10 text-white hover:bg-white/20 border border-white/30'
                }`}
              >
                {isCurrentPlan ? 'Current Plan' : 
                 plan.id === 'free' ? 'Downgrade' : 'Upgrade'}
              </Button>
            </Card>
          )
        })}
      </div>

      {/* Features Comparison */}
      <Card className="glass-effect border-white/20 p-6">
        <h3 className="text-xl font-semibold text-white mb-6">Feature Comparison</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-white/80">
            <thead>
              <tr className="border-b border-white/20">
                <th className="text-left py-3">Feature</th>
                <th className="text-center py-3">Free</th>
                <th className="text-center py-3">Core</th>
                <th className="text-center py-3">Premium</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                ['Basic Timer', true, true, true],
                ['Progress Tracking', true, true, true],
                ['AI Coach', false, true, true],
                ['Dynamic Adjustments', false, true, true],
                ['Voice Journaling', false, false, true],
                ['Advanced Analytics', false, true, true],
                ['Priority Support', false, false, true]
              ].map(([feature, free, core, premium], index) => (
                <tr key={index} className="border-b border-white/10">
                  <td className="py-3">{feature}</td>
                  <td className="text-center py-3">
                    {free ? <Check className="w-4 h-4 text-accent mx-auto" /> : '−'}
                  </td>
                  <td className="text-center py-3">
                    {core ? <Check className="w-4 h-4 text-accent mx-auto" /> : '−'}
                  </td>
                  <td className="text-center py-3">
                    {premium ? <Check className="w-4 h-4 text-accent mx-auto" /> : '−'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}