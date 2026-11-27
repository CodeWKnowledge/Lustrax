import React, { useState } from 'react'
import Button from '@/components/ui/Button'
import { useAuth } from '@/context/AuthContext'
import { useModal } from '@/context/ModalContext'
import { EyeIcon, ViewOffIcon } from 'hugeicons-react'
import GoogleAuthButton from './GoogleAuthButton'

/**
 * SignupForm Component
 * Streamlined registration for customers.
 */
const SignupForm = ({ onToggleMode, onComplete }) => {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const { signUp } = useAuth()
  const { showAlert } = useModal()

  const isFormValid = fullName.trim().length >= 2 && email.includes('@') && password.length >= 6

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!isFormValid) return
    
    setLoading(true)
    const { data, error } = await signUp(email.trim(), password, fullName.trim())
    if (error) {
      showAlert('Sign Up Error', error.message)
    } else {
      if (data?.session) {
        onComplete()
      } else {
        await showAlert('Welcome to Lustrax', 'Your account has been created. If required, check your email to confirm.')
        onComplete()
      }
    }
    setLoading(false)
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-1">
         <h2 className="text-xl font-normal tracking-[0.25em] text-charcoal uppercase">Create Account</h2>
         <p className="text-[10px] text-gray-400 font-medium">Join Lustrax for faster checkout & tracking</p>
      </div>

      {/* 1-Click Google Sign Up */}
      <GoogleAuthButton text="Sign up with Google" onComplete={onComplete} />

      <div className="flex items-center my-4">
        <div className="flex-grow border-t border-gray-100"></div>
        <span className="px-3 text-[10px] uppercase tracking-widest text-gray-400 font-medium">or with email</span>
        <div className="flex-grow border-t border-gray-100"></div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1">
          <label className="text-[9px] uppercase font-bold tracking-[0.15em] text-gray-400">Full Name</label>
          <input 
            id="signup-name"
            type="text"
            name="name"
            value={fullName}
            onChange={e => setFullName(e.target.value)}
            className="w-full bg-transparent border-b border-gray-200 py-2.5 outline-none focus:border-charcoal transition-luxury font-medium text-xs placeholder:text-gray-300"
            placeholder="e.g. Adeola Adeleke"
            required
            autoComplete="name"
            autoCorrect="on"
            autoCapitalize="words"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[9px] uppercase font-bold tracking-[0.15em] text-gray-400">Email Address</label>
          <input 
            id="signup-email"
            type="email"
            name="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full bg-transparent border-b border-gray-200 py-2.5 outline-none focus:border-charcoal transition-luxury font-medium text-xs placeholder:text-gray-300"
            placeholder="your@email.com"
            required
            autoComplete="email"
            autoCapitalize="none"
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between items-center">
            <label className="text-[9px] uppercase font-bold tracking-[0.15em] text-gray-400">Password</label>
            <span className="text-[8px] text-gray-400">Min. 6 characters</span>
          </div>
          <div className="relative group">
            <input 
              id="signup-password"
              type={showPassword ? "text" : "password"} 
              name="new-password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-transparent border-b border-gray-200 py-2.5 pr-10 outline-none focus:border-charcoal transition-luxury font-medium text-xs placeholder:text-gray-300"
              placeholder="••••••••"
              required
              minLength={6}
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-0 bottom-2.5 text-gray-400 hover:text-charcoal transition-luxury px-1"
            >
              {showPassword ? <ViewOffIcon size={15} /> : <EyeIcon size={15} />}
            </button>
          </div>
        </div>
         
        <div className="pt-3">
          <Button 
            type="submit" 
            disabled={loading || !isFormValid} 
            className="w-full h-12 text-[10px] tracking-[0.2em] !bg-charcoal text-white hover:!bg-gold transition-luxury disabled:opacity-40" 
            variant="primary"
          >
             {loading ? 'Creating Account...' : 'CREATE ACCOUNT'}
          </Button>
        </div>
      </form>

      <div className="text-center pt-2">
         <button 
           onClick={onToggleMode}
           className="text-[10px] text-gray-500 font-medium hover:text-charcoal transition-luxury"
         >
           Already have an account? <span className="font-bold underline text-charcoal">Sign In</span>
         </button>
      </div>
    </div>
  )
}

export default SignupForm
