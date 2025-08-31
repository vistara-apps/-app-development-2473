import React from 'react'
import { format } from 'date-fns'
import { Bot, User } from 'lucide-react'

export const AgentChatBubble = ({ 
  variant = 'user', 
  content, 
  timestamp,
  isLoading = false 
}) => {
  const isUser = variant === 'user'
  
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`max-w-xs lg:max-w-md ${isUser ? 'order-2' : 'order-1'}`}>
        <div className={`flex items-end space-x-2 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
            isUser ? 'bg-white/20' : 'bg-accent/20'
          }`}>
            {isUser ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-accent" />}
          </div>
          
          <div className={`px-4 py-2 rounded-lg ${
            isUser 
              ? 'bg-white/20 text-white' 
              : 'bg-white/10 text-white border border-white/20'
          }`}>
            {isLoading ? (
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              </div>
            ) : (
              <p className="text-sm">{content}</p>
            )}
            
            {timestamp && !isLoading && (
              <p className="text-xs text-white/50 mt-1">
                {format(new Date(timestamp), 'h:mm a')}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}