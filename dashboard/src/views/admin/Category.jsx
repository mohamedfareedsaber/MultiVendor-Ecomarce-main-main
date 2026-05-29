import React, { useEffect, useState } from 'react'
import { FaEdit, FaTrash } from 'react-icons/fa'
import { PropagateLoader } from 'react-spinners'
import { overrideStyle } from '../../utils/utils'
import { GrClose } from 'react-icons/gr'
import { Link } from 'react-router-dom'
import Pagination from '../Pagination'
import { BsImage } from 'react-icons/bs'
import { FiPlus, FiUploadCloud, FiGrid } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { useSelector, useDispatch } from 'react-redux'
import Search from '../components/Search'
import {
  categoryAdd,
  messageClear,
  get_category
} from '../../store/Reducers/categoryReducer'

const Category = () => {
  const dispatch = useDispatch()

  const { loader, successMessage, errorMessage, categories } = useSelector(
    state => state.category
  )

  const [currentPage, setCurrentPage] = useState(1)
  const [searchValue, setSearchValue] = useState('')
  const [parPage, setParPage] = useState(5)
  const [show, setShow] = useState(false)
  const [imageShow, setImage] = useState('')

  const [state, setState] = useState({
    name: '',
    image: ''
  })

  const imageHandle = e => {
    const files = e.target.files

    if (files.length > 0) {
      setImage(URL.createObjectURL(files[0]))
      setState({
        ...state,
        image: files[0]
      })
    }
  }

  const add_category = e => {
    e.preventDefault()
    dispatch(categoryAdd(state))
  }

  useEffect(() => {
    if (errorMessage) {
      toast.error(errorMessage)
      dispatch(messageClear())
    }

    if (successMessage) {
      toast.success(successMessage)
      dispatch(messageClear())
      setState({
        name: '',
        image: ''
      })
      setImage('')
    }
  }, [successMessage, errorMessage, dispatch])

  useEffect(() => {
    dispatch(
      get_category({
        parPage: parseInt(parPage),
        page: parseInt(currentPage),
        searchValue
      })
    )
  }, [searchValue, currentPage, parPage, dispatch])

  return (
    <div className='px-3 md:px-7 py-6'>
      <style>
        {`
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
        `}
      </style>

      <div className='mb-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 animate-[fadeUp_.5s_ease-out_both]'>
        <div>
          <div className='inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-4 py-2 text-xs font-black text-[#2563EB] mb-3'>
            <FiGrid />
            Product Categories
          </div>

          <h1 className='text-3xl md:text-4xl font-black tracking-tight text-[#101828]'>
            Category Management
          </h1>

          <p className='mt-2 text-sm md:text-base font-semibold text-[#667085]'>
            Create, organize and manage ecommerce product categories.
          </p>
        </div>

        <button
          onClick={() => setShow(true)}
          className='lg:hidden inline-flex items-center justify-center gap-2 rounded-[20px] bg-[#101828] px-5 py-3 text-sm font-black text-white shadow-xl shadow-slate-900/20 active:scale-95 transition-all'
        >
          <FiPlus />
          Add Category
        </button>
      </div>

      <div className='flex flex-wrap w-full gap-y-6'>
        <div className='w-full lg:w-7/12 lg:pr-3'>
          <div className='w-full rounded-[34px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)] animate-[fadeUp_.6s_ease-out_both]'>
            <div className='mb-5'>
              <Search
                setParPage={setParPage}
                setSearchValue={setSearchValue}
                searchValue={searchValue}
              />
            </div>

            <div className='relative overflow-x-auto rounded-[28px] border border-[#E6EAF2]'>
              <table className='w-full text-left text-sm text-[#667085]'>
                <thead className='border-b border-[#E6EAF2] bg-[#F8FAFC] text-xs uppercase text-[#667085]'>
                  <tr>
                    <th className='px-4 py-4 font-black'>No</th>
                    <th className='px-4 py-4 font-black'>Image</th>
                    <th className='px-4 py-4 font-black'>Name</th>
                    <th className='px-4 py-4 font-black'>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {Array.isArray(categories) && categories.length > 0 ? (
                    categories.map((d, i) => (
                      <tr
                        key={i}
                        className='border-b border-[#E6EAF2] last:border-0 transition-all duration-300 hover:bg-[#F8FAFC]'
                      >
                        <td className='whitespace-nowrap px-4 py-4 font-black text-[#101828]'>
                          {i + 1}
                        </td>

                        <td className='whitespace-nowrap px-4 py-4'>
                          <div className='h-14 w-14 overflow-hidden rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] shadow-sm'>
                            <img
                              className='h-full w-full object-cover'
                              src={d.image}
                              alt={d.name}
                            />
                          </div>
                        </td>

                        <td className='whitespace-nowrap px-4 py-4'>
                          <span className='inline-flex rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-xs font-black text-[#2563EB]'>
                            {d.name}
                          </span>
                        </td>

                        <td className='whitespace-nowrap px-4 py-4'>
                          <div className='flex items-center gap-3'>
                            <Link className='flex h-10 w-10 items-center justify-center rounded-[16px] bg-[#FFF7ED] text-[#F97316] border border-[#FED7AA] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F97316] hover:text-white hover:shadow-[0_14px_30px_rgba(249,115,22,0.25)]'>
                              <FaEdit />
                            </Link>

                            <Link className='flex h-10 w-10 items-center justify-center rounded-[16px] bg-[#FFF1F3] text-[#E11D48] border border-[#FECDD3] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E11D48] hover:text-white hover:shadow-[0_14px_30px_rgba(225,29,72,0.25)]'>
                              <FaTrash />
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan='4'
                        className='py-10 text-center font-black text-[#98A2B3]'
                      >
                        {loader ? 'Loading categories...' : 'No categories found.'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className='w-full flex justify-end mt-5'>
              <Pagination
                pageNumber={currentPage}
                setPageNumber={setCurrentPage}
                totalItem={50}
                parPage={parPage}
                showItem={4}
              />
            </div>
          </div>
        </div>

        <div
          className={`w-[340px] lg:w-5/12 fixed lg:relative top-0 z-[9999] transition-all duration-500 ease-out ${
            show ? 'right-0' : '-right-[360px]'
          } lg:right-0`}
        >
          <div className='w-full lg:pl-4'>
            <div className='h-screen lg:h-auto rounded-l-[34px] lg:rounded-[34px] border border-white bg-white/95 p-5 shadow-[0_30px_90px_rgba(15,23,42,0.16)] lg:shadow-[0_24px_75px_rgba(15,23,42,0.08)] backdrop-blur-xl animate-[fadeUp_.7s_ease-out_both]'>
              <div className='mb-6 flex items-start justify-between'>
                <div>
                  <div className='mb-3 flex h-12 w-12 items-center justify-center rounded-[20px] bg-[#101828] text-white shadow-xl shadow-slate-900/20'>
                    <FiPlus />
                  </div>

                  <h2 className='text-2xl font-black text-[#101828]'>
                    Add Category
                  </h2>

                  <p className='mt-1 text-sm font-semibold text-[#667085]'>
                    Add a new product group to your store.
                  </p>
                </div>

                <button
                  onClick={() => setShow(false)}
                  className='block lg:hidden rounded-[16px] bg-[#F8FAFC] border border-[#E6EAF2] p-3 text-[#667085]'
                >
                  <GrClose />
                </button>
              </div>

              <form onSubmit={add_category}>
                <div className='mb-4 flex flex-col gap-2'>
                  <label
                    htmlFor='name'
                    className='text-sm font-black text-[#101828]'
                  >
                    Category name
                  </label>

                  <input
                    value={state.name}
                    onChange={e =>
                      setState({ ...state, name: e.target.value })
                    }
                    className='rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 py-3 text-sm font-bold text-[#101828] outline-none transition-all placeholder:text-[#98A2B3] focus:border-[#2563EB] focus:bg-white focus:shadow-[0_12px_30px_rgba(37,99,235,0.10)]'
                    type='text'
                    id='name'
                    name='category_name'
                    placeholder='Example: Electronics'
                    required
                  />
                </div>

                <div className='mb-5'>
                  <label
                    className='group flex h-[250px] w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[26px] border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] transition-all duration-300 hover:border-[#2563EB] hover:bg-[#EFF6FF]'
                    htmlFor='image'
                  >
                    {imageShow ? (
                      <img
                        className='h-full w-full object-cover'
                        src={imageShow}
                        alt='Selected Preview'
                      />
                    ) : (
                      <>
                        <div className='mb-3 flex h-16 w-16 items-center justify-center rounded-[24px] bg-white text-3xl text-[#2563EB] shadow-sm transition-all group-hover:scale-110'>
                          <FiUploadCloud />
                        </div>

                        <span className='text-sm font-black text-[#101828]'>
                          Upload Category Image
                        </span>

                        <span className='mt-1 text-xs font-bold text-[#98A2B3]'>
                          PNG, JPG or WEBP
                        </span>
                      </>
                    )}
                  </label>

                  <input
                    onChange={imageHandle}
                    className='hidden'
                    type='file'
                    name='image'
                    id='image'
                    required
                  />
                </div>

                <button
                  disabled={loader}
                  className='flex h-12 w-full items-center justify-center rounded-[20px] bg-gradient-to-r from-[#2563EB] via-[#0EA5E9] to-[#14B8A6] text-sm font-black text-white shadow-[0_18px_40px_rgba(37,99,235,0.25)] transition-all duration-300 hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-70'
                >
                  {loader ? (
                    <PropagateLoader color='#fff' cssOverride={overrideStyle} />
                  ) : (
                    'Add Category'
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Category