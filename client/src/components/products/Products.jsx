import React from 'react'
import Carousel from 'react-multi-carousel'
import 'react-multi-carousel/lib/styles.css'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const Products = ({ title, products = [] }) => {
  const responsive = {
    desktop: {
      breakpoint: { max: 4000, min: 0 },
      items: 1
    }
  }

  const ButtonGroup = ({ next, previous }) => (
    <div className="flex justify-between items-center mb-5">
      <h3 className="text-xl font-black text-[#111827]">{title}</h3>

      <div className="flex gap-2">
        <button
          onClick={previous}
          className="w-9 h-9 rounded-full bg-[#F3F4F6] flex items-center justify-center hover:bg-[#111827] hover:text-white transition"
        >
          <FiChevronLeft />
        </button>

        <button
          onClick={next}
          className="w-9 h-9 rounded-full bg-[#F3F4F6] flex items-center justify-center hover:bg-[#111827] hover:text-white transition"
        >
          <FiChevronRight />
        </button>
      </div>
    </div>
  )

  return (
    <div className="w-full">
      <Carousel
        autoPlay={false}
        infinite={false}
        arrows={false}
        responsive={responsive}
        transitionDuration={500}
        renderButtonGroupOutside
        customButtonGroup={<ButtonGroup />}
      >
        {products.map((group, i) => (
          <div key={i} className="flex flex-col gap-4">
            {group.map((pl, j) => (
              <Link
                key={pl._id || j}
                to={`/product/details/${pl.slug}`}
                className="group flex items-center gap-4 p-3 rounded-2xl bg-white border border-slate-100 hover:shadow-lg transition"
              >
                <div className="w-[90px] h-[90px] rounded-2xl bg-[#F4F6FA] overflow-hidden flex-shrink-0">
                  <img
                    className="w-full h-full object-contain p-2 group-hover:scale-110 transition duration-500"
                    src={pl.images?.[0]}
                    alt={pl.name}
                  />
                </div>

                <div>
                  <h4 className="text-sm font-bold text-[#111827] line-clamp-2 group-hover:text-[#FF6B35] transition">
                    {pl.name}
                  </h4>

                  <p className="mt-2 text-lg font-black text-[#111827]">
                    ${Number(pl.price || 0).toFixed(2)}
                  </p>

                  {pl.discount > 0 && (
                    <span className="inline-block mt-1 text-xs font-bold text-[#FF6B35]">
                      Save {pl.discount}%
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        ))}
      </Carousel>
    </div>
  )
}

export default Products