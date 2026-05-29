import React from 'react'
import Carousel from 'react-multi-carousel'
import 'react-multi-carousel/lib/styles.css'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { FiArrowUpRight } from 'react-icons/fi'

const Categorys = () => {
  const { categorys = [] } = useSelector(state => state.home)

  const responsive = {
    superLargeDesktop: { breakpoint: { max: 4000, min: 3000 }, items: 6 },
    desktop: { breakpoint: { max: 3000, min: 1200 }, items: 6 },
    laptop: { breakpoint: { max: 1200, min: 991 }, items: 5 },
    tablet: { breakpoint: { max: 991, min: 640 }, items: 3 },
    mobile: { breakpoint: { max: 640, min: 0 }, items: 2 }
  }

  return (
    <div className="w-full">
      <Carousel
        infinite
        arrows
        responsive={responsive}
        transitionDuration={500}
        itemClass="px-2"
      >
        {categorys.map((c, i) => (
          <Link
            key={i}
            to={`/products?category=${c.name}`}
            className="group block rounded-[28px] bg-[#F7F8FA] border border-slate-100 overflow-hidden hover:shadow-[0_25px_70px_rgba(15,23,42,0.10)] transition-all duration-500"
          >
            <div className="relative h-[230px] flex items-center justify-center p-6 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white to-[#EEF2FF]" />

              <img
                src={c.image}
                alt={c.name}
                className="relative z-10 w-[75%] h-[75%] object-contain group-hover:scale-110 transition duration-700"
              />

              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition">
                <FiArrowUpRight />
              </div>
            </div>

            <div className="p-5 bg-white">
              <h3 className="font-black text-[#111827] text-lg line-clamp-1">
                {c.name}
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Explore collection
              </p>
            </div>
          </Link>
        ))}
      </Carousel>
    </div>
  )
}

export default Categorys