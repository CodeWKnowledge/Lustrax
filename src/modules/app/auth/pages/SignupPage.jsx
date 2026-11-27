import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { useModal } from '@/context/ModalContext'
import Button from '@/components/ui/Button'
import { motion } from 'framer-motion'
import GoogleAuthButton from '@/modules/app/auth/components/GoogleAuthButton'

const SignupPage = () => {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { signUp } = useAuth()
  const { showAlert } = useModal()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (password.length < 6) {
      showAlert('Password Requirement', 'Password must be at least 6 characters.')
      return
    }

    setLoading(true)
    const { data, error } = await signUp(email.trim(), password, fullName.trim())
    
    if (error) {
      showAlert('Registration Error', error.message)
    } else {
      if (data?.session) {
        navigate('/dashboard')
      } else {
        await showAlert('Welcome to Lustrax', 'Your account has been created successfully.')
        navigate('/login')
      }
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
           <h2 className="text-2xl font-bold tracking-tight font-serif uppercase pt-2">Create Account</h2>
           <p className="text-xs text-gray-400">Join Lustrax for faster checkout & tracking</p>
        </div>

        {/* 1-Click Google Sign Up */}
        <GoogleAuthButton text="Sign up with Google" onComplete={() => navigate('/dashboard')} />

        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-100"></div>
          <span className="px-3 text-[10px] uppercase tracking-widest text-gray-400 font-medium">or with email</span>
          <div className="flex-grow border-t border-gray-100"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase font-bold tracking-[0.15em] text-gray-500">Full Name</label>
            <input 
              type="text" 
              value={fullName} 
              onChange={e => setFullName(e.target.value)}
              className="w-full bg-soft-bg border border-gray-100 rounded-md p-3.5 outline-none focus:border-gold transition-luxury font-medium text-xs shadow-sm"
              placeholder="e.g. John Doe" 
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] uppercase font-bold tracking-[0.15em] text-gray-500">Email Address</label>
            <input 
              type="email" 
              value={email} 
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-soft-bg border border-gray-100 rounded-md p-3.5 outline-none focus:border-gold transition-luxury font-medium text-xs shadow-sm"
              placeholder="your@email.com" 
              required
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-[10px] uppercase font-bold tracking-[0.15em] text-gray-500">Password</label>
              <span className="text-[8px] text-gray-400">Min. 6 chars</span>
            </div>
            <input 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-soft-bg border border-gray-100 rounded-md p-3.5 outline-none focus:border-gold transition-luxury font-medium text-xs shadow-sm"
              placeholder="••••••••" 
              minLength={6}
              required
            />
          </div>

          <Button type="submit" disabled={loading} className="w-full h-12 !bg-charcoal text-white hover:!bg-gold transition-luxury text-xs tracking-widest mt-2" variant="primary">
             {loading ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT'}
          </Button>
        </form>

        <p className="mt-8 text-center text-xs text-gray-400">
           Already have an account? <Link to="/login" className="text-gold font-bold hover:underline ml-1">Sign In</Link>
        </p>
      </motion.div>
    </div>
  )
}

export default SignupPage
