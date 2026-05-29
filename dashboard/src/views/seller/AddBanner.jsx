import React, { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FaCloudUploadAlt } from 'react-icons/fa'
import { FiImage, FiArrowLeft, FiRefreshCw } from 'react-icons/fi'
import { overrideStyle } from '../../utils/utils'
import { PropagateLoader } from 'react-spinners'
import {
  add_banner,
  messageClear,
  get_banner,
  update_banner
} from '../../store/Reducers/bannerReducer'
import { useSelector, useDispatch } from 'react-redux'
import toast from 'react-hot-toast'

const AddBanner = () => {
  const dispatch = useDispatch()
  const { productId } = useParams()

  const [imageShow, setImageShow] = useState('')
  const [image, setImage] = useState('')

  const { loader, successMessage, errorMessage, banner } = useSelector(
    state => state.banner
  )

  const imageHandle = e => {
    const files = e.target.files

    if (files.length > 0) {
      setImage(files[0])
      setImageShow(URL.createObjectURL(files[0]))
    }
  }

  const add = e => {
    e.preventDefault()

    const formData = new FormData()
    formData.append('productId', productId)
    formData.append('image', image)

    dispatch(add_banner(formData))
  }

  const update = e => {
    e.preventDefault()

    const formData = new FormData()
    formData.append('image', image)

    dispatch(update_banner({ info: formData, bannerId: banner._id }))
  }

  useEffect(() => {
    if (errorMessage) {
      toast.error(errorMessage)
      dispatch(messageClear())
    }

    if (successMessage) {
      toast.success(successMessage)
      dispatch(messageClear())
      setImageShow('')
      setImage('')
    }
  }, [successMessage, errorMessage, dispatch])

  useEffect(() => {
    dispatch(get_banner(productId))
  }, [productId, dispatch])

  return (
    <div className='px-3 md:px-7 py-6'>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className='mb-7 flex flex-col md:flex-row md:items-center md:justify-between gap-4 animate-[fadeUp_.5s_ease-out_both]'>
        <div>
          <div className='inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-4 py-2 text-xs font-black text-[#2563EB] mb-3'>
            <FiImage />
            Product Marketing
          </div>

          <h1 className='text-3xl md:text-4xl font-black tracking-tight text-[#101828]'>
            {banner ? 'Update Product Banner' : 'Add Product Banner'}
          </h1>

          <p className='mt-2 text-sm md:text-base font-semibold text-[#667085]'>
            Upload a high-quality banner to highlight this product in the store.
          </p>
        </div>

        <Link
          className='inline-flex h-12 items-center justify-center gap-2 rounded-[20px] bg-[#101828] px-6 text-sm font-black text-white shadow-xl shadow-slate-900/15 transition-all hover:-translate-y-1 hover:bg-[#2563EB]'
          to='/seller/dashboard/banners'
        >
          <FiArrowLeft />
          Banners
        </Link>
      </div>

      <div className='rounded-[36px] border border-white bg-white/90 p-5 md:p-6 shadow-[0_24px_75px_rgba(15,23,42,0.08)] animate-[fadeUp_.6s_ease-out_both]'>
        {banner && (
          <div className='mb-6'>
            <h2 className='mb-3 text-xl font-black text-[#101828]'>
              Current Banner
            </h2>

            <div className='overflow-hidden rounded-[30px] border border-[#E6EAF2] bg-[#F8FAFC] shadow-sm'>
              <img
                className='h-auto w-full object-cover'
                src={banner.banner}
                alt='Current Banner'
              />
            </div>
          </div>
        )}

        <form onSubmit={banner ? update : add}>
          <div className='mb-6'>
            <label
              className='group relative flex min-h-[260px] w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[32px] border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] transition-all duration-300 hover:border-[#2563EB] hover:bg-[#EFF6FF]'
              htmlFor='image'
            >
              {imageShow ? (
                <>
                  <img
                    className='absolute inset-0 h-full w-full object-cover'
                    src={imageShow}
                    alt='Preview'
                  />
                  <div className='absolute inset-0 bg-[#101828]/45' />
                  <div className='relative flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-black text-[#101828] shadow-xl'>
                    <FiRefreshCw />
                    Change Selected Banner
                  </div>
                </>
              ) : (
                <>
                  <div className='mb-4 flex h-20 w-20 items-center justify-center rounded-[28px] bg-white text-4xl text-[#2563EB] shadow-sm transition-all group-hover:scale-110'>
                    <FaCloudUploadAlt />
                  </div>

                  <span className='text-lg font-black text-[#101828]'>
                    Select banner image
                  </span>

                  <span className='mt-2 text-sm font-bold text-[#98A2B3]'>
                    Recommended: wide image, JPG / PNG / WEBP
                  </span>
                </>
              )}
            </label>

            <input
              required
              onChange={imageHandle}
              className='hidden'
              type='file'
              id='image'
              accept='image/*'
            />
          </div>

          <button
            disabled={loader}
            className='inline-flex h-12 min-w-[190px] items-center justify-center rounded-[20px] bg-gradient-to-r from-[#2563EB] to-[#14B8A6] px-7 text-sm font-black text-white shadow-[0_18px_45px_rgba(37,99,235,0.28)] transition-all hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-70'
          >
            {loader ? (
              <PropagateLoader color='#fff' cssOverride={overrideStyle} />
            ) : banner ? (
              'Update Banner'
            ) : (
              'Add Banner'
            )}
          </button>
        </form>
      </div>
    </div>
  )
}

export default AddBanner