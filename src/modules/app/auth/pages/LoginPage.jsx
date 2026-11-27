import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { useModal } from '@/context/ModalContext'
import Button from '@/components/ui/Button'
import { motion } from 'framer-motion'
import GoogleAuthButton from '@/modules/app/auth/components/GoogleAuthButton'

const LoginPage = () => {
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn, profile } = useAuth()
  const { showAlert } = useModal()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!identifier.trim() || !password.trim()) {
      showAlert('Input Required', 'Please enter your email and password.')
      return
    }

    setLoading(true)
    const { error } = await signIn(identifier, password)
    
    if (error) {
      showAlert('Sign In Failed', error.message)
    } else {
      if (profile?.role === 'admin') navigate('/admin')
      else navigate('/dashboard')
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-soft-bg px-6 py-24">
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white p-8 sm:p-12 rounded-luxury shadow-premium border border-gold-subtle relative z-10"
      >
        <div className="text-center mb-8 space-y-3">
           <Link to="/" className="inline-flex flex-col items-center">
              <span className="text-2xl font-bold tracking-[0.5em] text-charcoal font-serif">LUSTRAX.</span>
              <span className="text-[10px] tracking-[0.4em] text-gold font-bold">JEWELRIES</span>
           </Link>
           <h2 className="text-2xl font-bold tracking-tight font-serif uppercase pt-2">Sign In</h2>
           <p className="text-xs text-gray-400">Welcome back to your collection</p>
        </div>

        {/* 1-Click Google Sign In */}
        <GoogleAuthButton text="Sign in with Google" onComplete={() => navigate('/dashboard')} />

        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-100"></div>
          <span className="px-3 text-[10px] uppercase tracking-widest text-gray-400 font-medium">or with email</span>
          <div className="flex-grow border-t border-gray-100"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold tracking-[0.15em] text-gray-500">Email Address</label>
            <input 
              type="email" 
              value={identifier} 
              onChange={e => setIdentifier(e.target.value)}
              className="w-full bg-soft-bg border border-gray-100 rounded-md p-4 outline-none focus:border-gold transition-luxury font-medium text-xs shadow-sm"
              placeholder="your@email.com" 
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold tracking-[0.15em] text-gray-500">Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-soft-bg border border-gray-100 rounded-md p-4 outline-none focus:border-gold transition-luxury font-medium text-xs shadow-sm"
              placeholder="••••••••" 
              required
            />
          </div>
          <Button type="submit" disabled={loading} className="w-full h-12 !bg-charcoal text-white hover:!bg-gold transition-luxury text-xs tracking-widest" variant="primary">
             {loading ? 'SIGNING IN...' : 'SIGN IN'}
          </Button>
        </form>

        <p className="mt-8 text-center text-xs text-gray-400">
           Don't have an account? <Link to="/signup" className="text-gold font-bold hover:underline ml-1">Create One</Link>
        </p>
      </motion.div>
    </div>
  )
}

export default LoginPage
