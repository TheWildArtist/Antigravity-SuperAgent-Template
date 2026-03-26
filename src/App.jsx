import React, { useEffect, useState } from 'react'
import { Database, Brain, StickyNote, Activity, Image, Calendar, Cloud, LayoutDashboard } from 'lucide-react'
import { supabase } from './lib/supabase'

const ServiceCard = ({ name, icon: Icon, status, description }) => {
  const isConnected = status === 'online'
  
  return (
    <div className={`status-card ${isConnected ? 'connected' : 'offline'}`}>
      <div className="icon-wrapper">
        <Icon size={32} />
      </div>
      <h3 style={{ margin: '0.5rem 0' }}>{name}</h3>
      <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '1rem' }}>{description}</p>
      <span className={`badge ${isConnected ? 'badge-connected' : 'badge-offline'}`}>
        {status}
      </span>
    </div>
  )
}

function App() {
  const [services, setServices] = useState([
    { id: 'supabase', name: 'Supabase', icon: Database, status: 'offline', description: 'Database & Auth' },
    { id: 'pinecone', name: 'Pinecone', icon: Brain, status: 'offline', description: 'Vector Memory DB' },
    { id: 'notion', name: 'Notion', icon: LayoutDashboard, status: 'offline', description: 'Master Projects DB' },
    { id: 'n8n', name: 'N8N', icon: Activity, status: 'offline', description: 'Workflow Automation' },
    { id: 'openai', name: 'OpenAI Brain', icon: Brain, status: 'offline', description: 'Logic & Reasoning' },
    { id: 'telegram', name: 'Telegram Bot', icon: Activity, status: 'offline', description: 'Mobile Interface' },
    { id: 'google', name: 'Google Workspace', icon: Calendar, status: 'offline', description: 'Calendar & Tasks' },
    { id: 'vercel', name: 'Vercel', icon: Cloud, status: 'offline', description: 'Deployment Hub' },
  ])

  useEffect(() => {
    const checkConnections = () => {
      const vars = import.meta.env
      
      const newStatus = {
        supabase: vars.VITE_SUPABASE_URL && vars.VITE_SUPABASE_ANON_KEY && !vars.VITE_SUPABASE_URL.includes('YOUR_'),
        pinecone: !!vars.VITE_PINECONE_API_KEY,
        notion: !!vars.VITE_NOTION_API_KEY,
        n8n: !!vars.VITE_N8N_API_KEY,
        openai: !!vars.VITE_OPENAI_API_KEY,
        telegram: !!vars.VITE_TELEGRAM_BOT_TOKEN,
        google: !!vars.VITE_GOOGLE_API_KEY,
        vercel: !!vars.VITE_VERCEL_API_KEY,
      }
      
      setServices(prev => prev.map(s => ({
        ...s,
        status: newStatus[s.id] ? 'online' : 'offline'
      })))
    }

    checkConnections()
  }, [])

  return (
    <div className="command-center">
      <header className="hud-header">
        <h1>ANTIGRAVITY SUPER AGENT</h1>
        <p style={{ color: '#64748b' }}>ADHD Life Assistant Protocol | Initializing Connections...</p>
      </header>

      <div className="status-grid">
        {services.map(service => (
          <ServiceCard key={service.id} {...service} />
        ))}
      </div>

      <footer style={{ marginTop: '4rem', opacity: 0.5, textAlign: 'center' }}>
        <p>AWAITING ENVIRONMENT CONFIGURATION | PROTOCOL 0.1</p>
      </footer>
    </div>
  )
}

export default App
