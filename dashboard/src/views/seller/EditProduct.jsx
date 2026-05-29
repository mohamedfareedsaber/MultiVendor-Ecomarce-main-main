import React, { useEffect, useState, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { PropagateLoader } from 'react-spinners'
import toast from 'react-hot-toast'
import { get_category } from '../../store/Reducers/categoryReducer'
import {
  get_product,
  messageClear,
  update_product
} from '../../store/Reducers/productReducer'
import JoditEditor from 'jodit-react'
import { BsImages } from 'react-icons/bs'
import { IoCloseSharp } from 'react-icons/io5'
import {
  FiArrowLeft,
  FiArrowRight,
  FiBox,
  FiCheckCircle,
  FiChevronDown,
  FiImage,
  FiLayers,
  FiPlus,
  FiTrash2
} from 'react-icons/fi'
import { overrideStyle } from '../../utils/utils'

const EditProduct = () => {
  const editor = useRef(null)
  const { productId } = useParams()
  const dispatch = useDispatch()

  const categoryState = useSelector(state => state.category)
  const categories = categoryState.categories || categoryState.categorys || []

  const { product, loader, errorMessage, successMessage } = useSelector(
    state => state.product
  )

  const [currentStep, setCurrentStep] = useState(1)

  const [state, setState] = useState({
    name: '',
    description: '',
    discount: 0,
    price: 0,
    brand: '',
    sku: '',
    stock: [
      {
        color: '#000000',
        colorName: 'Black',
        sizes: [{ size: '', quantity: 0 }]
      }
    ]
  })

  const [content, setContent] = useState('')
  const [cateShow, setCateShow] = useState(false)
  const [category, setCategory] = useState('')
  const [allCategory, setAllCategory] = useState([])
  const [searchValue, setSearchValue] = useState('')
  const [removedImages, setRemovedImages] = useState([])
  const [newImages, setNewImages] = useState([])
  const [imageShow, setImageShow] = useState([])

  useEffect(() => {
    dispatch(get_category({ searchValue: '', parPage: 100, page: 1 }))
    dispatch(get_product(productId))
  }, [dispatch, productId])

  useEffect(() => {
    if (product) {
      setState({
        name: product.name || '',
        description: product.description || '',
        discount: product.discount || 0,
        price: product.price || 0,
        brand: product.brand || '',
        sku: product.sku || '',
        stock: product.stock || [
          {
            color: '#000000',
            colorName: 'Black',
            sizes: [{ size: '', quantity: 0 }]
          }
        ]
      })

      setContent(product.description || '')
      setCategory(product.category || '')
      setImageShow(
        product.images
          ? product.images.map(img => ({ type: 'existing', url: img }))
          : []
      )
    }
  }, [product])

  useEffect(() => {
    setAllCategory(Array.isArray(categories) ? categories : [])
  }, [categories])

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
      } else if (name === 'colorName') {
        newStock[variantIndex].colorName = value
      } else {
        newStock[variantIndex].sizes[sizeIndex] = {
          ...newStock[variantIndex].sizes[sizeIndex],
          [name]: name === 'quantity' ? parseInt(value) || 0 : value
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

      newStock[variantIndex].sizes.push({ size: '', quantity: 0 })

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
      setAllCategory(
        categories.filter(c =>
          c.name.toLowerCase().includes(value.toLowerCase())
        )
      )
    } else {
      setAllCategory(categories)
    }
  }

  const imageHandle = e => {
    const files = Array.from(e.target.files || [])

    if (files.length === 0) return

    if (imageShow.length + files.length > 8) {
      toast.error('Maximum 8 images allowed')
      return
    }

    setNewImages(prev => [...prev, ...files])

    const previews = files.map(file => ({
      type: 'new',
      url: URL.createObjectURL(file)
    }))

    setImageShow(prev => [...prev, ...previews])
  }

  const removeImage = index => {
    const img = imageShow[index]

    if (img.type === 'existing') {
      setRemovedImages(prev => [...prev, img.url])
    } else {
      URL.revokeObjectURL(img.url)

      const newImageIndex =
        index - imageShow.slice(0, index).filter(i => i.type === 'existing').length

      setNewImages(prev => prev.filter((_, i) => i !== newImageIndex))
    }

    setImageShow(prev => prev.filter((_, i) => i !== index))
  }

  const nextStep = () => {
    if (currentStep === 1) {
      if (!state.name || !state.brand || !category || !state.price) {
        toast.error('Please fill all required fields')
        return
      }
    }

    if (currentStep === 2) {
      const hasStock = state.stock.some(variant =>
        variant.sizes.some(size => size.size && size.quantity > 0)
      )

      if (!hasStock) {
        toast.error('Please add at least one size with quantity')
        return
      }
    }

    setCurrentStep(s => s + 1)
  }

  const prevStep = () => setCurrentStep(s => Math.max(1, s - 1))

  const update = e => {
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
    formData.append('brand', state.brand)
    formData.append('productId', productId)
    formData.append('removedImages', JSON.stringify(removedImages))

    newImages.forEach(image => {
      formData.append('newImages', image)
    })

    dispatch(update_product(formData))
  }

  useEffect(() => {
    return () => {
      imageShow.forEach(img => {
        if (img.type === 'new') {
          URL.revokeObjectURL(img.url)
        }
      })
    }
  }, [])

  useEffect(() => {
    if (errorMessage) {
      toast.error(errorMessage)
      dispatch(messageClear())
    }

    if (successMessage) {
      toast.success(successMessage)
      dispatch(messageClear())
    }
  }, [successMessage, errorMessage, dispatch])

  const steps = [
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
            Edit Product
          </h1>

          <p className='mt-2 text-sm md:text-base font-semibold text-[#667085]'>
            Update product information, variants, stock and images.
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
          {steps.map(step => (
            <div
              key={step.id}
              className={`rounded-[26px] border p-4 transition-all ${
                currentStep === step.id
                  ? 'border-[#DBEAFE] bg-[#EFF6FF]'
                  : currentStep > step.id
                  ? 'border-[#BBF7D0] bg-[#ECFDF3]'
                  : 'border-[#E6EAF2] bg-[#F8FAFC]'
              }`}
            >
              <div className='flex items-center gap-3'>
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-[20px] ${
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
                  <h3 className='text-sm font-black text-[#101828]'>
                    {step.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={update}>
          {currentStep === 1 && (
            <div className='space-y-6'>
              <h2 className='text-2xl font-black text-[#101828]'>
                Basic Information
              </h2>

              <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
                <inputField />

                <div>
                  <label className='mb-2 block text-sm font-black text-[#101828]'>
                    Product name *
                  </label>
                  <input
                    className='h-12 w-full rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#101828] outline-none focus:border-[#2563EB] focus:bg-white'
                    onChange={inputHandle}
                    value={state.name}
                    type='text'
                    name='name'
                    required
                  />
                </div>

                <div>
                  <label className='mb-2 block text-sm font-black text-[#101828]'>
                    Brand *
                  </label>
                  <input
                    className='h-12 w-full rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#101828] outline-none focus:border-[#2563EB] focus:bg-white'
                    onChange={inputHandle}
                    value={state.brand}
                    type='text'
                    name='brand'
                    required
                  />
                </div>

                <div className='relative'>
                  <label className='mb-2 block text-sm font-black text-[#101828]'>
                    Category *
                  </label>

                  <button
                    type='button'
                    onClick={() => setCateShow(s => !s)}
                    className='flex h-12 w-full items-center justify-between rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#101828]'
                  >
                    <span>{category || '-- Select category --'}</span>
                    <FiChevronDown className={cateShow ? 'rotate-180' : ''} />
                  </button>

                  <div
                    className={`absolute left-0 top-[calc(100%+10px)] z-50 w-full origin-top overflow-hidden rounded-[24px] border border-[#E6EAF2] bg-white shadow-[0_24px_75px_rgba(15,23,42,0.14)] transition-all ${
                      cateShow
                        ? 'scale-100 opacity-100'
                        : 'pointer-events-none scale-95 opacity-0'
                    }`}
                  >
                    <div className='border-b border-[#E6EAF2] bg-[#F8FAFC] p-3'>
                      <input
                        value={searchValue}
                        onChange={categorySearch}
                        className='h-11 w-full rounded-[16px] border border-[#E6EAF2] bg-white px-4 text-sm font-semibold outline-none focus:border-[#2563EB]'
                        type='text'
                        placeholder='Search category...'
                      />
                    </div>

                    <div className='max-h-[220px] overflow-y-auto p-2'>
                      {allCategory.length > 0 ? (
                        allCategory.map((c, i) => (
                          <button
                            type='button'
                            key={c._id || i}
                            className={`mb-1 w-full rounded-[16px] px-4 py-3 text-left text-sm font-black ${
                              category === c.name
                                ? 'bg-[#EFF6FF] text-[#2563EB]'
                                : 'text-[#667085] hover:bg-[#F8FAFC]'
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
                        <div className='py-5 text-center text-sm font-black text-[#98A2B3]'>
                          No categories found
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div>
                  <label className='mb-2 block text-sm font-black text-[#101828]'>
                    Price *
                  </label>
                  <input
                    className='h-12 w-full rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#101828] outline-none focus:border-[#2563EB] focus:bg-white'
                    onChange={inputHandle}
                    value={state.price}
                    type='number'
                    min='0'
                    step='0.01'
                    name='price'
                    required
                  />
                </div>

                <div>
                  <label className='mb-2 block text-sm font-black text-[#101828]'>
                    Discount %
                  </label>
                  <input
                    className='h-12 w-full rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#101828] outline-none focus:border-[#2563EB] focus:bg-white'
                    onChange={inputHandle}
                    value={state.discount}
                    type='number'
                    min='0'
                    max='100'
                    name='discount'
                  />
                </div>

                <div>
                  <label className='mb-2 block text-sm font-black text-[#101828]'>
                    SKU
                  </label>
                  <input
                    className='h-12 w-full rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#101828] outline-none focus:border-[#2563EB] focus:bg-white'
                    onChange={inputHandle}
                    value={state.sku || ''}
                    type='text'
                    name='sku'
                  />
                </div>
              </div>

              <div className='flex justify-end'>
                <button
                  type='button'
                  onClick={nextStep}
                  className='inline-flex h-12 items-center gap-2 rounded-[20px] bg-gradient-to-r from-[#2563EB] to-[#14B8A6] px-7 text-sm font-black text-white'
                >
                  Next Step <FiArrowRight />
                </button>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className='space-y-6'>
              <h2 className='text-2xl font-black text-[#101828]'>
                Stock & Variants
              </h2>

              {state.stock.map((variant, variantIndex) => (
                <div
                  key={variantIndex}
                  className='rounded-[30px] border border-[#E6EAF2] bg-[#F8FAFC] p-5'
                >
                  <div className='mb-5 grid gap-4 md:grid-cols-[90px_1fr_130px]'>
                    <input
                      className='h-12 rounded-[18px] border border-[#E6EAF2] bg-white p-2'
                      onChange={e => handleStockChange(variantIndex, 0, e)}
                      value={variant.color}
                      type='color'
                      name='color'
                    />

                    <input
                      className='h-12 rounded-[18px] border border-[#E6EAF2] bg-white px-4 text-sm font-semibold outline-none'
                      onChange={e => handleStockChange(variantIndex, 0, e)}
                      value={variant.colorName}
                      type='text'
                      name='colorName'
                      placeholder='Color name'
                    />

                    <button
                      type='button'
                      onClick={() => removeStockField(variantIndex)}
                      disabled={state.stock.length <= 1}
                      className='rounded-[18px] border border-[#FECDD3] bg-[#FFF1F3] text-sm font-black text-[#E11D48] disabled:opacity-50'
                    >
                      Remove
                    </button>
                  </div>

                  <div className='space-y-3'>
                    {variant.sizes.map((sizeItem, sizeIndex) => (
                      <div
                        key={sizeIndex}
                        className='grid gap-3 rounded-[22px] border border-[#E6EAF2] bg-white p-3 md:grid-cols-[1fr_1fr_110px]'
                      >
                        <select
                          className='h-11 rounded-[16px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-bold outline-none'
                          onChange={e => handleStockChange(variantIndex, sizeIndex, e)}
                          value={sizeItem.size}
                          name='size'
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
                          className='h-11 rounded-[16px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-bold outline-none'
                          onChange={e => handleStockChange(variantIndex, sizeIndex, e)}
                          value={sizeItem.quantity}
                          type='number'
                          min='0'
                          name='quantity'
                          placeholder='Quantity'
                        />

                        <button
                          type='button'
                          onClick={() => removeSizeField(variantIndex, sizeIndex)}
                          disabled={variant.sizes.length <= 1}
                          className='rounded-[16px] border border-[#FECDD3] bg-[#FFF1F3] text-sm font-black text-[#E11D48] disabled:opacity-50'
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>

                  <button
                    type='button'
                    onClick={() => addSizeField(variantIndex)}
                    className='mt-4 inline-flex items-center gap-2 rounded-[16px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-2 text-xs font-black text-[#039855]'
                  >
                    <FiPlus /> Add Size
                  </button>
                </div>
              ))}

              <button
                type='button'
                onClick={addStockField}
                className='inline-flex h-12 items-center gap-2 rounded-[20px] border border-[#DBEAFE] bg-[#EFF6FF] px-6 text-sm font-black text-[#2563EB]'
              >
                <FiPlus /> Add Color Variant
              </button>

              <div className='flex justify-between'>
                <button
                  type='button'
                  onClick={prevStep}
                  className='h-12 rounded-[20px] border border-[#E6EAF2] bg-[#F8FAFC] px-7 text-sm font-black text-[#667085]'
                >
                  Previous
                </button>

                <button
                  type='button'
                  onClick={nextStep}
                  className='h-12 rounded-[20px] bg-gradient-to-r from-[#2563EB] to-[#14B8A6] px-7 text-sm font-black text-white'
                >
                  Next Step
                </button>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className='space-y-6'>
              <h2 className='text-2xl font-black text-[#101828]'>
                Description & Images
              </h2>

              <JoditEditor
                ref={editor}
                value={content}
                tabIndex={1}
                onBlur={newContent => setContent(newContent)}
                config={{ readonly: false }}
              />

              <div className='grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4'>
                {imageShow.map((img, i) => (
                  <div
                    key={i}
                    className='group relative h-[210px] overflow-hidden rounded-[26px] border border-[#E6EAF2] bg-[#F8FAFC]'
                  >
                    <img
                      className='h-full w-full object-cover transition-all group-hover:scale-105'
                      src={img.url}
                      alt=''
                    />

                    <button
                      type='button'
                      onClick={() => removeImage(i)}
                      className='absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-[16px] bg-[#101828]/80 text-white hover:bg-[#E11D48]'
                    >
                      <IoCloseSharp />
                    </button>
                  </div>
                ))}

                {imageShow.length < 8 && (
                  <label
                    className='group flex h-[210px] cursor-pointer flex-col items-center justify-center rounded-[26px] border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] hover:border-[#2563EB] hover:bg-[#EFF6FF]'
                    htmlFor='image'
                  >
                    <div className='mb-3 flex h-16 w-16 items-center justify-center rounded-[24px] bg-white text-3xl text-[#2563EB] shadow-sm'>
                      <BsImages />
                    </div>
                    <span className='text-sm font-black text-[#101828]'>
                      Select image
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

              <div className='flex justify-between'>
                <button
                  type='button'
                  onClick={prevStep}
                  className='h-12 rounded-[20px] border border-[#E6EAF2] bg-[#F8FAFC] px-7 text-sm font-black text-[#667085]'
                >
                  Previous
                </button>

                <button
                  type='submit'
                  disabled={loader}
                  className='inline-flex h-12 min-w-[170px] items-center justify-center rounded-[20px] bg-gradient-to-r from-[#2563EB] to-[#14B8A6] px-7 text-sm font-black text-white disabled:opacity-60'
                >
                  {loader ? (
                    <PropagateLoader color='#fff' cssOverride={overrideStyle} />
                  ) : (
                    'Update Product'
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

export default EditProduct