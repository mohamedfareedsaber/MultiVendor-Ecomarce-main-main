import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PropagateLoader } from 'react-spinners'
import { useDispatch, useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import { FiLock, FiMail, FiShield } from 'react-icons/fi'
import { admin_login, messageClear } from '../../store/Reducers/authReducer'
import logo from '../../assets/FBB.jpeg'

const AdminLogin = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { loader, errorMessage, successMessage } = useSelector(state => state.auth)

  const [state, setState] = useState({
    email: 'mohamed@mohamed',
    password: '12345678'
  })

  const inputHandle = e => {
    setState({
      ...state,
      [e.target.name]: e.target.value
    })
  }

  const submit = e => {
    e.preventDefault()
    dispatch(admin_login(state))
  }

  const overrideStyle = {
    display: 'flex',
    margin: '0 auto',
    height: '24px',
    justifyContent: 'center',
    alignItems: 'center'
  }

  useEffect(() => {
    if (errorMessage) {
      toast.error(errorMessage)
      dispatch(messageClear())
    }

    if (successMessage) {
      toast.success(successMessage)
      dispatch(messageClear())
      navigate('/')
    }
  }, [errorMessage, successMessage, dispatch, navigate])

  return (
    <div className='relative min-h-screen w-full overflow-hidden bg-[#F4F7FB] flex items-center justify-center p-4'>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className='absolute -top-40 left-20 h-[520px] w-[520px] rounded-full bg-[#2563EB]/12 blur-[140px]' />
      <div className='absolute -bottom-40 right-20 h-[520px] w-[520px] rounded-full bg-[#14B8A6]/12 blur-[140px]' />
      <div className='absolute top-[35%] right-[15%] h-[380px] w-[380px] rounded-full bg-[#F97316]/10 blur-[130px]' />

      <div className='relative grid w-full max-w-[980px] overflow-hidden rounded-[38px] border border-white bg-white/85 shadow-[0_35px_100px_rgba(15,23,42,0.16)] backdrop-blur-2xl md:grid-cols-[1fr_430px] animate-[fadeUp_.6s_ease-out_both]'>
        <div className='hidden md:flex relative min-h-[560px] flex-col justify-between overflow-hidden bg-[#101828] p-10 text-white'>
          <div className='absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#2563EB]/40 blur-[80px]' />
          <div className='absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-[#14B8A6]/40 blur-[80px]' />

          <div className='relative'>
            <div className='mb-8 flex h-16 w-16 items-center justify-center rounded-[24px] bg-white text-[#101828] shadow-xl'>
              <FiShield size={28} />
            </div>

            <h1 className='text-5xl font-black leading-tight tracking-tight'>
              Admin Control Center
            </h1>

            <p className='mt-5 max-w-sm text-sm font-semibold leading-7 text-white/65'>
              Manage sellers, orders, categories, payments and store operations with a premium ecommerce dashboard.
            </p>
          </div>

          <div className='relative rounded-[28px] border border-white/10 bg-white/10 p-5 backdrop-blur-xl'>
            <p className='text-xs font-black uppercase tracking-[0.25em] text-white/45'>
              Secure Access
            </p>

            <p className='mt-2 text-sm font-semibold text-white/75'>
              Only authorized administrators can access this area.
            </p>
          </div>
        </div>

        <div className='p-6 sm:p-9'>
          <div className='mb-8 flex justify-center'>
            <div className='h-[64px] w-[190px] overflow-hidden rounded-[20px] border border-[#E6EAF2] bg-white p-2 shadow-sm'>
              <img className='h-full w-full object-contain' src={logo} alt='Logo' />
            </div>
          </div>

          <div className='mb-7 text-center'>
            <h2 className='text-3xl font-black tracking-tight text-[#101828]'>
              Admin Login
            </h2>

            <p className='mt-2 text-sm font-semibold text-[#667085]'>
              Sign in to manage your ecommerce platform.
            </p>
          </div>

          <form onSubmit={submit} className='space-y-4'>
            <div>
              <label htmlFor='email' className='mb-2 block text-sm font-black text-[#101828]'>
                Email
              </label>

              <div className='flex h-13 items-center gap-3 rounded-[20px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 transition-all focus-within:border-[#2563EB] focus-within:bg-white focus-within:shadow-[0_12px_30px_rgba(37,99,235,0.10)]'>
                <FiMail className='text-[#98A2B3]' />

<input
  onChange={inputHandle} // أضفنا دالة التغيير
  value={state.email}
  className='h-12 w-full bg-transparent text-sm font-semibold text-[#101828] outline-none'
  type='email'
  name='email'
  id='email'
  required
/>
              </div>
            </div>

            <div>
              <label htmlFor='password' className='mb-2 block text-sm font-black text-[#101828]'>
                Password
              </label>

              <div className='flex h-13 items-center gap-3 rounded-[20px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 transition-all focus-within:border-[#2563EB] focus-within:bg-white focus-within:shadow-[0_12px_30px_rgba(37,99,235,0.10)]'>
                <FiLock className='text-[#98A2B3]' />

               
<input
  onChange={inputHandle} // أضفنا دالة التغيير
  value={state.password}
  className='h-12 w-full bg-transparent text-sm font-semibold text-[#101828] outline-none'
  type='password'
  name='password'
  id='password'
  required
/>
              </div>
            </div>
          
            <button
              disabled={loader}
              className='mt-3 flex h-12 w-full items-center justify-center rounded-[20px] bg-gradient-to-r from-[#2563EB] to-[#14B8A6] text-sm font-black text-white shadow-[0_18px_45px_rgba(37,99,235,0.28)] transition-all hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-70'
            >
              {loader ? <PropagateLoader color='#fff' cssOverride={overrideStyle} /> : 'Login'}
            </button>
                 <p className='pt-2 text-center text-sm font-semibold text-[#667085]'>
                          Are you admin?{' '}
                          <Link
                            to='/login'
                            className='font-black text-[#2563EB] hover:text-[#1D4ED8]'
                          >
                            Login as Saller
                          </Link>
                        </p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AdminLogin