import React, { useState } from 'react'
import { Mic, MicOff } from 'lucide-react'
import { Button } from './Button'

export const AudioRecorder = ({ 
  onTranscript, 
  isRecording, 
  setIsRecording 
}) => {
  const [recordingData, setRecordingData] = useState(null)

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      setIsRecording(true)
      
      // Mock recording simulation
      setTimeout(() => {
        stopRecording()
        // Mock transcript
        onTranscript("I'm feeling good today, thanks for asking!")
      }, 3000)
    } catch (error) {
      console.error('Error accessing microphone:', error)
    }
  }

  const stopRecording = () => {
    setIsRecording(false)
    setRecordingData(null)
  }

  return (
    <Button
      type="button"
      onClick={isRecording ? stopRecording : startRecording}
      className={`px-3 py-2 ${
        isRecording 
          ? 'bg-red-500 hover:bg-red-600 text-white' 
          : 'bg-white/10 border border-white/30 text-white hover:bg-white/20'
      }`}
    >
      {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
    </Button>
  )
}