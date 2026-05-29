import React, { useEffect } from 'react'
import Ratings from '../Ratings'
import { AiFillHeart, AiOutlineShoppingCart } from 'react-icons/ai'
import { FaEye } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import {
  get_wishlist_products,
  remove_wishlist,
  messageClear,
  add_to_card
} from '../../store/reducers/cardReducer'
import toast from 'react-hot-toast'

const Wishlist = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { userInfo } = useSelector(state => state.auth)
  const { wishlist = [], successMessage } = useSelector(state => state.card)

  useEffect(() => {
    if (userInfo?.id) {
      dispatch(get_wishlist_products(userInfo.id))
    }
  }, [dispatch, userInfo?.id])

  useEffect(() => {
    if (successMessage) {
      toast.success(successMessage)
      dispatch(messageClear())
    }
  }, [successMessage, dispatch])

  const addCard = product => {
    if (!userInfo) return navigate('/login')

    dispatch(add_to_card({
      userId: userInfo.id,
      quantity: 1,
      productId: product.productId || product._id
    }))
  }

  if (!wishlist.length) {
    return (
      <div className="bg-white rounded-[30px] border border-slate-100 p-12 text-center">
        <h2 className="text-3xl font-black text-[#111827]">
          Your wishlist is empty
        </h2>
        <p className="text-slate-500 mt-2">
          Save your favorite products and find them here anytime.
        </p>
        <Link
          to="/shops"
          className="inline-flex mt-6 px-8 py-4 rounded-full bg-[#111827] text-white font-black hover:bg-[#FF6B35] transition"
        >
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="w-full">
      <div className="flex justify-between items-end mb-7 md:flex-col md:items-start gap-3">
        <div>
          <p className="text-sm uppercase tracking-[4px] font-black text-[#FF6B35]">
            Saved Items
          </p>
          <h2 className="text-3xl font-black text-[#111827]">
            My Wishlist
          </h2>
        </div>

        <span className="px-4 py-2 rounded-full bg-[#FFF0EA] text-[#FF6B35] font-black text-sm">
          {wishlist.length} items
        </span>
      </div>

      <div className="grid grid-cols-4 xl:grid-cols-3 md-lg:grid-cols-2 sm:grid-cols-1 gap-7">
        {wishlist.map((p, i) => {
          const price = Number(p.price || 0)
          const discount = Number(p.discount || 0)
          const finalPrice = discount > 0 ? price - price * discount / 100 : price

          return (
            <div
              key={p._id || i}
              className="group bg-white rounded-[28px] overflow-hidden border border-slate-100 hover:shadow-[0_30px_90px_rgba(15,23,42,0.12)] hover:-translate-y-2 transition-all duration-500"
            >
              <div className="relative h-[300px] bg-[#F4F6FA] overflow-hidden">
                {discount !== 0 && (
                  <span className="absolute top-4 left-4 z-10 bg-[#FF6B35] text-white px-3 py-1.5 rounded-full text-xs font-black">
                    -{discount}%
                  </span>
                )}

                <img
                  className="w-full h-full object-contain p-7 group-hover:scale-110 transition duration-700"
                  src={p.image}
                  alt={p.name}
                />

                <div className="absolute inset-x-0 bottom-5 flex justify-center gap-3 translate-y-14 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <button
                    onClick={() => dispatch(remove_wishlist(p._id))}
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
                    onClick={() => addCard(p)}
                    className="w-11 h-11 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-[#16A34A] hover:text-white transition"
                  >
                    <AiOutlineShoppingCart />
                  </button>
                </div>
              </div>

              <div className="p-5">
                <Link to={`/product/details/${p.slug}`}>
                  <h3 className="text-lg font-black text-[#111827] line-clamp-2 min-h-[56px] hover:text-[#FF6B35] transition">
                    {p.name}
                  </h3>
                </Link>

                <div className="flex items-center gap-2 mt-3">
                  <Ratings ratings={p.rating} />
                  <span className="text-xs text-slate-400">({p.rating || 0})</span>
                </div>

                <div className="mt-5 flex justify-between items-end">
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
                    onClick={() => addCard(p)}
                    className="px-4 py-2 rounded-full bg-[#111827] text-white text-sm font-bold hover:bg-[#FF6B35] transition"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Wishlist