import React from 'react'
import { motion } from 'framer-motion'
import { Clock, TrendingUp, Target, Zap } from 'lucide-react'
import { Card } from './ui/Card'
import { Button } from './ui/Button'
import { ProgressCircle } from './ui/ProgressCircle'
import { useFasting } from '../context/FastingContext'
import { useUser } from '../context/UserContext'
import { format, differenceInHours, differenceInMinutes } from 'date-fns'

export const DashboardView = () => {
  const { currentSession, fastingPlan, getStats, startFasting, endFasting } = useFasting()
  const { user } = useUser()
  const stats = getStats()

  const getCurrentStatus = () => {
    if (!currentSession) return { status: 'not-fasting', progress: 0, timeLeft: 0 }
    
    const now = new Date()
    const startTime = new Date(currentSession.startTime)
    const elapsed = differenceInMinutes(now, startTime)
    const targetMinutes = parseInt(fastingPlan.type.split(':')[0]) * 60
    const progress = Math.min((elapsed / targetMinutes) * 100, 100)
    const timeLeft = Math.max(targetMinutes - elapsed, 0)
    
    return {
      status: progress >= 100 ? 'completed' : 'fasting',
      progress,
      timeLeft,
      elapsed
    }
  }

  const status = getCurrentStatus()

  const formatTime = (minutes) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours}h ${mins}m`
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center text-white mb-8"
      >
        <h2 className="text-3xl font-bold mb-2">
          Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening'}, {user?.name || 'there'}!
        </h2>
        <p className="text-white/70">
          {status.status === 'fasting' ? 'You're doing great! Keep going.' : 
           status.status === 'completed' ? 'Congratulations! Fast completed.' :
           'Ready to start your fasting journey?'}
        </p>
      </motion.div>

      {/* Current Fast Card */}
      <Card className="glass-effect border-white/20 p-8">
        <div className="text-center">
          <div className="mb-6">
            <ProgressCircle 
              progress={status.progress} 
              size={200}
              strokeWidth={8}
              className="mx-auto"
            />
          </div>
          
          <div className="text-white mb-6">
            <h3 className="text-2xl font-bold mb-2">
              {status.status === 'not-fasting' ? 'Ready to Fast' :
               status.status === 'fasting' ? formatTime(status.elapsed) :
               'Fast Completed!'}
            </h3>
            <p className="text-white/70">
              {status.status === 'not-fasting' ? `Start your ${fastingPlan.type} fast` :
               status.status === 'fasting' ? `${formatTime(status.timeLeft)} remaining` :
               'Time to break your fast'}
            </p>
          </div>

          <Button
            onClick={status.status === 'not-fasting' ? startFasting : endFasting}
            className={`px-8 py-3 text-lg font-semibold ${
              status.status === 'not-fasting' 
                ? 'bg-white text-primary hover:bg-white/90'
                : 'bg-accent text-white hover:bg-accent/90'
            }`}
          >
            {status.status === 'not-fasting' ? 'Start Fasting' :
             status.status === 'fasting' ? 'End Fast' :
             'Start New Fast'}
          </Button>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Target}
          label="Total Hours"
          value={`${stats.totalHours}h`}
          trend="+12% this week"
        />
        <StatCard
          icon={TrendingUp}
          label="Current Streak"
          value={`${stats.currentStreak} days`}
          trend="Personal best!"
        />
        <StatCard
          icon={Clock}
          label="Avg Duration"
          value={`${stats.avgDuration}h`}
          trend="Improving"
        />
        <StatCard
          icon={Zap}
          label="Completed"
          value={stats.sessionsCompleted}
          trend="This month"
        />
      </div>

      {/* Quick Actions */}
      <Card className="glass-effect border-white/20 p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-4">
          <QuickActionButton
            icon={Clock}
            label="Timer"
            description="Start or manage your fast"
          />
          <QuickActionButton
            icon={TrendingUp}
            label="Progress"
            description="View your journey"
          />
        </div>
      </Card>
    </div>
  )
}

const StatCard = ({ icon: Icon, label, value, trend }) => (
  <Card className="glass-effect border-white/20 p-4">
    <div className="flex items-center justify-between mb-2">
      <Icon className="w-5 h-5 text-white/70" />
    </div>
    <div className="text-white">
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-sm text-white/70">{label}</p>
      <p className="text-xs text-accent mt-1">{trend}</p>
    </div>
  </Card>
)

const QuickActionButton = ({ icon: Icon, label, description }) => (
  <button className="text-left p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/10">
    <Icon className="w-6 h-6 text-white mb-2" />
    <p className="font-medium text-white">{label}</p>
    <p className="text-sm text-white/70">{description}</p>
  </button>
)