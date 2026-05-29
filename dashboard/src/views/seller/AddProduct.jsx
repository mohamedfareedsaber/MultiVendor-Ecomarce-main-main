import React, { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { BsImages } from 'react-icons/bs'
import { IoCloseSharp } from 'react-icons/io5'
import {
  FiBox,
  FiChevronDown,
  FiArrowLeft,
  FiArrowRight,
  FiCheckCircle,
  FiImage,
  FiLayers,
  FiPlus,
  FiTrash2
} from 'react-icons/fi'
import { useSelector, useDispatch } from 'react-redux'
import toast from 'react-hot-toast'
import { PropagateLoader } from 'react-spinners'
import JoditEditor from 'jodit-react'
import { overrideStyle } from '../../utils/utils'
import { get_all_category } from '../../store/Reducers/categoryReducer'
import { add_product, messageClear } from '../../store/Reducers/productReducer'

const AddProduct = () => {
  const editor = useRef(null)
  const dispatch = useDispatch()

  const { categories = [] } = useSelector(state => state.category)
  const { successMessage, errorMessage, loader } = useSelector(state => state.product)
  const { userInfo } = useSelector(state => state.auth)

  const [content, setContent] = useState('')
  const [currentStep, setCurrentStep] = useState(1)

  const [state, setState] = useState({
    name: '',
    description: '',
    discount: 0,
    price: 0,
    brand: '',
    sku: '',
    rating: 0,
    tags: '',
    stock: [
      {
        color: '#000000',
        colorName: 'Black',
        sizes: [
          {
            size: '',
            quantity: 0
          }
        ]
      }
    ]
  })

  const [cateShow, setCateShow] = useState(false)
  const [category, setCategory] = useState('')
  const [allCategory, setAllCategory] = useState([])
  const [searchValue, setSearchValue] = useState('')

  const [images, setImages] = useState([])
  const [imageShow, setImageShow] = useState([])

  const imageShowRef = useRef([])

  useEffect(() => {
    imageShowRef.current = imageShow
  }, [imageShow])

  useEffect(() => {
    dispatch(get_all_category())
  }, [dispatch])

  useEffect(() => {
    setAllCategory(Array.isArray(categories) ? categories : [])
  }, [categories])

  useEffect(() => {
    return () => {
      imageShowRef.current.forEach(img => {
        try {
          URL.revokeObjectURL(img.url)
        } catch (e) {}
      })
    }
  }, [])

  const inputHandle = e => {
    const { name, value } = e.target

    if (name === 'price' || name === 'discount') {
      setState(prev => ({ ...prev, [name]: parseFloat(value) || 0 }))
    } else {
      setState(prev => ({ ...prev, [name]: value }))
    }
  }

  const handleStockChange = (variantIndex, sizeIndex, e) => {
    const { name, value } = e.target

    setState(prev => {
      const newStock = prev.stock.map(v => ({
        ...v,
        sizes: v.sizes.map(s => ({ ...s }))
      }))

      if (name === 'color') {
        newStock[variantIndex].color = value

        if (!newStock[variantIndex].colorName) {
          newStock[variantIndex].colorName = value === '#000000' ? 'Black' : value
        }
      } else if (name === 'colorName') {
        newStock[variantIndex].colorName = value
      } else {
        newStock[variantIndex].sizes[sizeIndex] = {
          ...newStock[variantIndex].sizes[sizeIndex],
          [name]: name === 'quantity' ? parseInt(value, 10) || 0 : value
        }
      }

      return { ...prev, stock: newStock }
    })
  }

  const addStockField = () => {
    setState(prev => ({
      ...prev,
      stock: [
        ...prev.stock,
        {
          color: '#000000',
          colorName: 'Black',
          sizes: [{ size: '', quantity: 0 }]
        }
      ]
    }))
  }

  const addSizeField = variantIndex => {
    setState(prev => {
      const newStock = prev.stock.map(v => ({
        ...v,
        sizes: [...v.sizes]
      }))

      newStock[variantIndex].sizes = [
        ...newStock[variantIndex].sizes,
        { size: '', quantity: 0 }
      ]

      return { ...prev, stock: newStock }
    })
  }

  const removeStockField = variantIndex => {
    setState(prev => {
      if (prev.stock.length <= 1) return prev

      return {
        ...prev,
        stock: prev.stock.filter((_, i) => i !== variantIndex)
      }
    })
  }

  const removeSizeField = (variantIndex, sizeIndex) => {
    setState(prev => {
      if (prev.stock[variantIndex].sizes.length <= 1) return prev

      const newStock = prev.stock.map(v => ({
        ...v,
        sizes: [...v.sizes]
      }))

      newStock[variantIndex].sizes = newStock[variantIndex].sizes.filter(
        (_, i) => i !== sizeIndex
      )

      return { ...prev, stock: newStock }
    })
  }

  const categorySearch = e => {
    const value = e.target.value
    setSearchValue(value)

    if (value) {
      const filtered = (categories || []).filter(c =>
        String(c.name).toLowerCase().includes(value.toLowerCase())
      )
      setAllCategory(filtered)
    } else {
      setAllCategory(categories || [])
    }
  }

  const imageHandle = e => {
    const files = Array.from(e.target.files || [])

    if (files.length === 0) return

    if (images.length + files.length > 8) {
      toast.error('Maximum 8 images allowed')
      return
    }

    setImages(prev => [...prev, ...files])

    const newPreviews = files.map(f => ({
      url: URL.createObjectURL(f)
    }))

    setImageShow(prev => [...prev, ...newPreviews])
  }

  const changeImage = (file, index) => {
    if (!file) return

    setImages(prev => {
      const arr = [...prev]
      arr[index] = file
      return arr
    })

    setImageShow(prev => {
      const arr = [...prev]

      try {
        if (arr[index]?.url) URL.revokeObjectURL(arr[index].url)
      } catch (e) {}

      arr[index] = { url: URL.createObjectURL(file) }

      return arr
    })
  }

  const removeImage = i => {
    setImages(prev => prev.filter((_, idx) => idx !== i))

    setImageShow(prev => {
      try {
        if (prev[i]?.url) URL.revokeObjectURL(prev[i].url)
      } catch (e) {}

      return prev.filter((_, idx) => idx !== i)
    })
  }

  const nextStep = () => {
    if (currentStep === 1) {
      if (!state.name || !state.brand || !category || !state.price) {
        toast.error('Please fill all required fields')
        return
      }
    }

    if (currentStep === 2) {
      let hasStock = false

      for (const variant of state.stock) {
        for (const size of variant.sizes) {
          if (size.size && size.quantity > 0) {
            hasStock = true
            break
          }
        }

        if (hasStock) break
      }

      if (!hasStock) {
        toast.error('Please add at least one size with quantity')
        return
      }
    }

    setCurrentStep(s => s + 1)
  }

  const prevStep = () => setCurrentStep(s => Math.max(1, s - 1))

  const add = e => {
    e.preventDefault()

    if (imageShow.length === 0) {
      toast.error('Please upload at least one image')
      return
    }

    const formData = new FormData()

    formData.append('name', state.name)
    formData.append('description', content)
    formData.append('price', state.price)
    formData.append('stock', JSON.stringify(state.stock))
    formData.append('category', category)
    formData.append('discount', state.discount)
    formData.append('shopName', userInfo?.shopInfo?.shopName || '')
    formData.append('brand', state.brand)

    if (state.sku) formData.append('sku', state.sku)
    if (state.tags) formData.append('tags', state.tags)

    images.forEach(img => formData.append('images', img))

    dispatch(add_product(formData))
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
        description: '',
        discount: 0,
        price: 0,
        brand: '',
        sku: '',
        rating: 0,
        tags: '',
        stock: [
          {
            color: '#000000',
            colorName: 'Black',
            sizes: [{ size: '', quantity: 0 }]
          }
        ]
      })

      setContent('')

      imageShow.forEach(img => {
        try {
          URL.revokeObjectURL(img.url)
        } catch (e) {}
      })

      setImageShow([])
      setImages([])
      setCategory('')
      setCurrentStep(1)
    }
  }, [successMessage, errorMessage, dispatch])

  const stepItems = [
    { id: 1, title: 'Basic Info', icon: <FiBox /> },
    { id: 2, title: 'Variants', icon: <FiLayers /> },
    { id: 3, title: 'Media', icon: <FiImage /> }
  ]

  return (
    <div className='px-3 md:px-7 py-6'>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .jodit-container {
          border-radius: 24px !important;
          overflow: hidden !important;
          border: 1px solid #E6EAF2 !important;
        }

        .jodit-toolbar__box {
          background: #F8FAFC !important;
          border-bottom: 1px solid #E6EAF2 !important;
        }

        .jodit-workplace {
          min-height: 260px !important;
        }
      `}</style>

      <div className='mb-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 animate-[fadeUp_.5s_ease-out_both]'>
        <div>
          <div className='inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-4 py-2 text-xs font-black text-[#2563EB] mb-3'>
            <FiBox />
            Product Catalog
          </div>

          <h1 className='text-3xl md:text-4xl font-black tracking-tight text-[#101828]'>
            Add Product
          </h1>

          <p className='mt-2 text-sm md:text-base font-semibold text-[#667085]'>
            Create a new product with variants, inventory and high-quality images.
          </p>
        </div>

        <Link
          to='/seller/dashboard/products'
          className='inline-flex h-12 items-center justify-center gap-2 rounded-[20px] bg-[#101828] px-6 text-sm font-black text-white shadow-xl shadow-slate-900/15 transition-all hover:-translate-y-1 hover:bg-[#2563EB]'
        >
          <FiArrowLeft />
          Products
        </Link>
      </div>

      <div className='rounded-[36px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)] animate-[fadeUp_.6s_ease-out_both]'>
        <div className='mb-8 grid grid-cols-1 gap-3 md:grid-cols-3'>
          {stepItems.map(step => (
            <div
              key={step.id}
              className={`relative overflow-hidden rounded-[26px] border p-4 transition-all duration-300 ${
                currentStep === step.id
                  ? 'border-[#DBEAFE] bg-[#EFF6FF] shadow-[0_14px_34px_rgba(37,99,235,0.10)]'
                  : currentStep > step.id
                    ? 'border-[#BBF7D0] bg-[#ECFDF3]'
                    : 'border-[#E6EAF2] bg-[#F8FAFC]'
              }`}
            >
              <div className='flex items-center gap-3'>
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-[20px] text-lg ${
                    currentStep === step.id
                      ? 'bg-[#2563EB] text-white'
                      : currentStep > step.id
                        ? 'bg-[#039855] text-white'
                        : 'bg-white text-[#98A2B3]'
                  }`}
                >
                  {currentStep > step.id ? <FiCheckCircle /> : step.icon}
                </div>

                <div>
                  <p className='text-xs font-black uppercase tracking-wider text-[#98A2B3]'>
                    Step {step.id}
                  </p>
                  <h3 className='text-sm font-black text-[#101828]'>{step.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={add}>
          {currentStep === 1 && (
            <div className='space-y-6 text-[#101828]'>
              <div>
                <h2 className='text-2xl font-black text-[#101828]'>Basic Information</h2>
                <p className='mt-1 text-sm font-semibold text-[#667085]'>
                  Add the main product details customers will see.
                </p>
              </div>

              <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
                <div>
                  <label htmlFor='name' className='mb-2 block text-sm font-black text-[#101828]'>
                    Product name *
                  </label>
                  <input
                    className='h-12 w-full rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#101828] outline-none transition-all placeholder:text-[#98A2B3] focus:border-[#2563EB] focus:bg-white focus:shadow-[0_12px_30px_rgba(37,99,235,0.10)]'
                    onChange={inputHandle}
                    value={state.name}
                    type='text'
                    placeholder='Example: Premium Cotton Hoodie'
                    name='name'
                    id='name'
                    required
                  />
                </div>

                <div>
                  <label htmlFor='brand' className='mb-2 block text-sm font-black text-[#101828]'>
                    Brand *
                  </label>
                  <input
                    className='h-12 w-full rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#101828] outline-none transition-all placeholder:text-[#98A2B3] focus:border-[#2563EB] focus:bg-white focus:shadow-[0_12px_30px_rgba(37,99,235,0.10)]'
                    onChange={inputHandle}
                    value={state.brand}
                    type='text'
                    placeholder='Brand name'
                    name='brand'
                    id='brand'
                    required
                  />
                </div>

                <div className='relative'>
                  <label htmlFor='category' className='mb-2 block text-sm font-black text-[#101828]'>
                    Category *
                  </label>

                  <button
                    type='button'
                    onClick={() => setCateShow(s => !s)}
                    className='flex h-12 w-full items-center justify-between rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-left text-sm font-semibold text-[#101828] transition-all hover:bg-white focus:border-[#2563EB]'
                  >
                    <span className={category ? 'text-[#101828]' : 'text-[#98A2B3]'}>
                      {category || '-- Select category --'}
                    </span>
                    <FiChevronDown
                      className={`transition-all ${cateShow ? 'rotate-180' : ''}`}
                    />
                  </button>

                  <div
                    className={`absolute left-0 top-[calc(100%+10px)] z-50 w-full origin-top overflow-hidden rounded-[24px] border border-[#E6EAF2] bg-white shadow-[0_24px_75px_rgba(15,23,42,0.14)] transition-all duration-300 ${
                      cateShow
                        ? 'scale-100 opacity-100'
                        : 'pointer-events-none scale-95 opacity-0'
                    }`}
                  >
                    <div className='border-b border-[#E6EAF2] bg-[#F8FAFC] p-3'>
                      <input
                        value={searchValue}
                        onChange={categorySearch}
                        className='h-11 w-full rounded-[16px] border border-[#E6EAF2] bg-white px-4 text-sm font-semibold text-[#101828] outline-none placeholder:text-[#98A2B3] focus:border-[#2563EB]'
                        type='text'
                        placeholder='Search category...'
                      />
                    </div>

                    <div className='max-h-[220px] overflow-y-auto p-2'>
                      {allCategory && allCategory.length > 0 ? (
                        allCategory.map((c, i) => (
                          <button
                            type='button'
                            key={c._id || i}
                            className={`mb-1 flex w-full rounded-[16px] px-4 py-3 text-left text-sm font-black transition-all ${
                              category === c.name
                                ? 'bg-[#EFF6FF] text-[#2563EB]'
                                : 'text-[#667085] hover:bg-[#F8FAFC] hover:text-[#101828]'
                            }`}
                            onClick={() => {
                              setCateShow(false)
                              setCategory(c.name)
                              setSearchValue('')
                            }}
                          >
                            {c.name}
                          </button>
                        ))
                      ) : (
                        <div className='px-4 py-5 text-center text-sm font-black text-[#98A2B3]'>
                          No categories found
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor='price' className='mb-2 block text-sm font-black text-[#101828]'>
                    Price *
                  </label>
                  <input
                    className='h-12 w-full rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#101828] outline-none transition-all placeholder:text-[#98A2B3] focus:border-[#2563EB] focus:bg-white focus:shadow-[0_12px_30px_rgba(37,99,235,0.10)]'
                    onChange={inputHandle}
                    value={state.price}
                    type='number'
                    min='0'
                    step='0.01'
                    placeholder='0.00'
                    name='price'
                    id='price'
                    required
                  />
                </div>

                <div>
                  <label htmlFor='discount' className='mb-2 block text-sm font-black text-[#101828]'>
                    Discount %
                  </label>
                  <input
                    min='0'
                    max='100'
                    className='h-12 w-full rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#101828] outline-none transition-all placeholder:text-[#98A2B3] focus:border-[#2563EB] focus:bg-white focus:shadow-[0_12px_30px_rgba(37,99,235,0.10)]'
                    onChange={inputHandle}
                    value={state.discount}
                    type='number'
                    placeholder='0'
                    name='discount'
                    id='discount'
                  />
                </div>

                <div>
                  <label htmlFor='sku' className='mb-2 block text-sm font-black text-[#101828]'>
                    SKU
                  </label>
                  <input
                    className='h-12 w-full rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#101828] outline-none transition-all placeholder:text-[#98A2B3] focus:border-[#2563EB] focus:bg-white focus:shadow-[0_12px_30px_rgba(37,99,235,0.10)]'
                    onChange={inputHandle}
                    value={state.sku}
                    type='text'
                    placeholder='SKU-001'
                    name='sku'
                    id='sku'
                  />
                </div>
              </div>

              <div className='flex justify-end'>
                <button
                  type='button'
                  onClick={nextStep}
                  className='inline-flex h-12 items-center justify-center gap-2 rounded-[20px] bg-gradient-to-r from-[#2563EB] to-[#14B8A6] px-7 text-sm font-black text-white shadow-[0_18px_45px_rgba(37,99,235,0.28)] transition-all hover:-translate-y-1'
                >
                  Next Step
                  <FiArrowRight />
                </button>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className='space-y-6 text-[#101828]'>
              <div>
                <h2 className='text-2xl font-black text-[#101828]'>Stock & Variants</h2>
                <p className='mt-1 text-sm font-semibold text-[#667085]'>
                  Add color variants, sizes and available quantities.
                </p>
              </div>

              <div className='space-y-5'>
                {state.stock.map((variant, variantIndex) => (
                  <div
                    key={variantIndex}
                    className='rounded-[30px] border border-[#E6EAF2] bg-[#F8FAFC] p-5'
                  >
                    <div className='mb-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between'>
                      <div className='grid flex-1 grid-cols-1 gap-4 md:grid-cols-[90px_1fr]'>
                        <div>
                          <label className='mb-2 block text-sm font-black text-[#101828]'>
                            Color *
                          </label>
                          <input
                            className='h-12 w-full cursor-pointer rounded-[18px] border border-[#E6EAF2] bg-white p-2 outline-none'
                            onChange={e => handleStockChange(variantIndex, 0, e)}
                            value={variant.color}
                            type='color'
                            name='color'
                            required
                          />
                        </div>

                        <div>
                          <label className='mb-2 block text-sm font-black text-[#101828]'>
                            Color name *
                          </label>
                          <input
                            className='h-12 w-full rounded-[18px] border border-[#E6EAF2] bg-white px-4 text-sm font-semibold text-[#101828] outline-none focus:border-[#2563EB]'
                            onChange={e => handleStockChange(variantIndex, 0, e)}
                            value={variant.colorName}
                            type='text'
                            placeholder='Black'
                            name='colorName'
                            required
                          />
                        </div>
                      </div>

                      <button
                        type='button'
                        onClick={() => removeStockField(variantIndex)}
                        className='inline-flex h-12 items-center justify-center gap-2 rounded-[18px] border border-[#FECDD3] bg-[#FFF1F3] px-5 text-sm font-black text-[#E11D48] transition-all hover:bg-[#E11D48] hover:text-white disabled:cursor-not-allowed disabled:opacity-50'
                        disabled={state.stock.length <= 1}
                      >
                        <FiTrash2 />
                        Remove
                      </button>
                    </div>

                    <div className='space-y-3'>
                      <div className='flex items-center justify-between'>
                        <h3 className='text-sm font-black text-[#101828]'>
                          Sizes & Quantities
                        </h3>

                        <button
                          type='button'
                          onClick={() => addSizeField(variantIndex)}
                          className='inline-flex items-center gap-2 rounded-[16px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-2 text-xs font-black text-[#039855] transition-all hover:bg-[#039855] hover:text-white'
                        >
                          <FiPlus />
                          Add Size
                        </button>
                      </div>

                      {variant.sizes.map((sizeItem, sizeIndex) => (
                        <div
                          key={sizeIndex}
                          className='grid grid-cols-1 gap-3 rounded-[22px] border border-[#E6EAF2] bg-white p-3 md:grid-cols-[1fr_1fr_110px]'
                        >
                          <select
                            className='h-11 rounded-[16px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-bold text-[#101828] outline-none focus:border-[#2563EB]'
                            onChange={e => handleStockChange(variantIndex, sizeIndex, e)}
                            value={sizeItem.size}
                            name='size'
                            required
                          >
                            <option value=''>Select Size</option>
                            <option value='XS'>XS</option>
                            <option value='S'>S</option>
                            <option value='M'>M</option>
                            <option value='L'>L</option>
                            <option value='XL'>XL</option>
                            <option value='XXL'>XXL</option>
                          </select>

                          <input
                            className='h-11 rounded-[16px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-bold text-[#101828] outline-none placeholder:text-[#98A2B3] focus:border-[#2563EB]'
                            onChange={e => handleStockChange(variantIndex, sizeIndex, e)}
                            value={sizeItem.quantity}
                            type='number'
                            min='0'
                            placeholder='Quantity'
                            name='quantity'
                            required
                          />

                          <button
                            type='button'
                            onClick={() => removeSizeField(variantIndex, sizeIndex)}
                            className='inline-flex h-11 items-center justify-center rounded-[16px] border border-[#FECDD3] bg-[#FFF1F3] text-sm font-black text-[#E11D48] transition-all hover:bg-[#E11D48] hover:text-white disabled:cursor-not-allowed disabled:opacity-50'
                            disabled={variant.sizes.length <= 1}
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <button
                type='button'
                onClick={addStockField}
                className='inline-flex h-12 items-center justify-center gap-2 rounded-[20px] border border-[#DBEAFE] bg-[#EFF6FF] px-6 text-sm font-black text-[#2563EB] transition-all hover:-translate-y-1 hover:bg-[#2563EB] hover:text-white'
              >
                <FiPlus />
                Add Color Variant
              </button>

              <div className='flex justify-between gap-3'>
                <button
                  type='button'
                  onClick={prevStep}
                  className='inline-flex h-12 items-center justify-center gap-2 rounded-[20px] bg-[#F8FAFC] px-7 text-sm font-black text-[#667085] border border-[#E6EAF2] transition-all hover:bg-white'
                >
                  <FiArrowLeft />
                  Previous
                </button>

                <button
                  type='button'
                  onClick={nextStep}
                  className='inline-flex h-12 items-center justify-center gap-2 rounded-[20px] bg-gradient-to-r from-[#2563EB] to-[#14B8A6] px-7 text-sm font-black text-white shadow-[0_18px_45px_rgba(37,99,235,0.28)] transition-all hover:-translate-y-1'
                >
                  Next Step
                  <FiArrowRight />
                </button>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className='space-y-6 text-[#101828]'>
              <div>
                <h2 className='text-2xl font-black text-[#101828]'>
                  Description & Images
                </h2>
                <p className='mt-1 text-sm font-semibold text-[#667085]'>
                  Add product story and upload up to 8 product images.
                </p>
              </div>

              <div>
                <label htmlFor='description' className='mb-2 block text-sm font-black text-[#101828]'>
                  Description *
                </label>

                <JoditEditor
                  ref={editor}
                  value={content}
                  tabIndex={1}
                  onBlur={newContent => setContent(newContent)}
                  config={{ readonly: false }}
                />
              </div>

              <div>
                <div className='mb-3 flex items-center justify-between'>
                  <label className='text-sm font-black text-[#101828]'>
                    Product Images
                  </label>

                  <span className='rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-3 py-1 text-xs font-black text-[#667085]'>
                    {imageShow.length}/8 images
                  </span>
                </div>

                <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4'>
                  {imageShow.map((img, i) => (
                    <div
                      key={i}
                      className='group relative h-[210px] overflow-hidden rounded-[26px] border border-[#E6EAF2] bg-[#F8FAFC]'
                    >
                      <label htmlFor={`image-${i}`} className='cursor-pointer'>
                        <img
                          className='h-full w-full object-cover transition-all duration-300 group-hover:scale-105'
                          src={img.url}
                          alt=''
                        />
                      </label>

                      <input
                        onChange={e => changeImage(e.target.files[0], i)}
                        type='file'
                        id={`image-${i}`}
                        className='hidden'
                        accept='image/*'
                      />

                      <button
                        type='button'
                        onClick={() => removeImage(i)}
                        className='absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-[16px] bg-[#101828]/80 text-white backdrop-blur-xl transition-all hover:bg-[#E11D48]'
                      >
                        <IoCloseSharp />
                      </button>
                    </div>
                  ))}

                  {imageShow.length < 8 && (
                    <label
                      className='group flex h-[210px] cursor-pointer flex-col items-center justify-center rounded-[26px] border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] transition-all hover:border-[#2563EB] hover:bg-[#EFF6FF]'
                      htmlFor='image'
                    >
                      <div className='mb-3 flex h-16 w-16 items-center justify-center rounded-[24px] bg-white text-3xl text-[#2563EB] shadow-sm transition-all group-hover:scale-110'>
                        <BsImages />
                      </div>

                      <span className='text-sm font-black text-[#101828]'>
                        Select image
                      </span>

                      <span className='mt-1 text-xs font-bold text-[#98A2B3]'>
                        PNG, JPG or WEBP
                      </span>
                    </label>
                  )}

                  <input
                    multiple
                    onChange={imageHandle}
                    className='hidden'
                    type='file'
                    id='image'
                    accept='image/*'
                  />
                </div>

                <p className='mt-3 text-sm font-semibold text-[#98A2B3]'>
                  Maximum 8 images. Minimum 1 image is required.
                </p>
              </div>

              <div className='flex justify-between gap-3'>
                <button
                  type='button'
                  onClick={prevStep}
                  className='inline-flex h-12 items-center justify-center gap-2 rounded-[20px] bg-[#F8FAFC] px-7 text-sm font-black text-[#667085] border border-[#E6EAF2] transition-all hover:bg-white'
                >
                  <FiArrowLeft />
                  Previous
                </button>

                <button
                  type='submit'
                  disabled={loader}
                  className='inline-flex h-12 min-w-[160px] items-center justify-center gap-2 rounded-[20px] bg-gradient-to-r from-[#2563EB] to-[#14B8A6] px-7 text-sm font-black text-white shadow-[0_18px_45px_rgba(37,99,235,0.28)] transition-all hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-60'
                >
                  {loader ? (
                    <PropagateLoader color='#fff' cssOverride={overrideStyle} />
                  ) : (
                    <>
                      <FiCheckCircle />
                      Add Product
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}

export default AddProduct