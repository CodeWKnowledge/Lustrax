import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '@/context/AuthContext'
import { Cancel01Icon } from 'hugeicons-react'
import Button from '@/components/ui/Button'
import LoginForm from './LoginForm'
import SignupForm from './SignupForm'
import GoogleAuthButton from './GoogleAuthButton'

/**
 * AuthModal Container
 * Clean, lightweight, frictionless modal for customers.
 */
const AuthModal = () => {
  const { isAuthModalOpen, closeAuthModal, authMode } = useAuth()
  const [mode, setMode] = useState(authMode || 'login')

  useEffect(() => {
    if (authMode) setMode(authMode)
  }, [authMode, isAuthModalOpen])

  const toggleMode = () => setMode(prev => prev === 'login' ? 'signup' : 'login')

  return (
    <AnimatePresence>
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAuthModal}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-[420px] bg-white p-7 sm:p-9 rounded-md shadow-2xl border border-gray-100 overflow-hidden"
          >
            <button 
              onClick={closeAuthModal}
              className="absolute top-5 right-5 text-gray-400 hover:text-charcoal transition-all p-1"
              aria-label="Close"
            >
               <Cancel01Icon size={18} />
            </button>

            {mode === 'select' ? (
              <div className="text-center space-y-6 py-4">
                 <div className="space-y-1">
                   <h2 className="text-2xl font-serif font-bold tracking-wider text-charcoal">LUSTRAX</h2>
                   <p className="text-[10px] uppercase tracking-[0.25em] text-gold font-semibold">Fine Jewelries</p>
                 </div>
                 <p className="text-xs text-gray-500 leading-relaxed max-w-xs mx-auto">
                   Sign in to track orders, save your wishlist, and enjoy express checkout.
                 </p>

                 <div className="space-y-3 pt-2">
                    <GoogleAuthButton onComplete={closeAuthModal} />

                    <div className="flex items-center my-3">
                      <div className="flex-grow border-t border-gray-100"></div>
                      <span className="px-3 text-[10px] uppercase tracking-widest text-gray-400 font-medium">or</span>
                      <div className="flex-grow border-t border-gray-100"></div>
                    </div>

                    <Button 
                      onClick={() => setMode('signup')} 
                      className="w-full h-11 text-[10px] tracking-widest !bg-charcoal text-white hover:!bg-gold transition-luxury"
                    >
                      Create Account with Email
                    </Button>
                    <Button 
                      onClick={() => setMode('login')} 
                      variant="outline" 
                      className="w-full h-11 text-[10px] tracking-widest border-gray-200 text-charcoal hover:border-charcoal"
                    >
                      Sign In to Existing Account
                    </Button>
                 </div>
              </div>
            ) : mode === 'login' ? (
              <LoginForm onToggleMode={toggleMode} onComplete={closeAuthModal} />
            ) : (
              <SignupForm onToggleMode={toggleMode} onComplete={closeAuthModal} />
            )}
            
            <p className="mt-6 text-[9px] text-gray-400 text-center uppercase tracking-[0.2em]">
               100% Secure • Authenticated by Supabase
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default AuthModal
