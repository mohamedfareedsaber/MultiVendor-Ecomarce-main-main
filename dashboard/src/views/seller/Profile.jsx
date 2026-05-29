import React, { useEffect, useState } from 'react'
import { BsImages } from 'react-icons/bs'
import { FaEdit } from 'react-icons/fa'
import { PropagateLoader, FadeLoader } from 'react-spinners'
import toast from 'react-hot-toast'
import { useSelector, useDispatch } from 'react-redux'
import {
  FiUser,
  FiMapPin,
  FiLock,
  FiCreditCard,
  FiCheckCircle
} from 'react-icons/fi'
import { overrideStyle } from '../../utils/utils'
import {
  profile_image_upload,
  messageClear,
  profile_info_add
} from '../../store/Reducers/authReducer'

const InfoRow = ({ label, value }) => (
  <div className='flex items-center justify-between gap-4 rounded-[18px] border border-[#E6EAF2] bg-white px-4 py-3'>
    <span className='text-sm font-black text-[#667085]'>{label}</span>
    <span className='text-right text-sm font-black text-[#101828]'>
      {value || 'N/A'}
    </span>
  </div>
)

const Profile = () => {
  const [state, setState] = useState({
    division: '',
    district: '',
    shopName: '',
    sub_district: ''
  })

  const dispatch = useDispatch()

  const { userInfo, loader, successMessage, errorMessage } = useSelector(
    state => state.auth
  )

  const add_image = e => {
    if (e.target.files.length > 0) {
      const formData = new FormData()
      formData.append('image', e.target.files[0])
      dispatch(profile_image_upload(formData))
    }
  }

  useEffect(() => {
    if (successMessage) {
      toast.success(successMessage)
      dispatch(messageClear())
    }

    if (errorMessage) {
      toast.error(errorMessage)
      dispatch(messageClear())
    }
  }, [successMessage, errorMessage, dispatch])

  const add = e => {
    e.preventDefault()
    dispatch(profile_info_add(state))
  }

  const inputHandle = e => {
    setState({
      ...state,
      [e.target.name]: e.target.value
    })
  }

  const hasShopInfo =
    userInfo?.shopInfo &&
    Object.keys(userInfo.shopInfo).length > 0 &&
    userInfo.shopInfo.shopName

  return (
    <div className='px-3 md:px-7 py-6'>
      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <div className='mb-7 animate-[fadeUp_.5s_ease-out_both]'>
        <div className='inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-4 py-2 text-xs font-black text-[#2563EB] mb-3'>
          <FiUser />
          Seller Profile
        </div>

        <h1 className='text-3xl md:text-4xl font-black tracking-tight text-[#101828]'>
          Account Settings
        </h1>

        <p className='mt-2 text-sm md:text-base font-semibold text-[#667085]'>
          Manage your seller profile, shop information and balance status.
        </p>
      </div>

      <div className='grid grid-cols-1 gap-6 xl:grid-cols-[55%_45%]'>
        <div className='rounded-[36px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)] animate-[fadeUp_.6s_ease-out_both]'>
          <div className='flex flex-col items-center gap-6 lg:flex-row lg:items-start'>
            <div className='flex justify-center'>
              {userInfo?.image ? (
                <label
                  htmlFor='img'
                  className='group relative h-[240px] w-[240px] cursor-pointer overflow-hidden rounded-[32px] border-[6px] border-white shadow-[0_20px_60px_rgba(15,23,42,0.15)]'
                >
                  <img
                    className='h-full w-full object-cover transition-all duration-300 group-hover:scale-105'
                    src={userInfo.image}
                    alt='Profile'
                  />

                  <div className='absolute inset-0 flex items-center justify-center bg-[#101828]/45 opacity-0 transition-all group-hover:opacity-100'>
                    <span className='rounded-[18px] bg-white px-4 py-2 text-sm font-black text-[#101828]'>
                      Change Image
                    </span>
                  </div>

                  {loader && (
                    <div className='absolute inset-0 z-20 flex items-center justify-center bg-white/70'>
                      <FadeLoader color='#2563EB' />
                    </div>
                  )}
                </label>
              ) : (
                <label
                  className='relative flex h-[240px] w-[240px] cursor-pointer flex-col items-center justify-center rounded-[32px] border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] text-[#667085] transition-all hover:border-[#2563EB] hover:bg-[#EFF6FF]'
                  htmlFor='img'
                >
                  <BsImages size={36} />
                  <span className='mt-3 text-sm font-black'>Select Image</span>

                  {loader && (
                    <div className='absolute inset-0 z-20 flex items-center justify-center bg-white/70'>
                      <FadeLoader color='#2563EB' />
                    </div>
                  )}
                </label>
              )}

              <input onChange={add_image} type='file' className='hidden' id='img' />
            </div>

            <div className='w-full flex-1'>
              <div className='mb-5 flex items-center justify-between'>
                <div>
                  <h2 className='text-2xl font-black text-[#101828]'>
                    Personal Information
                  </h2>

                  <p className='mt-1 text-sm font-semibold text-[#667085]'>
                    Your main seller account details.
                  </p>
                </div>

                <span className='flex h-10 w-10 cursor-pointer items-center justify-center rounded-[16px] bg-[#FFF7ED] text-[#F97316] border border-[#FED7AA]'>
                  <FaEdit />
                </span>
              </div>

              <div className='space-y-3 rounded-[28px] border border-[#E6EAF2] bg-[#F8FAFC] p-4'>
                <InfoRow label='Name' value={userInfo?.name} />
                <InfoRow label='Email' value={userInfo?.email} />
                <InfoRow label='Role' value={userInfo?.role} />
                <InfoRow label='Status' value={userInfo?.status} />

                <div className='flex flex-col gap-3 rounded-[18px] border border-[#E6EAF2] bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between'>
                  <span className='text-sm font-black text-[#667085]'>
                    Balance Account
                  </span>

                  {userInfo?.payment === 'active' ? (
                    <span className='inline-flex items-center gap-2 rounded-full border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-2 text-xs font-black text-[#039855]'>
                      <FiCheckCircle />
                      Active
                    </span>
                  ) : (
                    <span className='inline-flex items-center gap-2 rounded-full border border-[#FED7AA] bg-[#FFF7ED] px-4 py-2 text-xs font-black text-[#F97316]'>
                      <FiCreditCard />
                      Waiting Admin Approval
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className='mt-6'>
            {!hasShopInfo ? (
              <form
                onSubmit={add}
                className='rounded-[32px] border border-[#E6EAF2] bg-[#F8FAFC] p-5'
              >
                <div className='mb-5 flex items-center gap-3'>
                  <div className='flex h-12 w-12 items-center justify-center rounded-[20px] bg-[#EFF6FF] text-[#2563EB]'>
                    <FiMapPin />
                  </div>

                  <div>
                    <h2 className='text-xl font-black text-[#101828]'>
                      Add Shop Information
                    </h2>

                    <p className='text-sm font-semibold text-[#667085]'>
                      Complete your store profile.
                    </p>
                  </div>
                </div>

                <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
                  <div>
                    <label
                      htmlFor='Shop'
                      className='mb-2 block text-sm font-black text-[#101828]'
                    >
                      Shop Name
                    </label>

                    <input
                      value={state.shopName}
                      onChange={inputHandle}
                      className='h-12 w-full rounded-[18px] border border-[#E6EAF2] bg-white px-4 text-sm font-semibold text-[#101828] outline-none transition-all focus:border-[#2563EB]'
                      type='text'
                      placeholder='Shop name'
                      name='shopName'
                      id='Shop'
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor='div'
                      className='mb-2 block text-sm font-black text-[#101828]'
                    >
                      Division
                    </label>

                    <input
                      value={state.division}
                      required
                      onChange={inputHandle}
                      className='h-12 w-full rounded-[18px] border border-[#E6EAF2] bg-white px-4 text-sm font-semibold text-[#101828] outline-none transition-all focus:border-[#2563EB]'
                      type='text'
                      placeholder='Division'
                      name='division'
                      id='div'
                    />
                  </div>

                  <div>
                    <label
                      htmlFor='district'
                      className='mb-2 block text-sm font-black text-[#101828]'
                    >
                      District
                    </label>

                    <input
                      value={state.district}
                      required
                      onChange={inputHandle}
                      className='h-12 w-full rounded-[18px] border border-[#E6EAF2] bg-white px-4 text-sm font-semibold text-[#101828] outline-none transition-all focus:border-[#2563EB]'
                      type='text'
                      placeholder='District'
                      name='district'
                      id='district'
                    />
                  </div>

                  <div>
                    <label
                      htmlFor='sub'
                      className='mb-2 block text-sm font-black text-[#101828]'
                    >
                      Sub District
                    </label>

                    <input
                      required
                      value={state.sub_district}
                      onChange={inputHandle}
                      className='h-12 w-full rounded-[18px] border border-[#E6EAF2] bg-white px-4 text-sm font-semibold text-[#101828] outline-none transition-all focus:border-[#2563EB]'
                      type='text'
                      placeholder='Sub district'
                      name='sub_district'
                      id='sub'
                    />
                  </div>
                </div>

                <button
                  disabled={loader}
                  className='mt-5 inline-flex h-12 min-w-[170px] items-center justify-center rounded-[18px] bg-gradient-to-r from-[#2563EB] to-[#14B8A6] px-7 text-sm font-black text-white shadow-[0_18px_45px_rgba(37,99,235,0.25)] transition-all hover:-translate-y-1 disabled:opacity-60'
                >
                  {loader ? (
                    <PropagateLoader color='#fff' cssOverride={overrideStyle} />
                  ) : (
                    'Update Info'
                  )}
                </button>
              </form>
            ) : (
              <div className='rounded-[32px] border border-[#E6EAF2] bg-[#F8FAFC] p-5'>
                <div className='mb-5 flex items-center justify-between'>
                  <div className='flex items-center gap-3'>
                    <div className='flex h-12 w-12 items-center justify-center rounded-[20px] bg-[#ECFDF3] text-[#039855]'>
                      <FiMapPin />
                    </div>

                    <div>
                      <h2 className='text-xl font-black text-[#101828]'>
                        Shop Information
                      </h2>

                      <p className='text-sm font-semibold text-[#667085]'>
                        Your current store details.
                      </p>
                    </div>
                  </div>

                  <span className='flex h-10 w-10 cursor-pointer items-center justify-center rounded-[16px] bg-[#FFF7ED] text-[#F97316] border border-[#FED7AA]'>
                    <FaEdit />
                  </span>
                </div>

                <div className='grid grid-cols-1 gap-3 md:grid-cols-2'>
                  <InfoRow label='Shop Name' value={userInfo.shopInfo?.shopName} />
                  <InfoRow label='Division' value={userInfo.shopInfo?.division} />
                  <InfoRow label='District' value={userInfo.shopInfo?.district} />
                  <InfoRow
                    label='Sub District'
                    value={userInfo.shopInfo?.sub_district}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className='rounded-[36px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)] animate-[fadeUp_.7s_ease-out_both]'>
          <div className='mb-6 flex items-center gap-3'>
            <div className='flex h-12 w-12 items-center justify-center rounded-[20px] bg-[#FFF7ED] text-[#F97316]'>
              <FiLock />
            </div>

            <div>
              <h2 className='text-2xl font-black text-[#101828]'>
                Change Password
              </h2>

              <p className='text-sm font-semibold text-[#667085]'>
                Update your account security credentials.
              </p>
            </div>
          </div>

          <form className='space-y-4'>
            <div>
              <label
                htmlFor='email'
                className='mb-2 block text-sm font-black text-[#101828]'
              >
                Email
              </label>

              <input
                className='h-12 w-full rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#101828] outline-none transition-all focus:border-[#2563EB] focus:bg-white'
                type='email'
                placeholder='Email'
                name='email'
                id='email'
              />
            </div>

            <div>
              <label
                htmlFor='o_password'
                className='mb-2 block text-sm font-black text-[#101828]'
              >
                Old Password
              </label>

              <input
                className='h-12 w-full rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#101828] outline-none transition-all focus:border-[#2563EB] focus:bg-white'
                type='password'
                placeholder='Old password'
                name='old_password'
                id='o_password'
              />
            </div>

            <div>
              <label
                htmlFor='n_password'
                className='mb-2 block text-sm font-black text-[#101828]'
              >
                New Password
              </label>

              <input
                className='h-12 w-full rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#101828] outline-none transition-all focus:border-[#2563EB] focus:bg-white'
                type='password'
                placeholder='New password'
                name='new_password'
                id='n_password'
              />
            </div>

            <button
              type='button'
              className='inline-flex h-12 items-center justify-center rounded-[18px] bg-[#101828] px-7 text-sm font-black text-white shadow-[0_18px_45px_rgba(16,24,40,0.20)] transition-all hover:-translate-y-1 hover:bg-[#2563EB]'
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Profile