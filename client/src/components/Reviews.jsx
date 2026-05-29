import React, { useState, useEffect } from 'react'
import Ratings from './Ratings'
import RatingTemp from './RatingTemp'
import Pagination from './Pagination'
import { AiFillStar } from 'react-icons/ai'
import RatingReact from 'react-rating'
import { CiStar } from 'react-icons/ci'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import {
  customer_review,
  messageClear,
  get_reviews,
  get_product
} from '../store/reducers/homeReducer'
import toast from 'react-hot-toast'

const Reviews = ({ product }) => {
  const dispatch = useDispatch()

  const { userInfo } = useSelector(state => state.auth)
  const {
    successMessage,
    reviews = [],
    totalReview = 0,
    rating_review = []
  } = useSelector(state => state.home)

  const [pageNumber, setPageNumber] = useState(1)
  const [perPage] = useState(10)
  const [rat, setRat] = useState('')
  const [re, setRe] = useState('')

  const safeTotalReview = totalReview || 0
  const productRating = Number(product?.rating || 0)

  const review_submit = e => {
    e.preventDefault()

    if (!rat) {
      toast.error('Please select a rating')
      return
    }

    dispatch(customer_review({
      name: userInfo.name,
      review: re,
      rating: rat,
      productId: product._id
    }))
  }

  useEffect(() => {
    if (successMessage) {
      toast.success(successMessage)

      dispatch(get_reviews({
        productId: product._id,
        pageNumber
      }))

      dispatch(get_product(product.slug))

      setRat('')
      setRe('')
      dispatch(messageClear())
    }
  }, [successMessage, dispatch, product, pageNumber])

  useEffect(() => {
    if (product?._id) {
      dispatch(get_reviews({
        productId: product._id,
        pageNumber
      }))
    }
  }, [dispatch, pageNumber, product?._id])

  const getRatingCount = rating => {
    const found = rating_review.find(item => Number(item.rating) === rating)
    return found?.sum || 0
  }

  const RatingBar = ({ rating }) => {
    const count = getRatingCount(rating)
    const percent = safeTotalReview > 0 ? Math.floor((count * 100) / safeTotalReview) : 0

    return (
      <div className="flex items-center gap-4">
        <div className="w-[105px] flex text-lg">
          <RatingTemp rating={rating} />
        </div>

        <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
          <div
            style={{ width: `${percent}%` }}
            className="h-full bg-[#F59E0B] rounded-full transition-all duration-500"
          />
        </div>

        <span className="w-10 text-right text-sm font-bold text-slate-500">
          {count}
        </span>
      </div>
    )
  }

  return (
    <div className="mt-10">
      <div className="grid grid-cols-12 gap-7 md:grid-cols-1">
        {/* Rating Summary */}
        <div className="col-span-4 bg-white rounded-[30px] border border-slate-100 p-7 shadow-sm">
          <p className="text-sm uppercase tracking-[4px] font-black text-[#FF6B35]">
            Customer Rating
          </p>

          <div className="mt-6 flex items-end gap-2">
            <span className="text-7xl font-black text-[#111827]">
              {productRating.toFixed(1)}
            </span>
            <span className="text-2xl font-black text-slate-400 mb-2">
              /5
            </span>
          </div>

          <div className="mt-4 flex text-3xl">
            <Ratings ratings={productRating} size="text-3xl" />
          </div>

          <p className="mt-4 text-slate-500">
            Based on <span className="font-black text-[#111827]">{safeTotalReview}</span> reviews
          </p>
        </div>

        {/* Rating Breakdown */}
        <div className="col-span-8 bg-white rounded-[30px] border border-slate-100 p-7 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <p className="text-sm uppercase tracking-[4px] font-black text-[#FF6B35]">
                Breakdown
              </p>
              <h2 className="text-2xl font-black text-[#111827] mt-2">
                Rating details
              </h2>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {[5, 4, 3, 2, 1].map(rating => (
              <RatingBar key={rating} rating={rating} />
            ))}
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="mt-10 bg-white rounded-[30px] border border-slate-100 p-7 shadow-sm">
        <div className="flex justify-between items-center mb-8 md:flex-col md:items-start gap-3">
          <div>
            <p className="text-sm uppercase tracking-[4px] font-black text-[#FF6B35]">
              Reviews
            </p>
            <h2 className="text-3xl font-black text-[#111827] mt-2">
              Product Reviews ({safeTotalReview})
            </h2>
          </div>
        </div>

        {reviews.length > 0 ? (
          <div className="flex flex-col gap-5">
            {reviews.map((r, i) => (
              <div
                key={i}
                className="rounded-[24px] bg-[#F8FAFC] border border-slate-100 p-6"
              >
                <div className="flex justify-between items-start gap-4 md:flex-col">
                  <div>
                    <div className="flex text-xl">
                      <RatingTemp rating={r.rating} />
                    </div>

                    <h3 className="mt-3 font-black text-[#111827]">
                      {r.name}
                    </h3>
                  </div>

                  <span className="text-sm text-slate-400 font-semibold">
                    {r.date}
                  </span>
                </div>

                <p className="mt-4 text-slate-600 leading-7">
                  {r.review}
                </p>
              </div>
            ))}

            <div className="flex justify-end pt-4">
              {safeTotalReview > perPage && (
                <Pagination
                  pageNumber={pageNumber}
                  setPageNumber={setPageNumber}
                  totalItem={safeTotalReview}
                  parPage={perPage}
                  showItem={5}
                />
              )}
            </div>
          </div>
        ) : (
          <div className="rounded-[24px] bg-[#F8FAFC] border border-dashed border-slate-200 p-10 text-center">
            <h3 className="text-2xl font-black text-[#111827]">
              No reviews yet
            </h3>
            <p className="text-slate-500 mt-2">
              Be the first customer to review this product.
            </p>
          </div>
        )}
      </div>

      {/* Add Review */}
      <div className="mt-10 bg-white rounded-[30px] border border-slate-100 p-7 shadow-sm">
        <p className="text-sm uppercase tracking-[4px] font-black text-[#FF6B35]">
          Add Review
        </p>

        <h2 className="text-3xl font-black text-[#111827] mt-2">
          Share your experience
        </h2>

        {userInfo ? (
          <form onSubmit={review_submit} className="mt-7">
            <div className="mb-5">
              <label className="block mb-3 font-black text-[#111827]">
                Your rating
              </label>

              <RatingReact
                onChange={e => setRat(e)}
                initialRating={rat}
                emptySymbol={
                  <span className="text-slate-300 text-4xl mr-1">
                    <CiStar />
                  </span>
                }
                fullSymbol={
                  <span className="text-[#F59E0B] text-4xl mr-1">
                    <AiFillStar />
                  </span>
                }
              />
            </div>

            <div>
              <label className="block mb-3 font-black text-[#111827]">
                Your review
              </label>

              <textarea
                value={re}
                required
                onChange={e => setRe(e.target.value)}
                className="w-full min-h-[150px] rounded-[24px] border border-slate-200 bg-[#F8FAFC] outline-none p-5 text-slate-700 focus:border-[#FF6B35] transition"
                placeholder="Write your review here..."
              />
            </div>

            <button className="mt-5 px-8 py-4 rounded-full bg-[#111827] text-white font-black hover:bg-[#FF6B35] transition">
              Submit Review
            </button>
          </form>
        ) : (
          <div className="mt-7 rounded-[24px] bg-[#F8FAFC] border border-slate-100 p-7 flex justify-between items-center gap-4 md:flex-col md:items-start">
            <div>
              <h3 className="font-black text-xl text-[#111827]">
                Login required
              </h3>
              <p className="text-slate-500 mt-1">
                Please login first to add your review.
              </p>
            </div>

            <Link
              className="px-7 py-3 rounded-full bg-[#FF6B35] text-white font-black"
              to="/login"
            >
              Login
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default Reviews