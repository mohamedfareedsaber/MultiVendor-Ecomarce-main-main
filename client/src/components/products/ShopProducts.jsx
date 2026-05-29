import React, { useEffect } from 'react'
import { AiFillHeart, AiOutlineShoppingCart } from 'react-icons/ai'
import { Link, useNavigate } from 'react-router-dom'
import { FaEye } from 'react-icons/fa'
import Ratings from '../Ratings'
import toast from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux'
import {
  add_to_card,
  messageClear,
  add_to_wishlist
} from '../../store/reducers/cardReducer'

const ShopProducts = ({ styles, products = [] }) => {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const { userInfo } = useSelector(state => state.auth)
  const { successMessage, errorMessage } = useSelector(state => state.card)

  const add_card = id => {
    if (!userInfo) return navigate('/login')

    dispatch(add_to_card({
      userId: userInfo.id,
      quantity: 1,
      productId: id
    }))
  }

  const add_wishlist = pro => {
    if (!userInfo) return navigate('/login')

    dispatch(add_to_wishlist({
      userId: userInfo.id,
      productId: pro._id,
      name: pro.name,
      price: pro.price,
      image: pro.images?.[0],
      discount: pro.discount,
      rating: pro.rating,
      slug: pro.slug
    }))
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
  }, [errorMessage, successMessage, dispatch])

  return (
    <div
      className={`w-full grid gap-6 ${
        styles === 'grid'
          ? 'grid-cols-4 xl:grid-cols-3 md:grid-cols-2 sm:grid-cols-1'
          : 'grid-cols-1'
      }`}
    >
      {products.map((p, i) => {
        const price = Number(p.price || 0)
        const discount = Number(p.discount || 0)
        const finalPrice = discount > 0 ? price - price * discount / 100 : price

        return (
          <div
            key={p._id || i}
            className={`group bg-white border border-slate-100 rounded-[28px] overflow-hidden hover:shadow-[0_25px_70px_rgba(15,23,42,0.12)] hover:-translate-y-2 transition-all duration-500 ${
              styles === 'grid'
                ? 'flex flex-col'
                : 'flex md:flex-col'
            }`}
          >
            <div
              className={`relative bg-[#F4F6FA] overflow-hidden ${
                styles === 'grid'
                  ? 'h-[300px] w-full'
                  : 'w-[330px] md:w-full h-[260px]'
              }`}
            >
              {discount > 0 && (
                <span className="absolute top-4 left-4 z-10 bg-[#FF6B35] text-white px-3 py-1.5 rounded-full text-xs font-black">
                  -{discount}%
                </span>
              )}

              <img
                className="w-full h-full object-contain p-7 group-hover:scale-110 transition duration-700"
                src={p.images?.[0]}
                alt={p.name}
              />

              <div className="absolute inset-x-0 bottom-5 flex justify-center gap-3 translate-y-14 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <button
                  onClick={() => add_wishlist(p)}
                  className="w-11 h-11 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-[#FF6B35] hover:text-white transition"
                >
                  <AiFillHeart />
                </button>

                <Link
                  to={`/product/details/${p.slug}`}
                  className="w-11 h-11 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-[#111827] hover:text-white transition"
                >
                  <FaEye />
                </Link>

                <button
                  onClick={() => add_card(p._id)}
                  className="w-11 h-11 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-[#16A34A] hover:text-white transition"
                >
                  <AiOutlineShoppingCart />
                </button>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-[3px] text-slate-400 font-bold">
                  {p.brand || 'Premium'}
                </p>

                <Link to={`/product/details/${p.slug}`}>
                  <h2 className="mt-2 text-lg font-black text-[#111827] line-clamp-2 hover:text-[#FF6B35] transition">
                    {p.name}
                  </h2>
                </Link>

                <div className="mt-3 flex items-center gap-2">
                  <Ratings ratings={p.rating} />
                  <span className="text-xs text-slate-400">({p.rating || 0})</span>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between">
                <div>
                  <p className="text-2xl font-black text-[#111827]">
                    ${finalPrice.toFixed(2)}
                  </p>

                  {discount > 0 && (
                    <p className="text-sm text-slate-400 line-through">
                      ${price.toFixed(2)}
                    </p>
                  )}
                </div>

                <button
                  onClick={() => add_card(p._id)}
                  className="px-5 py-2.5 rounded-full bg-[#111827] text-white font-bold hover:bg-[#FF6B35] transition"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default ShopProducts