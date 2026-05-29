import React, { useState, useEffect } from 'react'
import Headers from '../components/Headers'
import Footer from '../components/Footer'
import Stripe from '../components/Stripe'
import { useLocation, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { FiCreditCard, FiDollarSign, FiShield, FiArrowRight } from 'react-icons/fi'
import { api_url } from '../utils/config'

const Payment = () => {
  const { state: { price = 0, items = 0, orderId } = {} } = useLocation()
  const { userInfo } = useSelector(state => state.auth)

  const [paymentMethod, setPaymentMethod] = useState('stripe')
  const [cashProcessing, setCashProcessing] = useState(false)
  const [cashError, setCashError] = useState(null)
  const [cashFee] = useState(2.00)

  const navigate = useNavigate()

  const basePrice = Number(price || 0)
  const totalAmount = paymentMethod === 'cash'
    ? basePrice + cashFee
    : basePrice

  useEffect(() => {
    if (paymentMethod !== 'cash') {
      setCashProcessing(false)
      setCashError(null)
    }
  }, [paymentMethod])

  const handleCashPayment = async () => {
    if (!orderId || !userInfo?.id) {
      setCashError('Missing orderId or user information.')
      return
    }

    setCashProcessing(true)
    setCashError(null)

    const token = localStorage.getItem('customerToken')

    try {
      const response = await fetch(`${api_url}/api/customer/cash-payment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          orderId,
          userId: userInfo.id
        })
      })

      const contentType = response.headers.get('content-type') || ''

      if (contentType.includes('application/json')) {
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Failed to process cash payment')
        }

        navigate('/dashboard/my-orders')
      } else {
        const text = await response.text()
        throw new Error(`Unexpected response: ${text.substring(0, 200)}`)
      }
    } catch (error) {
      setCashError(error.message)
    } finally {
      setCashProcessing(false)
    }
  }

  const methods = [
    {
      id: 'stripe',
      name: 'Stripe',
      image: '/images/payment/stripe.png'
    },
    {
      id: 'bkash',
      name: 'Bkash',
      image: '/images/payment/bkash.png'
    },
    {
      id: 'nogot',
      name: 'Nogot',
      image: '/images/payment/nogot.png'
    },
    {
      id: 'roket',
      name: 'Roket',
      image: '/images/payment/roket.png'
    },
    {
      id: 'cash',
      name: 'Cash',
      image: '/images/payment/cash.png'
    }
  ]

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Headers />

      <main className="max-w-[1500px] mx-auto px-16 md-lg:px-10 sm:px-5 py-12">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[4px] font-black text-[#FF6B35]">
            Checkout
          </p>
          <h1 className="text-5xl md:text-4xl sm:text-3xl font-black text-[#111827] mt-3">
            Payment Method
          </h1>
        </div>

        <div className="grid grid-cols-12 gap-8">
          <section className="col-span-8 md:col-span-12">
            <div className="bg-white rounded-[34px] border border-slate-100 shadow-sm p-7">
              <div className="grid grid-cols-5 md:grid-cols-3 sm:grid-cols-2 gap-4 mb-8">
                {methods.map(method => (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`rounded-[24px] p-5 border transition ${
                      paymentMethod === method.id
                        ? 'border-[#FF6B35] bg-[#FFF0EA] shadow-[0_15px_40px_rgba(255,107,53,0.12)]'
                        : 'border-slate-100 bg-[#F8FAFC] hover:bg-white'
                    }`}
                  >
                    <img
                      src={method.image}
                      alt={method.name}
                      className="w-12 h-12 object-contain mx-auto"
                    />
                    <span className="block mt-3 font-black text-[#111827] text-sm">
                      {method.name}
                    </span>
                  </button>
                ))}
              </div>

              {paymentMethod === 'stripe' && (
                <div className="rounded-[28px] bg-[#F8FAFC] border border-slate-100 p-5">
                  <Stripe orderId={orderId} price={basePrice} />
                </div>
              )}

              {['bkash', 'nogot', 'roket'].includes(paymentMethod) && (
                <div className="rounded-[28px] bg-[#F8FAFC] border border-slate-100 p-8">
                  <div className="w-16 h-16 rounded-3xl bg-[#FFF0EA] text-[#FF6B35] flex items-center justify-center text-3xl mb-5">
                    <FiCreditCard />
                  </div>

                  <h2 className="text-3xl font-black text-[#111827]">
                    {paymentMethod.toUpperCase()} payment
                  </h2>

                  <p className="text-slate-500 mt-2">
                    This payment method is not connected yet.
                  </p>

                  <button className="mt-6 px-8 py-4 rounded-full bg-[#111827] text-white font-black opacity-60 cursor-not-allowed">
                    Pay Now
                  </button>
                </div>
              )}

              {paymentMethod === 'cash' && (
                <div className="rounded-[28px] bg-[#F8FAFC] border border-slate-100 p-8">
                  <div className="w-16 h-16 rounded-3xl bg-[#FFF0EA] text-[#FF6B35] flex items-center justify-center text-3xl mb-5">
                    <FiDollarSign />
                  </div>

                  <h2 className="text-3xl font-black text-[#111827]">
                    Cash on Delivery
                  </h2>

                  <p className="text-slate-500 mt-2 leading-7">
                    Pay with cash when your order is delivered. An additional ${cashFee.toFixed(2)} processing fee applies.
                  </p>

                  {cashError && (
                    <div className="mt-5 p-4 rounded-2xl bg-red-50 text-red-600 border border-red-100 font-medium">
                      {cashError}
                    </div>
                  )}

                  <button
                    onClick={handleCashPayment}
                    disabled={cashProcessing}
                    className="mt-6 px-8 py-4 rounded-full bg-[#FF6B35] text-white font-black hover:bg-[#111827] disabled:opacity-60 disabled:cursor-not-allowed transition"
                  >
                    {cashProcessing ? 'Processing...' : 'Confirm Order'}
                  </button>
                </div>
              )}
            </div>
          </section>

          <aside className="col-span-4 md:col-span-12">
            <div className="bg-white rounded-[34px] border border-slate-100 shadow-sm p-7 sticky top-32">
              <div className="w-14 h-14 rounded-2xl bg-[#FFF0EA] text-[#FF6B35] flex items-center justify-center text-2xl mb-5">
                <FiShield />
              </div>

              <h2 className="text-3xl font-black text-[#111827]">
                Order Summary
              </h2>

              <div className="mt-6 flex flex-col gap-4">
                <div className="flex justify-between text-slate-600">
                  <span>{items} items</span>
                  <span className="font-black text-[#111827]">
                    ${basePrice.toFixed(2)}
                  </span>
                </div>

                {paymentMethod === 'cash' && (
                  <div className="flex justify-between text-slate-600">
                    <span>Cash Processing Fee</span>
                    <span className="font-black text-[#111827]">
                      ${cashFee.toFixed(2)}
                    </span>
                  </div>
                )}

                <div className="flex justify-between pt-5 border-t border-slate-100 text-xl">
                  <span className="font-black text-[#111827]">Total</span>
                  <span className="font-black text-[#FF6B35]">
                    ${totalAmount.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="mt-7 rounded-[24px] bg-[#F8FAFC] p-5">
                <p className="font-black text-[#111827]">
                  Secure checkout
                </p>
                <p className="text-slate-500 text-sm mt-1">
                  Your payment information is protected.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Payment