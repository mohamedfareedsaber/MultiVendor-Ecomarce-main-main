import React, { useEffect, useState } from 'react'
import { GrMail } from 'react-icons/gr'
import { IoIosCall } from 'react-icons/io'
import { MdOutlineKeyboardArrowDown } from 'react-icons/md'

import {
  FaInstagram,
  FaLinkedinIn,
  FaUser,
  FaLock,
  FaList,
  FaTimes
} from 'react-icons/fa'

import {
  AiOutlineTwitter,
  AiFillGithub,
  AiFillHeart,
  AiFillShopping
} from 'react-icons/ai'

import { FiCpu, FiSearch } from 'react-icons/fi'

import { Link, useLocation, useNavigate } from 'react-router-dom'

import { useSelector, useDispatch } from 'react-redux'

import {
  get_card_products,
  get_wishlist_products
} from '../store/reducers/cardReducer'

import { useTranslation } from 'react-i18next'

const Headers = () => {
  const { t, i18n } = useTranslation()

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const { categorys = [] } = useSelector(state => state.home)
  const { userInfo } = useSelector(state => state.auth)

  const { card_product_count, wishlist_count } = useSelector(
    state => state.card
  )

  const [showSidebar, setShowSidebar] = useState(false)
  const [categoryShow, setCategoryShow] = useState(false)
  const [showLang, setShowLang] = useState(false)

  const [searchValue, setSearchValue] = useState('')
  const [category, setCategory] = useState('')

  const changeLanguage = lang => {
    i18n.changeLanguage(lang)
  }

  const search = () => {
    navigate(`/products/search?category=${category}&&value=${searchValue}`)
  }

  const redirect_card_page = () => {
    navigate(userInfo ? '/card' : '/login')
  }

  useEffect(() => {
    if (userInfo) {
      dispatch(get_card_products(userInfo.id))
      dispatch(get_wishlist_products(userInfo.id))
    }
  }, [userInfo, dispatch])

  const activeClass = path =>
    pathname === path
      ? 'text-[#FF6B35]'
      : 'text-[#111827] hover:text-[#FF6B35]'

  return (
    <header className='w-full bg-white sticky top-0 z-[999] shadow-[0_8px_30px_rgba(15,23,42,0.06)]'>
      {/* Top Bar */}
      <div className='bg-[#0B1020] text-white md-lg:hidden'>
        <div className='max-w-[1500px] mx-auto px-16 md-lg:px-10 sm:px-5 h-[44px] flex justify-between items-center text-sm'>
          <div className='flex items-center gap-6 text-white/70'>
            <span className='flex items-center gap-2'>
              <GrMail />
              mohamedfareedsaber.2008@gmail.com
            </span>

            <span className='text-white/40'>|</span>

            <span>{t('Ecommerce')}</span>
          </div>

          <div className='flex items-center gap-8'>
            {/* Social */}
            <div className='flex gap-4 text-white/70'>
              <a
                target='_blank'
                rel='noreferrer'
                href='https://www.instagram.com/eng.mohamedfareed/'
                className='hover:text-[#FF6B35] transition'
              >
                <FaInstagram />
              </a>

              <a
                target='_blank'
                rel='noreferrer'
                href='https://x.com/MohamedFar41771'
                className='hover:text-[#FF6B35] transition'
              >
                <AiOutlineTwitter />
              </a>

              <a
                target='_blank'
                rel='noreferrer'
                href='https://www.linkedin.com/in/eng-mohamedfareed/'
                className='hover:text-[#FF6B35] transition'
              >
                <FaLinkedinIn />
              </a>

              <a
                target='_blank'
                rel='noreferrer'
                href='https://github.com/mohamedfareedsaber'
                className='hover:text-[#FF6B35] transition'
              >
                <AiFillGithub />
              </a>
            </div>

            {/* Language */}
            <div className='relative'>
              <button
                onClick={() => setShowLang(!showLang)}
                className='cursor-pointer flex items-center gap-1 text-white/80'
              >
                <span>Language</span>
                <MdOutlineKeyboardArrowDown />
              </button>

              <ul
                className={`absolute right-0 top-10 bg-white text-[#111827] rounded-2xl shadow-xl p-2 w-[110px] transition-all duration-300 z-50 ${
                  showLang
                    ? 'visible opacity-100 translate-y-0'
                    : 'invisible opacity-0 -translate-y-2'
                }`}
              >
                <li>
                  <button
                    onClick={() => {
                      changeLanguage('ar')
                      setShowLang(false)
                    }}
                    className='w-full text-left px-3 py-2 rounded-xl hover:bg-slate-100'
                  >
                    AR
                  </button>
                </li>

                <li>
                  <button
                    onClick={() => {
                      changeLanguage('en')
                      setShowLang(false)
                    }}
                    className='w-full text-left px-3 py-2 rounded-xl hover:bg-slate-100'
                  >
                    EN
                  </button>
                </li>
              </ul>
            </div>

            {userInfo ? (
              <Link
                to='/dashboard'
                className='flex items-center gap-2 text-white/80 hover:text-white'
              >
                <FaUser /> {userInfo.name}
              </Link>
            ) : (
              <Link
                to='/login'
                className='flex items-center gap-2 text-white/80 hover:text-white'
              >
                <FaLock /> {t('Login')}
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className='max-w-[1500px] mx-auto px-16 md-lg:px-10 sm:px-5'>
        <div className='h-[86px] flex items-center justify-between gap-6'>
          <Link to='/' className='flex items-center'>
            <img
              src='/images/mf-logo.png'
              className='w-[120px] h-[58px] object-contain rounded-xl'
              alt='logo'
            />
          </Link>

          <nav className='md-lg:hidden'>
            <ul className='flex items-center gap-8 text-sm font-black uppercase tracking-wide'>
              <li>
                <Link
                  to='/'
                  className={`transition ${activeClass('/')}`}
                >
                  {t('Home')}
                </Link>
              </li>

              <li>
                <Link
                  to='/shops'
                  className={`transition ${activeClass('/shops')}`}
                >
                  {t('Shop')}
                </Link>
              </li>

              <li>
                <Link
                  to='/ai'
                  className={`transition flex items-center gap-2 ${
                    pathname === '/ai'
                      ? 'text-[#FF6B35]'
                      : 'text-[#111827] hover:text-[#FF6B35]'
                  }`}
                >
                  <FiCpu />
                  AI
                </Link>
              </li>
            </ul>
          </nav>

          {/* Search */}
          <div className='flex-1 max-w-[560px] md-lg:hidden'>
            <div className='h-[50px] rounded-full bg-[#F5F7FB] border border-slate-100 flex items-center overflow-hidden'>
              <select
                onChange={e => setCategory(e.target.value)}
                className='h-full w-[165px] bg-transparent px-4 outline-none text-sm font-semibold text-slate-600 border-r'
              >
                <option value=''>{t('Category')}</option>

                {categorys.map((c, i) => (
                  <option key={i} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>

              <input
                className='flex-1 h-full bg-transparent px-4 outline-none text-sm text-slate-600'
                onChange={e => setSearchValue(e.target.value)}
                type='text'
                placeholder={t('what do you need?')}
              />

              <button
                onClick={search}
                className='h-full px-6 bg-[#FF6B35] text-white font-black flex items-center gap-2'
              >
                <FiSearch /> {t('Search')}
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className='flex items-center gap-4'>
            <Link
              to='/ai'
              className='hidden sm:flex items-center gap-2 h-[46px] px-5 rounded-full bg-[#0B1020] text-white font-black text-sm hover:bg-[#FF6B35] transition shadow-lg shadow-slate-900/10'
            >
              <FiCpu />
              AI
            </Link>

            <button
              onClick={() =>
                navigate(
                  userInfo ? '/dashboard/my-wishlist' : '/login'
                )
              }
              className='relative w-[46px] h-[46px] rounded-full bg-[#F5F7FB] flex items-center justify-center hover:bg-[#FFEDE7] transition'
            >
              <AiFillHeart className='text-xl text-[#FF6B35]' />

              {wishlist_count !== 0 && (
                <span className='absolute -top-1 -right-1 w-[21px] h-[21px] rounded-full bg-[#111827] text-white text-xs flex items-center justify-center'>
                  {wishlist_count}
                </span>
              )}
            </button>

            <button
              onClick={redirect_card_page}
              className='relative w-[46px] h-[46px] rounded-full bg-[#F5F7FB] flex items-center justify-center hover:bg-[#EAFBF0] transition'
            >
              <AiFillShopping className='text-xl text-[#16A34A]' />

              {card_product_count !== 0 && (
                <span className='absolute -top-1 -right-1 w-[21px] h-[21px] rounded-full bg-[#111827] text-white text-xs flex items-center justify-center'>
                  {card_product_count}
                </span>
              )}
            </button>

            <Link
              to='/ai'
              className='hidden md-lg:flex w-[46px] h-[46px] rounded-full bg-[#FF6B35] text-white items-center justify-center'
            >
              <FiCpu />
            </Link>

            <button
              onClick={() => setShowSidebar(true)}
              className='hidden md-lg:flex w-[46px] h-[46px] rounded-full bg-[#111827] text-white items-center justify-center'
            >
              <FaList />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Headers