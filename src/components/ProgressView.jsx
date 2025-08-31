import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { Calendar, TrendingUp, Clock, Target } from 'lucide-react'
import { Card } from './ui/Card'
import { useFasting } from '../context/FastingContext'
import { format, subDays, eachDayOfInterval } from 'date-fns'

export const ProgressView = () => {
  const { sessions, dailyCheckins, journalEntries, getStats } = useFasting()
  const stats = getStats()

  // Generate chart data
  const getWeeklyData = () => {
    const end = new Date()
    const start = subDays(end, 6)
    const days = eachDayOfInterval({ start, end })

    return days.map(day => {
      const dayString = format(day, 'yyyy-MM-dd')
      const daySessions = sessions.filter(s => 
        s.endTime && format(new Date(s.startTime), 'yyyy-MM-dd') === dayString
      )
      const totalHours = daySessions.reduce((sum, s) => sum + (s.duration / 3600), 0)
      
      return {
        date: format(day, 'MMM dd'),
        hours: Math.round(totalHours * 10) / 10,
        sessions: daySessions.length
      }
    })
  }

  const getMoodData = () => {
    const moodMap = { positive: 3, neutral: 2, negative: 1 }
    return dailyCheckins.slice(-7).map((checkin, index) => ({
      day: `Day ${index + 1}`,
      mood: moodMap[checkin.sentiment] || 2
    }))
  }

  const weeklyData = getWeeklyData()
  const moodData = getMoodData()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center text-white">
        <h2 className="text-3xl font-bold mb-2">Your Progress</h2>
        <p className="text-white/70">Track your fasting journey and improvements</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Clock}
          title="Total Hours"
          value={`${stats.totalHours}h`}
          subtitle="All time"
          color="accent"
        />
        <StatCard
          icon={Target}
          title="Avg Duration"
          value={`${stats.avgDuration}h`}
          subtitle="Per session"
          color="white"
        />
        <StatCard
          icon={TrendingUp}
          title="Current Streak"
          value={`${stats.currentStreak}`}
          subtitle="Days"
          color="accent"
        />
        <StatCard
          icon={Calendar}
          title="Sessions"
          value={stats.sessionsCompleted}
          subtitle="Completed"
          color="white"
        />
      </div>

      {/* Fasting Hours Chart */}
      <Card className="glass-effect border-white/20 p-6">
        <h3 className="text-xl font-semibold text-white mb-6">Weekly Fasting Hours</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="date" 
                stroke="rgba(255,255,255,0.7)"
                fontSize={12}
              />
              <YAxis 
                stroke="rgba(255,255,255,0.7)"
                fontSize={12}
              />
              <Line 
                type="monotone" 
                dataKey="hours" 
                stroke="hsl(160, 100%, 40%)" 
                strokeWidth={3}
                dot={{ fill: 'hsl(160, 100%, 40%)', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, fill: 'hsl(160, 100%, 40%)' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Sessions Chart */}
      <Card className="glass-effect border-white/20 p-6">
        <h3 className="text-xl font-semibold text-white mb-6">Daily Sessions</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="date" 
                stroke="rgba(255,255,255,0.7)"
                fontSize={12}
              />
              <YAxis 
                stroke="rgba(255,255,255,0.7)"
                fontSize={12}
              />
              <Bar 
                dataKey="sessions" 
                fill="rgba(255,255,255,0.8)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Mood Tracking */}
      {moodData.length > 0 && (
        <Card className="glass-effect border-white/20 p-6">
          <h3 className="text-xl font-semibold text-white mb-6">Mood Trends</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={moodData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis 
                  dataKey="day" 
                  stroke="rgba(255,255,255,0.7)"
                  fontSize={12}
                />
                <YAxis 
                  domain={[1, 3]}
                  tickFormatter={(value) => ['😞', '😐', '😊'][value - 1]}
                  stroke="rgba(255,255,255,0.7)"
                  fontSize={12}
                />
                <Line 
                  type="monotone" 
                  dataKey="mood" 
                  stroke="hsl(240, 80%, 70%)" 
                  strokeWidth={3}
                  dot={{ fill: 'hsl(240, 80%, 70%)', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}

      {/* Recent Journal Entries */}
      {journalEntries.length > 0 && (
        <Card className="glass-effect border-white/20 p-6">
          <h3 className="text-xl font-semibold text-white mb-6">Recent Reflections</h3>
          <div className="space-y-4">
            {journalEntries.slice(-3).map((entry) => (
              <div key={entry.id} className="p-4 bg-white/5 rounded-lg border border-white/10">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-sm text-white/60">
                    {format(new Date(entry.timestamp), 'MMM dd, h:mm a')}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    entry.sentiment === 'positive' ? 'bg-green-500/20 text-green-300' :
                    entry.sentiment === 'negative' ? 'bg-red-500/20 text-red-300' :
                    'bg-gray-500/20 text-gray-300'
                  }`}>
                    {entry.sentiment}
                  </span>
                </div>
                <p className="text-white/80">{entry.text}</p>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}

const StatCard = ({ icon: Icon, title, value, subtitle, color }) => (
  <Card className="glass-effect border-white/20 p-4">
    <div className="text-center">
      <Icon className={`w-8 h-8 mx-auto mb-3 ${color === 'accent' ? 'text-accent' : 'text-white'}`} />
      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="text-sm text-white/70">{title}</p>
      <p className="text-xs text-white/50">{subtitle}</p>
    </div>
  </Card>
)