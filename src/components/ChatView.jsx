import React, { useState, useRef, useEffect } from 'react'
import { Send, Mic, MicOff } from 'lucide-react'
import { Card } from './ui/Card'
import { Button } from './ui/Button'
import { AgentChatBubble } from './ui/AgentChatBubble'
import { AudioRecorder } from './ui/AudioRecorder'
import { useFasting } from '../context/FastingContext'
import { useUser } from '../context/UserContext'
import OpenAI from 'openai'

export const ChatView = () => {
  const [messages, setMessages] = useState([
    {
      id: '1',
      type: 'assistant',
      content: "Hi! I'm your AI fasting coach. How are you feeling today? I can help adjust your fasting plan or just chat about your journey.",
      timestamp: new Date().toISOString()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const messagesEndRef = useRef(null)
  const { addCheckin, fastingPlan, updateFastingPlan } = useFasting()
  const { user, hasFeature } = useUser()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = async (content) => {
    const userMessage = {
      id: Date.now().toString(),
      type: 'user',
      content,
      timestamp: new Date().toISOString()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    // Add to daily checkin
    addCheckin(content)

    try {
      // Generate AI response
      const response = await generateAIResponse(content, messages)
      
      const assistantMessage = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: response,
        timestamp: new Date().toISOString()
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('Failed to generate AI response:', error)
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: "I'm sorry, I'm having trouble responding right now. Please try again later.",
        timestamp: new Date().toISOString()
      }])
    } finally {
      setIsLoading(false)
    }
  }

  const generateAIResponse = async (userInput, chatHistory) => {
    // Mock AI response for demo - in production, use OpenAI API
    const responses = [
      "That's great to hear! It sounds like you're doing well with your fasting routine. Keep up the excellent work!",
      "I understand it can be challenging sometimes. Remember, it's normal to have ups and downs. What specifically is making it difficult today?",
      "Based on what you're telling me, I think we might want to adjust your fasting window slightly. How would you feel about trying a 14:10 schedule instead?",
      "Your consistency is impressive! Have you noticed any changes in your energy levels or how you feel overall?",
      "That's a common concern. Try drinking more water and keeping yourself busy during the fasting hours. What activities help you stay distracted?"
    ]
    
    // Simple sentiment-based response selection
    const lowerInput = userInput.toLowerCase()
    if (lowerInput.includes('good') || lowerInput.includes('great') || lowerInput.includes('well')) {
      return responses[0]
    } else if (lowerInput.includes('hard') || lowerInput.includes('difficult') || lowerInput.includes('struggle')) {
      return responses[1]
    } else if (lowerInput.includes('adjust') || lowerInput.includes('change')) {
      return responses[2]
    } else if (lowerInput.includes('energy') || lowerInput.includes('feel')) {
      return responses[3]
    } else {
      return responses[4]
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (inputValue.trim()) {
      sendMessage(inputValue.trim())
    }
  }

  const handleVoiceRecording = (transcript) => {
    if (transcript) {
      sendMessage(transcript)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center text-white">
        <h2 className="text-3xl font-bold mb-2">AI Coach Chat</h2>
        <p className="text-white/70">Get personalized guidance and support</p>
      </div>

      {/* Chat Container */}
      <Card className="glass-effect border-white/20 h-96 flex flex-col">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <AgentChatBubble
              key={message.id}
              variant={message.type}
              content={message.content}
              timestamp={message.timestamp}
            />
          ))}
          {isLoading && (
            <AgentChatBubble
              variant="assistant"
              content="Thinking..."
              isLoading={true}
            />
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t border-white/20 p-4">
          <form onSubmit={handleSubmit} className="flex space-x-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="How are you feeling today?"
              className="flex-1 bg-white/10 border border-white/30 rounded-lg px-4 py-2 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            
            {hasFeature('voice-journaling') && (
              <AudioRecorder
                onTranscript={handleVoiceRecording}
                isRecording={isRecording}
                setIsRecording={setIsRecording}
              />
            )}
            
            <Button
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              className="bg-accent text-white hover:bg-accent/90 px-4 py-2"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </Card>

      {/* Quick Actions */}
      <Card className="glass-effect border-white/20 p-4">
        <h3 className="text-lg font-semibold text-white mb-3">Quick Check-ins</h3>
        <div className="grid grid-cols-2 gap-2">
          {[
            "I'm feeling great today!",
            "This is challenging",
            "I have good energy",
            "I'm feeling hungry"
          ].map((quickMessage) => (
            <button
              key={quickMessage}
              onClick={() => sendMessage(quickMessage)}
              className="p-3 bg-white/5 hover:bg-white/10 rounded-lg text-white/80 text-sm transition-colors border border-white/10"
            >
              {quickMessage}
            </button>
          ))}
        </div>
      </Card>

      {!hasFeature('ai-coaching') && (
        <Card className="glass-effect border-white/20 p-4 border-accent/50">
          <div className="text-center text-white">
            <h3 className="font-semibold mb-2">Upgrade for Enhanced AI Coaching</h3>
            <p className="text-white/70 text-sm mb-3">
              Get personalized plan adjustments and advanced insights
            </p>
            <Button className="bg-accent text-white hover:bg-accent/90">
              Upgrade Now
            </Button>
          </div>
        </Card>
      )}
    </div>
  )
}