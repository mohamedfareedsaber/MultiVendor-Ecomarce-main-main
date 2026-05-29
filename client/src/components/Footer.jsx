import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaFacebookF, FaLinkedin,FaInstagram } from 'react-icons/fa'
import { AiFillGithub, AiOutlineTwitter, AiFillShopping, AiFillHeart } from 'react-icons/ai'
import { FiMail, FiMapPin, FiPhone, FiArrowRight } from 'react-icons/fi'
import { useSelector } from 'react-redux'

const Footer = () => {
  const navigate = useNavigate()
  const { card_product_count, wishlist_count } = useSelector(state => state.card)
  const { userInfo } = useSelector(state => state.auth)

  return (
    <footer className="bg-[#0B1020] text-white relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-[420px] h-[420px] rounded-full bg-[#FF6B35]/20 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-[420px] h-[420px] rounded-full bg-[#4F46E5]/20 blur-3xl" />

      <div className="relative max-w-[1500px] mx-auto px-16 md-lg:px-10 sm:px-5 pt-20 pb-10">
        <div className="grid grid-cols-12 gap-10 pb-14 border-b border-white/10">
          <div className="col-span-4 md-lg:col-span-6 sm:col-span-12">
            <img className="w-[150px] h-[70px] object-contain  rounded-2xl p-2" src="/images/newlogo.png" alt="logo" />

            <p className="text-white/60 leading-7 mt-6 max-w-sm">
              Premium ecommerce experience designed for clean shopping,
              better product discovery and trusted checkout.
            </p>

            <ul className="mt-6 flex flex-col gap-3 text-white/70">
              <li className="flex items-center gap-3">
                <FiMapPin className="text-[#FF6B35]" /> Egypt, Giza
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="text-[#FF6B35]" /> 01006874432
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="text-[#FF6B35]" /> mohamedfareedsaber.2008@gmail.com@gmail.com
              </li>
            </ul>
          </div>

          <div className="col-span-2 md-lg:col-span-3 sm:col-span-6">
            <h3 className="font-black text-lg mb-5">Company</h3>
            <ul className="flex flex-col gap-3 text-white/60">
              <li><Link className="hover:text-[#FF6B35] transition">About Us</Link></li>
              <li><Link className="hover:text-[#FF6B35] transition">Our Shop</Link></li>
              <li><Link className="hover:text-[#FF6B35] transition">Careers</Link></li>
              <li><Link className="hover:text-[#FF6B35] transition">Contact</Link></li>
            </ul>
          </div>

          <div className="col-span-2 md-lg:col-span-3 sm:col-span-6">
            <h3 className="font-black text-lg mb-5">Support</h3>
            <ul className="flex flex-col gap-3 text-white/60">
              <li><Link className="hover:text-[#FF6B35] transition">Delivery Info</Link></li>
              <li><Link className="hover:text-[#FF6B35] transition">Privacy Policy</Link></li>
              <li><Link className="hover:text-[#FF6B35] transition">Returns</Link></li>
              <li><Link className="hover:text-[#FF6B35] transition">FAQ</Link></li>
            </ul>
          </div>

          <div className="col-span-4 md-lg:col-span-12">
            <h3 className="font-black text-lg mb-5">Join Our Newsletter</h3>
            <p className="text-white/60 leading-7">
              Get email updates about our latest products and special offers.
            </p>

            <div className="mt-6 h-[56px] bg-white rounded-full overflow-hidden flex">
              <input
                placeholder="Enter your email"
                className="flex-1 h-full bg-transparent px-6 outline-none text-[#111827]"
                type="email"
              />
              <button className="h-full px-6 bg-[#FF6B35] text-white font-black flex items-center gap-2">
                Subscribe <FiArrowRight />
              </button>
            </div>

          <ul className="flex items-center gap-3 mt-6">
  <li>
    <a
      target="_blank"
      rel="noreferrer"
      href="https://www.instagram.com/eng.mohamedfareed/"
      className="w-[42px] h-[42px] rounded-full bg-white/10 hover:bg-[#FF6B35] flex items-center justify-center transition"
    >
      <FaInstagram />
    </a>
  </li>

  <li>
    <a
      target="_blank"
      rel="noreferrer"
      href="https://x.com/MohamedFar41771"
      className="w-[42px] h-[42px] rounded-full bg-white/10 hover:bg-[#FF6B35] flex items-center justify-center transition"
    >
      <AiOutlineTwitter />
    </a>
  </li>

  <li>
    <a
      target="_blank"
      rel="noreferrer"
      href="https://www.linkedin.com/in/eng-mohamedfareed/"
      className="w-[42px] h-[42px] rounded-full bg-white/10 hover:bg-[#FF6B35] flex items-center justify-center transition"
    >
      <FaLinkedin />
    </a>
  </li>

  <li>
    <a
      target="_blank"
      rel="noreferrer"
      href="https://github.com/mohamedfareedsaber"
      className="w-[42px] h-[42px] rounded-full bg-white/10 hover:bg-[#FF6B35] flex items-center justify-center transition"
    >
      <AiFillGithub />
    </a>
  </li>
</ul>
          </div>
        </div>

        <div className="pt-6 flex justify-between items-center gap-4 md:flex-col text-white/50 text-sm">
          <span>Copyright © Mohamed Fareed -{new Date().getFullYear()} - All rights reserved.</span>
          <span>Built for premium ecommerce experience.</span>
        </div>
      </div>

      {/* Mobile Floating Actions */}
      <div className="hidden fixed md-lg:block w-[56px] bottom-4 h-[122px] right-3 bg-white rounded-full p-2 shadow-2xl z-[999]">
        <div className="w-full h-full flex gap-3 flex-col justify-center items-center">
          <button
            onClick={() => navigate(userInfo ? '/card' : '/login')}
            className="relative flex justify-center items-center cursor-pointer w-[40px] h-[40px] rounded-full bg-[#F5F7FB]"
          >
            <AiFillShopping className="text-xl text-[#16A34A]" />
            {card_product_count !== 0 && (
              <span className="w-[20px] h-[20px] absolute bg-[#111827] rounded-full text-white text-xs flex justify-center items-center -top-[3px] -right-[5px]">
                {card_product_count}
              </span>
            )}
          </button>

          <button
            onClick={() => navigate(userInfo ? '/dashboard/my-wishlist' : '/login')}
            className="relative flex justify-center items-center cursor-pointer w-[40px] h-[40px] rounded-full bg-[#F5F7FB]"
          >
            <AiFillHeart className="text-xl text-[#FF6B35]" />
            {wishlist_count !== 0 && (
              <span className="w-[20px] h-[20px] absolute bg-[#111827] rounded-full text-white text-xs flex justify-center items-center -top-[3px] -right-[5px]">
                {wishlist_count}
              </span>
            )}
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer