import React, { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Search01Icon, 
  PackageIcon, 
  TruckDeliveryIcon, 
  CheckmarkCircle01Icon, 
  Clock01Icon, 
  InformationCircleIcon, 
  ArrowLeft01Icon,
  ShoppingBag02Icon
} from 'hugeicons-react'
import Button from '@/components/ui/Button'
import StatusBadge from '@/modules/app/admin/components/ui/StatusBadge'
import { formatCurrency, formatLuxuryDate } from '@/utils/formatters'
import { toast } from 'react-hot-toast'

const STEPS = [
  { key: 'confirmed', label: 'Order Confirmed', description: 'Payment verified and secured.' },
  { key: 'processing', label: 'In Preparation', description: 'Master jewelers inspecting & boxing pieces.' },
  { key: 'shipped', label: 'Shipped', description: 'Dispatched with verified courier transit.' },
  { key: 'out_for_delivery', label: 'Out for Delivery', description: 'Courier arrived in your city/area.' },
  { key: 'delivered', label: 'Delivered', description: 'Package safely delivered to recipient.' }
]

const TrackOrderPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialRef = searchParams.get('ref') || ''
  
  const [reference, setReference] = useState(initialRef)
  const [emailOrPhone, setEmailOrPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [order, setOrder] = useState(null)
  const [errorMsg, setErrorMsg] = useState('')

  const handleTrack = async (refToUse = reference) => {
    if (!refToUse || !refToUse.trim()) {
      toast.error('Please enter your Order Reference Number')
      return
    }

    setLoading(true)
    setErrorMsg('')
    setOrder(null)

    try {
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/track-order`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`
        },
        body: JSON.stringify({
          reference: refToUse.trim(),
          emailOrPhone: emailOrPhone.trim() || undefined
        })
      })

      const data = await response.json()

      if (response.ok && data.found) {
        setOrder(data.order)
        setSearchParams({ ref: refToUse.trim() })
      } else {
        setErrorMsg(data.message || data.error || 'No order matching this reference was found.')
      }
    } catch (err) {
      console.error('Track error:', err)
      setErrorMsg('Network issue encountered while connecting to Lustrax tracking service.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (initialRef) {
      handleTrack(initialRef)
    }
  }, [])

  const getStepStatus = (stepKey, currentStatus) => {
    const orderProgression = ['pending', 'confirmed', 'paid', 'processing', 'shipped', 'out_for_delivery', 'delivered']
    const normalizedCurrent = currentStatus === 'paid' ? 'confirmed' : currentStatus

    const currentIdx = orderProgression.indexOf(normalizedCurrent)
    const thisIdx = orderProgression.indexOf(stepKey)

    if (currentStatus === 'cancelled') return 'cancelled'
    if (thisIdx < currentIdx) return 'completed'
    if (thisIdx === currentIdx) return 'current'
    return 'pending'
  }

  return (
    <div className="bg-white min-h-screen pt-28 sm:pt-36 pb-24 px-4 sm:px-6 lg:px-12">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-[10px] tracking-[0.4em] uppercase text-gold font-bold">
            Real-Time Logistics
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif text-charcoal uppercase tracking-tight">
            Track Your Order
          </h1>
          <p className="text-xs text-gray-500 max-w-md mx-auto leading-relaxed">
            Enter your order reference number from your confirmation email or receipt to view live fulfillment updates.
          </p>
        </div>

        {/* Search Bar Card */}
        <div className="bg-soft-bg/40 border border-gray-100 rounded-luxury p-6 sm:p-8 shadow-sm">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleTrack(); }} 
            className="flex flex-col sm:flex-row gap-4 items-stretch"
          >
            <div className="flex-grow relative">
              <input 
                type="text"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                placeholder="ENTER ORDER REF (E.G. LST-123456789)"
                className="w-full h-13 px-4 bg-white border border-gray-200 rounded-sm font-medium text-xs text-charcoal placeholder:text-gray-400 uppercase tracking-widest focus:border-gold outline-none transition-luxury shadow-sm"
              />
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="h-13 px-8 text-xs tracking-widest uppercase !bg-charcoal text-white hover:!bg-gold transition-luxury shrink-0 font-bold"
            >
              <Search01Icon size={16} className="mr-2" />
              {loading ? 'Locating...' : 'Track Order'}
            </Button>
          </form>

          <p className="text-[10px] text-gray-400 mt-3 text-center sm:text-left">
            Need assistance? Reach our concierge directly on <a href="https://wa.me/2348160000000" target="_blank" rel="noopener noreferrer" className="text-gold font-bold hover:underline">WhatsApp</a>.
          </p>
        </div>

        {/* Error State */}
        {errorMsg && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 bg-red-50 border border-red-200 rounded-md text-center space-y-2"
          >
            <p className="text-xs font-bold text-red-700 uppercase tracking-wider">{errorMsg}</p>
            <p className="text-[11px] text-red-500">
              Please double check the reference number sent to your email or SMS receipt.
            </p>
          </motion.div>
        )}

        {/* Order Details Result */}
        {order && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-neutral-border rounded-luxury overflow-hidden shadow-lg space-y-8"
          >
            {/* Top Bar Summary */}
            <div className="bg-stone p-6 sm:p-8 border-b border-neutral-border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="text-[9px] uppercase tracking-widest font-bold text-gray-400">Order Reference</span>
                <h3 className="text-xl font-bold font-mono text-charcoal">#{order.reference}</h3>
                <span className="text-[10px] text-gray-400">Placed on {formatLuxuryDate(order.created_at)}</span>
              </div>
              <div className="text-left sm:text-right space-y-1">
                <span className="text-[9px] uppercase tracking-widest font-bold text-gray-400 block">Current Status</span>
                <StatusBadge status={order.status} />
              </div>
            </div>

            {/* Stepper Visual Journey */}
            <div className="px-6 sm:px-10 py-6">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.25em] text-gray-400 mb-8 text-center sm:text-left">
                Fulfillment Journey
              </h4>

              <div className="relative">
                {/* Horizontal progress bar for desktop */}
                <div className="hidden md:block absolute top-4 left-6 right-6 h-0.5 bg-gray-100 z-0" />

                <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative z-10">
                  {STEPS.map((step, idx) => {
                    const status = getStepStatus(step.key, order.status)
                    const isDone = status === 'completed'
                    const isCurrent = status === 'current'

                    return (
                      <div key={step.key} className="flex md:flex-col items-center md:items-center text-left md:text-center gap-4 md:gap-3">
                        <div 
                          className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-luxury shrink-0 ${
                            isCurrent 
                              ? 'bg-gold text-white ring-4 ring-gold/20 shadow-md' 
                              : isDone 
                                ? 'bg-charcoal text-white' 
                                : 'bg-gray-100 text-gray-400'
                          }`}
                        >
                          {isDone ? '✓' : idx + 1}
                        </div>

                        <div className="space-y-1">
                          <p className={`text-xs uppercase font-bold tracking-wider ${isCurrent ? 'text-charcoal' : isDone ? 'text-gray-700' : 'text-gray-400'}`}>
                            {step.label}
                          </p>
                          <p className="text-[10px] text-gray-400 leading-snug">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Logistics & Items Summary Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-6 sm:px-10 pb-10 pt-4 border-t border-gray-100">
              
              {/* Destination & Recipient */}
              <div className="space-y-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-gray-400 block border-b border-gray-100 pb-2">
                  Delivery Details
                </span>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Recipient:</span>
                    <strong className="text-charcoal">{order.recipient_name}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Destination:</span>
                    <strong className="text-charcoal">{order.destination}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Notification Email:</span>
                    <span className="text-gray-600 font-mono">{order.masked_email}</span>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="space-y-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-gray-400 block border-b border-gray-100 pb-2">
                  Purchased Items ({order.items.length})
                </span>
                <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex justify-between items-center text-xs border-b border-gray-50 pb-2">
                      <div className="space-y-0.5">
                        <p className="font-semibold text-charcoal">{item.name}</p>
                        <p className="text-[10px] text-gray-400">Qty: {item.quantity}</p>
                      </div>
                      <span className="font-bold text-charcoal">{formatCurrency(item.price * item.quantity)}</span>
                    </div>
                  ))}
                  <div className="flex justify-between items-center pt-2 text-xs">
                    <span className="font-bold text-charcoal uppercase tracking-wider">Total Value</span>
                    <span className="font-bold text-gold text-sm font-price">{formatCurrency(order.total_amount)}</span>
                  </div>
                </div>
              </div>

            </div>

          </motion.div>
        )}

      </div>
    </div>
  )
}

export default TrackOrderPage
