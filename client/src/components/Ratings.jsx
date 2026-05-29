import React from 'react'
import { FaStar, FaStarHalfAlt } from 'react-icons/fa'
import { CiStar } from 'react-icons/ci'

const Ratings = ({ ratings = 0, size = 'text-base' }) => {
  const value = Number(ratings) || 0

  return (
    <div className={`flex items-center gap-0.5 ${size}`}>
      {[1, 2, 3, 4, 5].map(star => {
        if (value >= star) {
          return (
            <span key={star} className="text-[#F59E0B]">
              <FaStar />
            </span>
          )
        }

        if (value >= star - 0.5) {
          return (
            <span key={star} className="text-[#F59E0B]">
              <FaStarHalfAlt />
            </span>
          )
        }

        return (
          <span key={star} className="text-slate-300">
            <CiStar />
          </span>
        )
      })}
    </div>
  )
}

export default Ratings