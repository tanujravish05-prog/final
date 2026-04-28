import { useState, useRef, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useChat } from '../context/ChatContext'
import Btn from '../components/ui/Btn'

export default function ChatPage() {
  const { user } = useAuth()
  const { messages = [], addMessage: addMsg = () => {} } = useChat() || {}
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [chatMode, setChatMode] = useState('bot') // 'bot', 'transferring', 'human'
  const [assignedAdmin, setAssignedAdmin] = useState('')
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  const handleSend = () => {
    if (!input.trim()) return

    const userText = input;
    addMsg(userText, user?.role === 'admin' ? 'admin' : 'user')
    setInput('')

    // If an admin is using the interface, they just send messages normally
    if (user?.role === 'admin') return;

    if (chatMode === 'bot') {
      setIsTyping(true)
      
      setTimeout(() => {
        setIsTyping(false)
        const lowerInput = userText.toLowerCase()
        let isAdvanced = false

        let botReply = ""
        if (lowerInput.includes('price') || lowerInput.includes('cost') || lowerInput.includes('rent')) {
          botReply = "Our properties range from ₹18,000/mo for a studio apartment to ₹1,50,000/mo for a lakeside mansion. You can filter by price on the Browse page!"
        } else if (lowerInput.includes('location') || lowerInput.includes('where') || lowerInput.includes('city')) {
          botReply = "We have properties in major cities including Mumbai, Pune, Bangalore, Delhi, Gurgaon, and Jaipur!"
        } else if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
          botReply = "Hello! I am the NestFind Assistant. You can ask me about property locations, pricing, or request to speak with an admin."
        } else {
          isAdvanced = true
          botReply = "That sounds like an advanced question. Let me check our team's workload and connect you to an available admin..."
        }

        addMsg(botReply, 'admin')

        // Simulate Handover
        if (isAdvanced) {
          setChatMode('transferring')
          setIsTyping(true)

          setTimeout(() => {
            const admins = ['Rahul', 'Priya', 'Amit']
            const randomAdmin = admins[Math.floor(Math.random() * admins.length)]
            setAssignedAdmin(randomAdmin)
            
            setIsTyping(false)
            addMsg(`[System]: Transfer complete. Admin ${randomAdmin} has joined the chat based on current workload.`, 'system')
            
            setTimeout(() => {
              addMsg(`Hi, I'm ${randomAdmin}. I see you have a specific question. How can I assist you further?`, 'admin')
              setChatMode('human')
            }, 1000)

          }, 2500)
        }
      }, 1000)
    } else if (chatMode === 'human') {
      // Simulate human admin reading and replying
      setIsTyping(true)
      setTimeout(() => {
        setIsTyping(false)
        addMsg(`I'm looking into your request right now. Please give me a moment.`, 'admin')
      }, 2000)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSend()
  }

  // Determine chat header details
  let headerName = 'NestFind Assistant'
  let headerEmoji = '🤖'
  if (user?.role === 'admin') {
    headerName = 'Customer Chat'
    headerEmoji = '👤'
  } else if (chatMode === 'human') {
    headerName = `Admin ${assignedAdmin}`
    headerEmoji = '👤'
  } else if (chatMode === 'transferring') {
    headerName = 'Transferring...'
    headerEmoji = '⏳'
  }

  return (
    <div style={{ background: '#fff', borderRadius: 20, border: '1px solid var(--border)', height: 'calc(100vh - 160px)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      
      {/* Header */}
      <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--coral-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>
          {headerEmoji}
        </div>
        <div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 700 }}>
            {headerName}
          </h2>
          <p style={{ color: 'var(--coral)', fontSize: 13, fontWeight: 600 }}>Online</p>
        </div>
      </div>

      {/* Messages area */}
      <div style={{ flex: 1, padding: 24, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 16, background: 'var(--bg)' }}>
        {messages.map(msg => {
          if (msg.from === 'system') {
            return (
              <div key={msg.id} style={{ alignSelf: 'center', background: 'rgba(0,0,0,0.05)', padding: '6px 12px', borderRadius: 12, fontSize: 12, color: 'var(--slate)', fontStyle: 'italic' }}>
                {msg.text}
              </div>
            )
          }

          const isMe = msg.from === (user?.role === 'admin' ? 'admin' : 'user')
          return (
            <div key={msg.id} style={{ alignSelf: isMe ? 'flex-end' : 'flex-start', maxWidth: '75%' }}>
              <div style={{ 
                background: isMe ? 'var(--navy)' : '#fff', 
                color: isMe ? '#fff' : 'var(--navy)',
                padding: '12px 18px', 
                borderRadius: isMe ? '18px 18px 0 18px' : '18px 18px 18px 0',
                boxShadow: 'var(--shadow-sm)',
                fontSize: 15, lineHeight: 1.5
              }}>
                {msg.text}
              </div>
              <div style={{ fontSize: 11, color: 'var(--slate)', marginTop: 6, textAlign: isMe ? 'right' : 'left' }}>
                {msg.time}
              </div>
            </div>
          )
        })}

        {isTyping && (
          <div style={{ alignSelf: 'flex-start', background: '#fff', padding: '12px 18px', borderRadius: '18px 18px 18px 0', boxShadow: 'var(--shadow-sm)', color: 'var(--slate)', fontSize: 14 }}>
            {chatMode === 'human' ? `${assignedAdmin} is typing...` : 'Agent is typing...'}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div style={{ padding: 20, borderTop: '1px solid var(--border)', background: '#fff', display: 'flex', gap: 12 }}>
        <input 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={chatMode === 'transferring'}
          placeholder={chatMode === 'transferring' ? "Please wait..." : "Type your message here..."}
          style={{ flex: 1, padding: '0 20px', borderRadius: 100, border: '1px solid var(--border)', outline: 'none', fontSize: 15, background: chatMode === 'transferring' ? '#f5f5f5' : 'var(--bg)' }}
        />
        <Btn variant="primary" onClick={handleSend} disabled={chatMode === 'transferring'} style={{ borderRadius: 100, padding: '0 24px' }}>
          Send
        </Btn>
      </div>
    </div>
  )
}
