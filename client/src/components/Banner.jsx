import React, { useEffect } from 'react'
import Carousel from 'react-multi-carousel'
import 'react-multi-carousel/lib/styles.css'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { FiArrowRight } from 'react-icons/fi'
import { get_banners } from '../store/reducers/homeReducer'

const Banner = () => {
  const dispatch = useDispatch()

  const { banners = [] } = useSelector(state => state.home)

  const responsive = {
    desktop: {
      breakpoint: { max: 4000, min: 0 },
      items: 1
    }
  }

  useEffect(() => {
    dispatch(get_banners())
  }, [dispatch])

  return (
    <div className="w-full">
      <Carousel
        autoPlay={true}
        infinite={true}
        arrows={false}
        showDots={true}
        responsive={responsive}
        autoPlaySpeed={4000}
        transitionDuration={900}
        swipeable={true}
        draggable={true}
        pauseOnHover={false}
        keyBoardControl={true}
      >
        {banners.map((b, i) => (
          <Link
            key={i}
            to={`/product/details/${b.link}`}
            className="relative block h-[420px] md:h-[340px] sm:h-[280px] overflow-hidden rounded-[32px] group bg-[#0B1020]"
          >
            {/* IMAGE */}
            <img
              src={b.banner}
              alt="banner"
              className="w-full h-full object-cover group-hover:scale-110 transition duration-[4000ms]"
            />

            {/* DARK OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/10" />

            {/* LIGHT EFFECT */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#FF6B3530,transparent_30%)]" />

            {/* CONTENT */}
            <div className="absolute left-10 sm:left-5 top-1/2 -translate-y-1/2 max-w-[560px] text-white z-10">

              {/* BADGE */}
              <span className="inline-flex px-4 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-xl text-xs uppercase tracking-[3px] font-black">
                {b?.subtitle || 'Premium Collection'}
              </span>

              {/* TITLE */}
              <h2 className="mt-5 text-5xl md:text-4xl sm:text-3xl font-black leading-[1.05] tracking-tight">
                {b?.title || 'Modern shopping experience for premium customers.'}
              </h2>

              {/* DESCRIPTION */}
              <p className="mt-4 text-white/70 leading-7 md:text-sm">
                {b?.description ||
                  'Clean UI, luxury layouts, smooth shopping flow and better product presentation.'}
              </p>

              {/* BUTTONS */}
              <div className="flex gap-4 mt-7 sm:flex-col sm:items-start">

                <span className="inline-flex items-center gap-2 bg-[#FF6B35] hover:bg-white hover:text-[#111827] transition px-7 py-3 rounded-full font-black">
                  {b?.buttonText || 'Shop Now'}
                  <FiArrowRight />
                </span>

                <span className="inline-flex items-center px-6 py-3 rounded-full bg-white/10 border border-white/10 backdrop-blur-xl font-bold">
                  {b?.tag || 'New Arrivals'}
                </span>

              </div>
            </div>

            {/* FLOATING OFFER CARD */}
            <div className="absolute right-7 bottom-7 sm:hidden bg-white/90 backdrop-blur-xl rounded-[24px] px-5 py-4 shadow-2xl">
              <p className="text-xs uppercase tracking-[2px] text-slate-400 font-black">
                Special Offer
              </p>

              <h3 className="text-3xl font-black text-[#111827] mt-1">
                {b?.offer || '50% OFF'}
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                Limited time deal
              </p>
            </div>
          </Link>
        ))}
      </Carousel>
    </div>
  )
}

export default Banner