import { useAuth } from '@/context/AuthContext'
import { useModal } from '@/context/ModalContext'
import { useState } from 'react'
import Button from '@/components/ui/Button'
import { EyeIcon, ViewOffIcon } from 'hugeicons-react'
import GoogleAuthButton from './GoogleAuthButton'

/**
 * LoginForm Component
 * Handles customer sign in with email/phone or 1-click Google.
 */
const LoginForm = ({ onToggleMode, onComplete }) => {
  const { signIn } = useAuth()
  const { showAlert } = useModal()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    const { error } = await signIn(identifier.trim(), password)
    if (error) showAlert('Sign In Failed', error.message)
    else onComplete()
    setLoading(false)
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-1">
         <h2 className="text-xl font-normal tracking-[0.25em] text-charcoal uppercase">Welcome Back</h2>
         <p className="text-[10px] text-gray-400 font-medium">Sign in to your account</p>
      </div>

      {/* 1-Click Google Sign In */}
      <GoogleAuthButton text="Sign in with Google" onComplete={onComplete} />

      <div className="flex items-center my-4">
        <div className="flex-grow border-t border-gray-100"></div>
        <span className="px-3 text-[10px] uppercase tracking-widest text-gray-400 font-medium">or with email</span>
        <div className="flex-grow border-t border-gray-100"></div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
         <div className="space-y-1">
            <label className="text-[9px] uppercase font-bold tracking-[0.15em] text-gray-400">Email Address</label>
            <input 
              id="login-identifier"
              type="email"
              name="email"
              value={identifier}
              onChange={e => setIdentifier(e.target.value)}
              className="w-full bg-transparent border-b border-gray-200 py-2.5 outline-none focus:border-charcoal transition-luxury font-medium text-xs placeholder:text-gray-300"
              placeholder="your@email.com"
              required
              autoComplete="email"
              autoCapitalize="none"
            />
         </div>
         <div className="space-y-1">
            <label className="text-[9px] uppercase font-bold tracking-[0.15em] text-gray-400">Password</label>
            <div className="relative group">
              <input 
                id="login-password"
                type={showPassword ? "text" : "password"} 
                name="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full bg-transparent border-b border-gray-200 py-2.5 pr-10 outline-none focus:border-charcoal transition-luxury font-medium text-xs placeholder:text-gray-300"
                placeholder="••••••••••"
                required
                autoComplete="current-password"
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
             disabled={loading} 
             className="w-full h-12 text-[10px] tracking-[0.2em] !bg-charcoal text-white hover:!bg-gold transition-luxury disabled:opacity-40" 
             variant="primary"
           >
              {loading ? 'Signing in...' : 'SIGN IN'}
           </Button>
         </div>
      </form>

      <div className="text-center pt-2">
         <button 
           onClick={onToggleMode}
           className="text-[10px] text-gray-500 font-medium hover:text-charcoal transition-luxury"
         >
           Don't have an account? <span className="font-bold underline text-charcoal">Create One</span>
         </button>
      </div>
    </div>
  )
}

export default LoginForm
