"use client"

import type React from "react"
import type { SpeechRecognition } from "web-speech-api"
import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, X, Send, Bot, User, Mic, MicOff, Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Message {
  id: number
  text: string
  sender: "user" | "bot"
  timestamp: Date
}

const knowledgeBase: { keywords: string[]; response: string }[] = [
  {
    keywords: ["hello", "hi", "hey", "greetings"],
    response:
      "Hello! I'm the AI assistant for this portfolio. How can I help you learn more about the skills, experience, or projects showcased here?",
  },
  {
    keywords: ["name", "who", "introduce", "shahnawaz"],
    response:
      "This portfolio belongs to Shahnawaz, a Senior Network & Security Engineer with 5+ years of experience in enterprise networking, cybersecurity, and cloud infrastructure.",
  },
  {
    keywords: ["experience", "years", "work"],
    response:
      "Shahnawaz has over 5 years of professional experience spanning enterprise networking, security operations, cloud infrastructure including AWS and Azure, and system administration. He currently works at Orion Integra.",
  },
  {
    keywords: ["skills", "expertise", "know", "technologies"],
    response:
      "Core skills include Network Security such as Firewalls, VPNs, and IDS/IPS. Cloud Platforms including AWS, Azure, and GCP. Also Cisco Systems, Windows Server, Linux Administration, Active Directory, Virtualization with VMware and Hyper-V, and Security Auditing.",
  },
  {
    keywords: ["education", "degree", "study", "qualification"],
    response:
      "Shahnawaz has relevant certifications and training in network engineering, cybersecurity, and cloud technologies. Continuous learning is a priority in this ever-evolving field.",
  },
  {
    keywords: ["contact", "reach", "email", "phone", "hire"],
    response:
      "You can reach Shahnawaz via Email at integraorion@gmail.com, Phone at +91 62003 99921, LinkedIn at linkedin.com/in/mdsnz, or Instagram at @ig_snz.",
  },
  {
    keywords: ["project", "portfolio", "work", "done"],
    response:
      "Key projects include Enterprise Network Security implementations, Cloud Infrastructure Design, Data Center Management, and Security Audit & Compliance work. Each project demonstrates expertise in designing robust and secure solutions.",
  },
  {
    keywords: ["location", "where", "based", "city"],
    response:
      "Shahnawaz is based in India, available for both on-site and remote opportunities. Open to discussing projects worldwide.",
  },
  {
    keywords: ["available", "hire", "freelance", "job", "opportunity"],
    response:
      "Yes! Shahnawaz is open to new opportunities including full-time positions, consulting, and freelance projects. Feel free to reach out via email at integraorion@gmail.com to discuss potential collaborations.",
  },
  {
    keywords: ["network", "networking", "cisco", "router", "switch"],
    response:
      "Shahnawaz has extensive experience with enterprise networking including Cisco routers and switches, network design, VLAN configuration, routing protocols like OSPF, BGP, and EIGRP, and network troubleshooting.",
  },
  {
    keywords: ["security", "firewall", "cybersecurity", "protection"],
    response:
      "Security expertise includes firewall configuration with Fortinet, Palo Alto, and Cisco ASA. Also intrusion detection and prevention, VPN implementation, security audits, and compliance frameworks.",
  },
  {
    keywords: ["cloud", "aws", "azure", "gcp"],
    response:
      "Shahnawaz is proficient in cloud platforms including AWS with EC2, VPC, S3, and IAM. Also Microsoft Azure Virtual Networks and AD, and Google Cloud Platform. Experience with hybrid cloud architectures and cloud security.",
  },
  {
    keywords: ["server", "windows", "linux", "admin"],
    response:
      "Strong system administration skills in Windows Server 2016, 2019, and 2022, and Linux distributions. Experience with Active Directory, Group Policy, DNS, DHCP, and server hardening.",
  },
  {
    keywords: ["certifications", "certified", "cert"],
    response:
      "Shahnawaz holds industry-recognized certifications in networking and security domains. Committed to continuous professional development and staying current with the latest technologies.",
  },
  {
    keywords: ["orion", "integra", "company", "current"],
    response:
      "Shahnawaz currently works at Orion Integra, where he handles network infrastructure, security implementations, and cloud solutions for enterprise clients.",
  },
  {
    keywords: ["thank", "thanks", "bye", "goodbye"],
    response: "Thank you for your interest! Feel free to reach out anytime. Have a great day!",
  },
]

const defaultResponses = [
  "That's an interesting question! For specific details, feel free to reach out directly at integraorion@gmail.com.",
  "I'd be happy to help with more information. Could you ask about skills, experience, projects, or contact details?",
  "Great question! You can explore the portfolio sections above or ask me about specific areas like networking, security, or cloud expertise.",
]

