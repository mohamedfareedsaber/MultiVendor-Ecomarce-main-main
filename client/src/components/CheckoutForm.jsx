import React, { useState } from 'react'
import {
  PaymentElement,
  LinkAuthenticationElement,
  useStripe,
  useElements
} from '@stripe/react-stripe-js'
import { FiLock } from 'react-icons/fi'
import { app_url } from '../utils/config'

const CheckoutForm = ({ orderId }) => {
  if (orderId) {
    localStorage.setItem('orderId', orderId)
  }

  const stripe = useStripe()
  const elements = useElements()

  const [message, setMessage] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const paymentElementOptions = {
    layout: 'tabs'
  }

  const submit = async e => {
    e.preventDefault()

    if (!stripe || !elements) return

    setIsLoading(true)
    setMessage(null)

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${app_url}/order/confirm`
      }
    })

    if (error) {
      if (error.type === 'card_error' || error.type === 'validation_error') {
        setMessage(error.message)
      } else {
        setMessage('An unexpected error occurred. Please try again.')
      }
    }

    setIsLoading(false)
  }

  return (
    <form
      onSubmit={submit}
      id="payment-form"
      className="bg-white rounded-[32px] border border-slate-100 shadow-[0_25px_80px_rgba(15,23,42,0.08)] p-7 sm:p-5"
    >
      <div className="mb-6">
        <div className="w-12 h-12 rounded-2xl bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center text-2xl mb-4">
          <FiLock />
        </div>

        <h2 className="text-2xl font-black text-[#111827]">
          Secure Payment
        </h2>

        <p className="text-slate-500 mt-2">
          Complete your order safely using Stripe checkout.
        </p>
      </div>

      <div className="space-y-5">
        <LinkAuthenticationElement id="link-authentication-element" />

        <div className="p-4 rounded-2xl border border-slate-100 bg-[#F8FAFC]">
          <PaymentElement
            id="payment-element"
            options={paymentElementOptions}
          />
        </div>
      </div>

      <button
        disabled={isLoading || !stripe || !elements}
        id="submit"
        className="mt-7 w-full h-[54px] rounded-2xl bg-[#111827] text-white font-black hover:bg-[#FF6B35] disabled:opacity-60 disabled:cursor-not-allowed transition"
      >
        {isLoading ? 'Processing payment...' : 'Pay now'}
      </button>

      {message && (
        <div className="mt-4 rounded-2xl bg-red-50 border border-red-100 text-red-600 p-4 text-sm font-medium">
          {message}
        </div>
      )}

      <p className="text-xs text-slate-400 text-center mt-5">
        Your payment information is encrypted and processed securely.
      </p>
    </form>
  )
}

export default CheckoutForm