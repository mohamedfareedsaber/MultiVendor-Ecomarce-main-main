import React from 'react'
import { AiFillStar } from 'react-icons/ai'
import { CiStar } from 'react-icons/ci'

const RatingTemp = ({ rating = 0 }) => {
  const value = Number(rating) || 0

  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(star => (
        <span
          key={star}
          className={value >= star ? 'text-[#F59E0B]' : 'text-slate-300'}
        >
          {value >= star ? <AiFillStar /> : <CiStar />}
        </span>
      ))}
    </div>
  )
}

export default RatingTemp