function findResponse(input: string): string {
  const lowerInput = input.toLowerCase()

  for (const item of knowledgeBase) {
    if (item.keywords.some((keyword) => lowerInput.includes(keyword))) {
      return item.response
    }
  }

  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi! I'm the AI assistant for Shahnawaz's portfolio. Ask me about skills, experience, projects, or how to get in touch! You can also use voice commands by clicking the microphone.",
      sender: "bot",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const [speechSupported, setSpeechSupported] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const synthRef = useRef<SpeechSynthesis | null>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      if (SpeechRecognition) {
        setSpeechSupported(true)
        const recognition = new SpeechRecognition()
        recognition.continuous = false
        recognition.interimResults = false
        recognition.lang = "en-US"

        recognition.onresult = (event) => {
          const transcript = event.results[0][0].transcript
          setInputValue(transcript)
          // Auto-send after voice input
          setTimeout(() => {
            handleVoiceSend(transcript)
          }, 300)
        }

        recognition.onerror = () => {
          setIsListening(false)
        }

        recognition.onend = () => {
          setIsListening(false)
        }

        recognitionRef.current = recognition
      }

      synthRef.current = window.speechSynthesis
    }
  }, [])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const speakResponse = (text: string) => {
    if (!synthRef.current || !voiceEnabled) return

    // Cancel any ongoing speech
    synthRef.current.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 0.95
    utterance.pitch = 1
    utterance.volume = 1
    utterance.lang = "en-US"

    // Try to use a natural voice
    const voices = synthRef.current.getVoices()
    const preferredVoice = voices.find(
      (voice) =>
        voice.name.includes("Google") ||
        voice.name.includes("Microsoft") ||
        voice.name.includes("Samantha") ||
        voice.name.includes("Daniel"),
    )
    if (preferredVoice) {
      utterance.voice = preferredVoice
    }

    utterance.onstart = () => setIsSpeaking(true)
    utterance.onend = () => setIsSpeaking(false)
    utterance.onerror = () => setIsSpeaking(false)

    synthRef.current.speak(utterance)
  }

  const handleVoiceSend = (text: string) => {
    if (!text.trim()) return

    const userMessage: Message = {
      id: Date.now(),
      text: text,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    setTimeout(
      () => {
        const responseText = findResponse(text)
        const botResponse: Message = {
          id: Date.now() + 1,
          text: responseText,
          sender: "bot",
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, botResponse])
        setIsTyping(false)

        // Auto-speak the response
        if (voiceEnabled) {
          speakResponse(responseText)
        }
      },
      800 + Math.random() * 700,
    )
  }

  const handleSend = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now(),
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    const currentInput = inputValue
    setInputValue("")
    setIsTyping(true)

    setTimeout(
      () => {
        const responseText = findResponse(currentInput)
        const botResponse: Message = {
          id: Date.now() + 1,
          text: responseText,
          sender: "bot",
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, botResponse])
        setIsTyping(false)

        // Speak response if voice is enabled
        if (voiceEnabled) {
          speakResponse(responseText)
        }
      },
      800 + Math.random() * 700,
    )
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const toggleListening = () => {
    if (!recognitionRef.current) return

    if (isListening) {
      recognitionRef.current.stop()
      setIsListening(false)
    } else {
      try {
        recognitionRef.current.start()
        setIsListening(true)
      } catch {
        // Recognition already started
      }
    }
  }

  const stopSpeaking = () => {
    if (synthRef.current) {
      synthRef.current.cancel()
      setIsSpeaking(false)
    }
  }

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center glow-border"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
            >
              <MessageCircle className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-20 sm:bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 h-[60vh] sm:h-[500px] max-h-[500px] glass rounded-2xl overflow-hidden flex flex-col glow-border"
          >
            {/* Header */}
            <div className="p-4 border-b border-border bg-card/50 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <Bot className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">AI Voice Assistant</h3>
                <p className="text-xs text-muted-foreground">
                  {isListening ? "Listening..." : isSpeaking ? "Speaking..." : "Voice enabled"}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => {
                  if (isSpeaking) {
                    stopSpeaking()
                  }
                  setVoiceEnabled(!voiceEnabled)
                }}
              >
                {voiceEnabled ? (
                  <Volume2 className="w-4 h-4 text-primary" />
                ) : (
                  <VolumeX className="w-4 h-4 text-muted-foreground" />
                )}
              </Button>
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${isListening ? "bg-red-500" : "bg-green-500"} animate-pulse`} />
                <span className="text-xs text-muted-foreground">{isListening ? "Recording" : "Online"}</span>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2 ${message.sender === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.sender === "user" ? "bg-primary/20" : "bg-secondary"
                    }`}
                  >
                    {message.sender === "user" ? (
                      <User className="w-4 h-4 text-primary" />
                    ) : (
                      <Bot className="w-4 h-4 text-primary" />
                    )}
                  </div>
                  <div
                    className={`max-w-[75%] p-3 rounded-2xl text-sm whitespace-pre-line ${
                      message.sender === "user"
                        ? "bg-primary text-primary-foreground rounded-tr-sm"
                        : "bg-secondary text-secondary-foreground rounded-tl-sm"
                    }`}
                  >
                    {message.text}
                  </div>
                </motion.div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-2">
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                    <Bot className="w-4 h-4 text-primary" />
                  </div>
                  <div className="bg-secondary p-3 rounded-2xl rounded-tl-sm flex gap-1">
                    <span
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    />
                    <span
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    />
                    <span
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input with Voice Controls */}
            <div className="p-4 border-t border-border bg-card/50">
              <div className="flex gap-2">
                {speechSupported && (
                  <Button
                    onClick={toggleListening}
                    size="icon"
                    variant={isListening ? "destructive" : "secondary"}
                    className={`rounded-full w-10 h-10 flex-shrink-0 ${isListening ? "animate-pulse" : ""}`}
                  >
                    {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  </Button>
                )}
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={isListening ? "Listening..." : "Type or speak..."}
                  className="flex-1 bg-secondary text-foreground rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 placeholder:text-muted-foreground"
                  disabled={isListening}
                />
                <Button
                  onClick={handleSend}
                  size="icon"
                  className="rounded-full w-10 h-10"
                  disabled={!inputValue.trim() || isListening}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-[10px] text-muted-foreground text-center mt-2">
                {speechSupported
                  ? "Voice enabled • Click mic to speak • Zero API usage"
                  : "Voice not supported • Type to chat • Zero API usage"}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
