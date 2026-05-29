import React, { useEffect, useState } from 'react'
import Headers from '../components/Headers'
import Footer from '../components/Footer'
import { Link, useParams, useNavigate } from 'react-router-dom'
import Carousel from 'react-multi-carousel'
import 'react-multi-carousel/lib/styles.css'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/pagination'
import { Pagination } from 'swiper'
import htmlParser from 'html-react-parser'
import { useDispatch, useSelector } from 'react-redux'
import Ratings from '../components/Ratings'
import Reviews from '../components/Reviews'
import { get_product } from '../store/reducers/homeReducer'
import {
  add_to_card,
  messageClear,
  add_to_wishlist
} from '../store/reducers/cardReducer'
import toast from 'react-hot-toast'
import { useTranslation } from 'react-i18next'
import striptags from 'striptags'
import {
  AiFillHeart,
  AiOutlineTwitter,
  AiFillGithub
} from 'react-icons/ai'
import { FaFacebookF, FaLinkedin } from 'react-icons/fa'
import {
  FiShoppingBag,
  FiMessageCircle,
  FiMinus,
  FiPlus,
  FiTruck,
  FiShield,
  FiRefreshCcw
} from 'react-icons/fi'

const Details = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { slug } = useParams()
  const dispatch = useDispatch()

  const {
    product = {},
    relatedProducts = [],
    moreProducts = [],
    totalReview = 0
  } = useSelector(state => state.home)

  const { userInfo } = useSelector(state => state.auth)
  const { errorMessage, successMessage, addCardStatus } = useSelector(state => state.card)

  const [image, setImage] = useState('')
  const [tab, setTab] = useState('reviews')
  const [selectedColor, setSelectedColor] = useState('')
  const [selectedSize, setSelectedSize] = useState('')
  const [quantity, setQuantity] = useState(1)

  const responsive = {
    desktop: { breakpoint: { max: 4000, min: 1024 }, items: 5 },
    tablet: { breakpoint: { max: 1024, min: 640 }, items: 4 },
    mobile: { breakpoint: { max: 640, min: 0 }, items: 3 }
  }

  const price = Number(product.price || 0)
  const discount = Number(product.discount || 0)
  const finalPrice = discount > 0 ? price - Math.floor(price * discount / 100) : price

  const totalStock = () => {
    if (!product?.stock?.length || !selectedColor || !selectedSize) return 0

    const colorVariant = product.stock.find(v => v.colorName === selectedColor)
    const sizeVariant = colorVariant?.sizes?.find(s => s.size === selectedSize)

    return parseInt(sizeVariant?.quantity) || 0
  }

  const inc = () => {
    if (quantity >= totalStock()) {
      toast.error(t('Out of stock'))
    } else {
      setQuantity(quantity + 1)
    }
  }

  const dec = () => {
    if (quantity > 1) setQuantity(quantity - 1)
  }

  const validateVariant = () => {
    if (!userInfo) {
      toast.error(t('Please log in to add to cart.'))
      navigate('/login')
      return false
    }

    if (!selectedColor || !selectedSize) {
      toast.error(t('Please select color and size.'))
      return false
    }

    if (totalStock() === 0) {
      toast.error(t('Product is out of stock for the selected variant.'))
      return false
    }

    if (quantity > totalStock()) {
      toast.error(t('Requested quantity exceeds available stock.'))
      return false
    }

    return true
  }

  const add_card = () => {
    if (!validateVariant()) return

    dispatch(add_to_card({
      userId: userInfo.id,
      quantity,
      productId: product._id,
      color: selectedColor,
      size: selectedSize
    }))
  }

  const add_wishlist = () => {
    if (!userInfo) return navigate('/login')

    dispatch(add_to_wishlist({
      userId: userInfo.id,
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.images?.[0],
      discount: product.discount,
      rating: product.rating,
      slug: product.slug
    }))
  }

  const buy = () => {
    if (!validateVariant()) return

    const obj = [
      {
        sellerId: product.sellerId,
        shopName: product.shopName,
        price: quantity * finalPrice,
        products: [
          {
            quantity,
            productInfo: product,
            color: selectedColor,
            size: selectedSize
          }
        ]
      }
    ]

    navigate('/shipping', {
      state: {
        products: obj,
        price: finalPrice * quantity,
        shipping_fee: 85,
        items: 1
      }
    })
  }

  useEffect(() => {
    dispatch(get_product(slug))
    setSelectedColor('')
    setSelectedSize('')
    setQuantity(1)
    setImage('')
  }, [slug, dispatch])

  useEffect(() => {
    if (errorMessage) {
      toast.error(errorMessage)
      dispatch(messageClear())
    }

    if (successMessage) {
      toast.success(successMessage)
      dispatch(messageClear())
    }
  }, [errorMessage, successMessage, dispatch])

  useEffect(() => {
    const currentStock = totalStock()

    if (quantity > currentStock && currentStock > 0) {
      setQuantity(currentStock)
    }

    if (currentStock === 0 && quantity > 1) {
      setQuantity(1)
    }
  }, [selectedColor, selectedSize, product])

  const availableColors = product?.stock?.length
    ? [...new Set(product.stock.map(v => v.colorName))]
    : []

  const sizesForSelectedColor = selectedColor
    ? product.stock?.find(v => v.colorName === selectedColor)?.sizes || []
    : []

  const purchasableSizes = sizesForSelectedColor.filter(s => s.quantity > 0)

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Headers />

      <main className="max-w-[1500px] mx-auto px-16 md-lg:px-10 sm:px-5 py-10">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-sm text-slate-500">
          <Link to="/" className="hover:text-[#FF6B35]">Home</Link>
          <span>/</span>
          <Link to={`/products?category=${product.category}`} className="hover:text-[#FF6B35]">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-[#111827] font-bold line-clamp-1">{product.name}</span>
        </div>

        {/* Product Hero */}
        <section className="grid grid-cols-12 gap-10">
          <div className="col-span-6 md:col-span-12">
            <div className="bg-white rounded-[36px] border border-slate-100 p-6 shadow-sm">
              <div className="relative bg-[#F4F6FA] rounded-[30px] h-[620px] md:h-[460px] sm:h-[360px] overflow-hidden flex items-center justify-center">
                {discount > 0 && (
                  <span className="absolute top-5 left-5 bg-[#FF6B35] text-white px-4 py-2 rounded-full text-sm font-black">
                    -{discount}%
                  </span>
                )}

                <img
                  className="w-full h-full object-contain p-8"
                  src={image || product.images?.[0]}
                  alt={product.name}
                />
              </div>

              {product.images && (
                <div className="mt-5">
                  <Carousel
                    autoPlay={false}
                    infinite
                    responsive={responsive}
                    transitionDuration={500}
                    arrows
                  >
                    {product.images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setImage(img)}
                        className={`mx-2 h-[105px] rounded-2xl border overflow-hidden bg-[#F8FAFC] ${
                          (image || product.images?.[0]) === img
                            ? 'border-[#FF6B35]'
                            : 'border-slate-100'
                        }`}
                      >
                        <img
                          className="w-full h-full object-contain p-2"
                          src={img}
                          alt=""
                        />
                      </button>
                    ))}
                  </Carousel>
                </div>
              )}
            </div>
          </div>

          <div className="col-span-6 md:col-span-12">
            <div className="bg-white rounded-[36px] border border-slate-100 p-8 shadow-sm">
              <p className="text-sm uppercase tracking-[4px] font-black text-[#FF6B35]">
                Product Details
              </p>

              <h1 className="text-5xl md:text-4xl sm:text-3xl font-black text-[#111827] mt-4 leading-tight">
                {product.name}
              </h1>

              <div className="flex items-center gap-4 mt-5">
                <Ratings ratings={product.rating} size="text-xl" />
                <span className="text-slate-500 font-bold">
                  ({totalReview} {t('reviews')})
                </span>
              </div>

              <div className="flex items-end gap-4 mt-7">
                {discount > 0 && (
                  <span className="text-2xl line-through text-slate-400 font-black">
                    ${price.toFixed(2)}
                  </span>
                )}

                <span className="text-5xl font-black text-[#FF6B35]">
                  ${finalPrice.toFixed(2)}
                </span>
              </div>

              <p className="text-slate-600 leading-8 mt-6">
                {striptags(product.description || '').slice(0, 260)}
              </p>

              {/* Variants */}
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-1 gap-5">
                <div>
                  <label className="block font-black text-[#111827] mb-2">
                    {t('Color')}
                  </label>

                  <select
                    value={selectedColor}
                    onChange={e => {
                      setSelectedColor(e.target.value)
                      setSelectedSize('')
                    }}
                    className="w-full h-[52px] rounded-2xl border border-slate-200 bg-[#F8FAFC] px-4 outline-none focus:border-[#FF6B35]"
                  >
                    <option value="">{t('Select Color')}</option>
                    {availableColors.map(colorName => (
                      <option key={colorName} value={colorName}>
                        {colorName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-black text-[#111827] mb-2">
                    {t('Size')}
                  </label>

                  <select
                    value={selectedSize}
                    onChange={e => setSelectedSize(e.target.value)}
                    disabled={!selectedColor || purchasableSizes.length === 0}
                    className="w-full h-[52px] rounded-2xl border border-slate-200 bg-[#F8FAFC] px-4 outline-none focus:border-[#FF6B35] disabled:opacity-60"
                  >
                    <option value="">{t('Select Size')}</option>
                    {purchasableSizes.map(size => (
                      <option key={size.size} value={size.size}>
                        {size.size}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {selectedColor && selectedSize && (
                <div
                  className={`mt-4 px-5 py-3 rounded-2xl font-black ${
                    totalStock() > 0
                      ? 'bg-green-50 text-green-700'
                      : 'bg-red-50 text-red-700'
                  }`}
                >
                  {totalStock() > 0
                    ? `${t('In Stock')}: ${totalStock()}`
                    : t('Out of Stock')}
                </div>
              )}

              <div className="mt-8 flex items-center gap-4 flex-wrap">
                <div className="flex items-center h-[52px] rounded-full bg-[#F8FAFC] border border-slate-100 overflow-hidden">
                  <button onClick={dec} className="w-14 h-full flex items-center justify-center">
                    <FiMinus />
                  </button>
                  <span className="w-14 text-center font-black">{quantity}</span>
                  <button onClick={inc} className="w-14 h-full flex items-center justify-center">
                    <FiPlus />
                  </button>
                </div>

                <button
                  onClick={add_card}
                  disabled={addCardStatus === 'loading' || !selectedColor || !selectedSize || totalStock() === 0}
                  className="h-[52px] px-8 rounded-full bg-[#111827] text-white font-black hover:bg-[#FF6B35] disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center gap-2"
                >
                  <FiShoppingBag />
                  {addCardStatus === 'loading' ? t('Adding...') : t('Add To Card')}
                </button>

                <button
                  onClick={add_wishlist}
                  className="w-[52px] h-[52px] rounded-full bg-[#FFF0EA] text-[#FF6B35] flex items-center justify-center text-xl hover:bg-[#FF6B35] hover:text-white transition"
                >
                  <AiFillHeart />
                </button>
              </div>

              <div className="mt-5 flex gap-3 flex-wrap">
                <button
                  onClick={buy}
                  disabled={!selectedColor || !selectedSize || totalStock() === 0}
                  className="h-[52px] px-8 rounded-full bg-[#FF6B35] text-white font-black hover:bg-[#111827] disabled:opacity-50 transition"
                >
                  {t('Buy Now')}
                </button>

                <Link
                  to={`/dashboard/chat/${product.sellerId}`}
                  className="h-[52px] px-8 rounded-full bg-[#F8FAFC] border border-slate-100 text-[#111827] font-black flex items-center gap-2 hover:bg-[#111827] hover:text-white transition"
                >
                  <FiMessageCircle />
                  {t('Chat Seller')}
                </Link>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-1 gap-4 mt-8 pt-8 border-t border-slate-100">
                {[
                  [FiTruck, 'Fast Delivery'],
                  [FiShield, 'Secure Payment'],
                  [FiRefreshCcw, 'Easy Returns']
                ].map(([Icon, text], i) => (
                  <div key={i} className="rounded-2xl bg-[#F8FAFC] p-4">
                    <Icon className="text-[#FF6B35] text-2xl" />
                    <p className="font-black text-[#111827] mt-3">{text}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3 mt-7">
                <span className="font-black text-[#111827]">{t('Share on')}</span>
                {[FaFacebookF, AiOutlineTwitter, FaLinkedin, AiFillGithub].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-[40px] h-[40px] rounded-full bg-[#F8FAFC] flex items-center justify-center hover:bg-[#FF6B35] hover:text-white transition"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Tabs */}
        <section className="mt-12 grid grid-cols-12 gap-8">
          <div className="col-span-8 md:col-span-12">
            <div className="bg-white rounded-[36px] border border-slate-100 p-7 shadow-sm">
              <div className="grid grid-cols-2 gap-3 mb-7">
                <button
                  onClick={() => setTab('reviews')}
                  className={`h-[52px] rounded-full font-black transition ${
                    tab === 'reviews'
                      ? 'bg-[#111827] text-white'
                      : 'bg-[#F8FAFC] text-[#111827]'
                  }`}
                >
                  {t('Reviews')}
                </button>

                <button
                  onClick={() => setTab('description')}
                  className={`h-[52px] rounded-full font-black transition ${
                    tab === 'description'
                      ? 'bg-[#111827] text-white'
                      : 'bg-[#F8FAFC] text-[#111827]'
                  }`}
                >
                  {t('Description')}
                </button>
              </div>

              {tab === 'reviews' ? (
                <Reviews product={product} />
              ) : (
                <div className="prose max-w-none text-slate-600 leading-8">
                  {htmlParser(product.description || '')}
                </div>
              )}
            </div>
          </div>

          <aside className="col-span-4 md:col-span-12">
            <div className="bg-white rounded-[36px] border border-slate-100 p-6 shadow-sm">
              <h2 className="text-2xl font-black text-[#111827] mb-5">
                {t('From')} {product.shopName}
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-1 gap-4">
                {moreProducts.map((p, i) => (
                  <Link
                    key={i}
                    to={`/product/details/${p.slug}`}
                    className="group rounded-[24px] border border-slate-100 overflow-hidden hover:shadow-lg transition"
                  >
                    <div className="relative h-[180px] bg-[#F8FAFC]">
                      {p.discount !== 0 && (
                        <span className="absolute top-3 left-3 bg-[#FF6B35] text-white px-3 py-1 rounded-full text-xs font-black z-10">
                          -{p.discount}%
                        </span>
                      )}

                      <img
                        className="w-full h-full object-contain p-3 group-hover:scale-110 transition duration-500"
                        src={p.images?.[0]}
                        alt={p.name}
                      />
                    </div>

                    <div className="p-4">
                      <h3 className="font-black text-sm text-[#111827] line-clamp-2">
                        {p.name}
                      </h3>
                      <p className="font-black text-[#FF6B35] mt-2">
                        ${Number(p.price || 0).toFixed(2)}
                      </p>
                      <Ratings ratings={p.rating} />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </section>

        {/* Related Products */}
        <section className="mt-14">
          <div className="flex justify-between items-end mb-7">
            <div>
              <p className="text-sm uppercase tracking-[4px] font-black text-[#FF6B35]">
                You May Also Like
              </p>
              <h2 className="text-4xl sm:text-3xl font-black text-[#111827] mt-2">
                Related Products
              </h2>
            </div>
          </div>

          <Swiper
            slidesPerView="auto"
            breakpoints={{
              1280: { slidesPerView: 4 },
              900: { slidesPerView: 3 },
              565: { slidesPerView: 2 }
            }}
            spaceBetween={25}
            loop
            pagination={{
              clickable: true,
              el: '.custom_bullet'
            }}
            modules={[Pagination]}
            className="mySwiper"
          >
            {relatedProducts.map((p, i) => (
              <SwiperSlide key={i}>
                <Link
                  to={`/product/details/${p.slug}`}
                  className="group bg-white rounded-[28px] border border-slate-100 overflow-hidden block hover:shadow-[0_25px_70px_rgba(15,23,42,0.10)] transition"
                >
                  <div className="relative h-[300px] bg-[#F8FAFC]">
                    {p.discount !== 0 && (
                      <span className="absolute top-4 left-4 bg-[#FF6B35] text-white px-3 py-1.5 rounded-full text-xs font-black z-10">
                        -{p.discount}%
                      </span>
                    )}

                    <img
                      className="w-full h-full object-contain p-6 group-hover:scale-110 transition duration-700"
                      src={p.images?.[0]}
                      alt={p.name}
                    />
                  </div>

                  <div className="p-5">
                    <h2 className="text-[#111827] text-lg font-black line-clamp-2">
                      {p.name}
                    </h2>

                    <div className="flex justify-between items-center mt-4">
                      <span className="text-[#FF6B35] text-2xl font-black">
                        ${Number(p.price || 0).toFixed(2)}
                      </span>
                      <Ratings ratings={p.rating} />
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="w-full flex justify-center items-center py-10">
            <div className="custom_bullet justify-center gap-3 !w-auto"></div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Details