import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import FadeLoader from 'react-spinners/FadeLoader'
import axios from 'axios'
import { loadStripe } from '@stripe/stripe-js'
import errorImg from '../assets/error.png'
import successImg from '../assets/success.png'
import { stripe_sky, api_url } from '../utils/config'
import { useTranslation } from 'react-i18next'

const stripePromise = loadStripe(stripe_sky)

const ConfirmOrder = () => {
  const { t } = useTranslation()

  const [loader, setLoader] = useState(true)
  const [stripe, setStripe] = useState(null)
  const [message, setMessage] = useState(null)

  useEffect(() => {
    stripePromise.then(setStripe)
  }, [])

  useEffect(() => {
    if (!stripe) return

    const clientSecret = new URLSearchParams(window.location.search).get(
      'payment_intent_client_secret'
    )

    if (!clientSecret) {
      setMessage('failed')
      setLoader(false)
      return
    }

    stripe.retrievePaymentIntent(clientSecret).then(({ paymentIntent }) => {
      if (!paymentIntent) {
        setMessage('failed')
        setLoader(false)
        return
      }

      if (paymentIntent.status === 'succeeded') {
        setMessage('succeeded')
      } else if (paymentIntent.status === 'processing') {
        setMessage('processing')
        setLoader(false)
      } else {
        setMessage('failed')
        setLoader(false)
      }
    })
  }, [stripe])

  useEffect(() => {
    const updatePayment = async () => {
      const orderId = localStorage.getItem('orderId')

      if (!orderId) {
        setMessage('failed')
        setLoader(false)
        return
      }

      try {
        await axios.get(`${api_url}/api/order/confirm/${orderId}`)
        localStorage.removeItem('orderId')
        setMessage('succeeded')
      } catch (err) {
        console.log(err?.response?.data || err.message)
        setMessage('failed')
      } finally {
        setLoader(false)
      }
    }

    if (message === 'succeeded') {
      updatePayment()
    }
  }, [message])

  return (
    <div className='w-screen min-h-screen bg-[#F7F8FA] flex justify-center items-center px-5'>
      <div className='bg-white rounded-[36px] border border-slate-100 shadow-[0_30px_90px_rgba(15,23,42,0.10)] p-10 max-w-[520px] w-full text-center'>
        {loader ? (
          <div className='flex flex-col items-center gap-6'>
            <FadeLoader color='#FF6B35' />
            <div>
              <h2 className='text-3xl font-black text-[#111827]'>
                Confirming your payment
              </h2>
              <p className='text-slate-500 mt-2'>
                Please wait while we verify your order.
              </p>
            </div>
          </div>
        ) : message === 'succeeded' ? (
          <>
            <img src={successImg} alt='success' className='w-[120px] mx-auto' />

            <h2 className='text-3xl font-black text-[#111827] mt-6'>
              Payment Successful
            </h2>

            <p className='text-slate-500 mt-2'>
              Your order has been confirmed successfully.
            </p>

            <Link
              className='inline-flex mt-7 px-8 py-4 rounded-full bg-[#111827] text-white font-black hover:bg-[#FF6B35] transition'
              to='/dashboard/my-orders'
            >
              {t('Back to Dashboard')}
            </Link>
          </>
        ) : (
          <>
            <img src={errorImg} alt='error' className='w-[120px] mx-auto' />

            <h2 className='text-3xl font-black text-[#111827] mt-6'>
              Payment {message === 'processing' ? 'Processing' : 'Failed'}
            </h2>

            <p className='text-slate-500 mt-2'>
              {message === 'processing'
                ? 'Your payment is still processing. Please check your orders later.'
                : 'Something went wrong with your payment.'}
            </p>

            <Link
              className='inline-flex mt-7 px-8 py-4 rounded-full bg-[#FF6B35] text-white font-black hover:bg-[#111827] transition'
              to='/dashboard/my-orders'
            >
              {t('Back to Dashboard')}
            </Link>
          </>
        )}
      </div>
    </div>
  )
}

export default ConfirmOrder