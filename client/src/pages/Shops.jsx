import React, { useEffect, useState } from 'react'
import { Range } from 'react-range'
import Headers from '../components/Headers'
import Footer from '../components/Footer'
import Products from '../components/products/Products'
import { AiFillStar } from 'react-icons/ai'
import { CiStar } from 'react-icons/ci'
import { BsFillGridFill } from 'react-icons/bs'
import { FaThList } from 'react-icons/fa'
import { FiFilter, FiShoppingBag, FiRefreshCcw } from 'react-icons/fi'
import ShopProducts from '../components/products/ShopProducts'
import Pagination from '../components/Pagination'
import { price_range_product, query_products } from '../store/reducers/homeReducer'
import { useDispatch, useSelector } from 'react-redux'

const Shops = () => {
  const dispatch = useDispatch()

  const {
    products = [],
    totalProduct = 0,
    latest_product = [],
    categorys = [],
    priceRange = { low: 0, high: 100 },
    parPage = 12
  } = useSelector(state => state.home)

  const [pageNumber, setPageNumber] = useState(1)
  const [styles, setStyles] = useState('grid')
  const [filter, setFilter] = useState(true)
  const [category, setCategory] = useState('')
  const [state, setState] = useState({ values: [0, 100] })
  const [rating, setRatingQ] = useState('')
  const [sortPrice, setSortPrice] = useState('')
  const [rangeData, setRangeData] = useState(null)

  useEffect(() => {
    dispatch(price_range_product())
  }, [dispatch])

  useEffect(() => {
    const low = Number(priceRange.low || 0)
    const high = Number(priceRange.high || 100)
    const fixedHigh = low === high ? high + 100 : high

    setRangeData({ low, high: fixedHigh })
    setState({ values: [low, fixedHigh] })
  }, [priceRange])

  useEffect(() => {
    dispatch(query_products({
      low: state.values[0],
      high: state.values[1],
      category,
      rating,
      sortPrice,
      pageNumber
    }))
  }, [dispatch, state.values, category, rating, sortPrice, pageNumber])

  const resetFilters = () => {
    setCategory('')
    setRatingQ('')
    setSortPrice('')
    setPageNumber(1)

    if (rangeData) {
      setState({ values: [rangeData.low, rangeData.high] })
    }
  }

  const RatingOption = ({ value }) => (
    <button
      onClick={() => {
        setRatingQ(value)
        setPageNumber(1)
      }}
      className={`flex items-center gap-1 text-xl p-3 rounded-2xl transition ${
        rating === value
          ? 'bg-[#FFF0EA] text-[#FF6B35]'
          : 'text-[#F59E0B] hover:bg-[#F8FAFC]'
      }`}
    >
      {[1, 2, 3, 4, 5].map(star =>
        star <= value ? <AiFillStar key={star} /> : <CiStar key={star} />
      )}
    </button>
  )

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Headers />

      <div className="max-w-[1500px] mx-auto px-16 md-lg:px-10 sm:px-5 pt-8">
        <section className="relative overflow-hidden rounded-[40px] bg-[#0B1020] min-h-[300px] flex items-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,#FF6B3540,transparent_30%),radial-gradient(circle_at_90%_10%,#4F46E540,transparent_28%)]" />
          <div
            className="absolute inset-0 opacity-20 bg-cover bg-center"
            style={{ backgroundImage: 'url("/images/banner/shop.gif")' }}
          />

          <div className="relative z-10 p-10 sm:p-6 text-white">
            <div className="w-16 h-16 rounded-3xl bg-white/10 flex items-center justify-center text-3xl mb-5">
              <FiShoppingBag />
            </div>

            <p className="text-sm uppercase tracking-[4px] font-black text-[#FF6B35]">
              Premium Store
            </p>

            <h1 className="text-6xl md:text-5xl sm:text-4xl font-black mt-3">
              Shop Products
            </h1>

            <p className="text-white/60 mt-4 max-w-xl leading-7">
              Browse products with smart filters, clean cards, premium spacing and better shopping experience.
            </p>
          </div>
        </section>
      </div>

      <section className="py-14">
        <div className="max-w-[1500px] mx-auto px-16 md-lg:px-10 sm:px-5">
          <button
            onClick={() => setFilter(!filter)}
            className="hidden md:flex w-full h-[54px] rounded-2xl bg-[#111827] text-white font-black justify-center items-center gap-2 mb-6"
          >
            <FiFilter /> Filter Products
          </button>

          <div className="grid grid-cols-12 gap-8">
            <aside className={`col-span-3 md-lg:col-span-4 md:col-span-12 ${filter ? 'md:hidden' : 'md:block'}`}>
              <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm p-6 sticky top-32">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-black text-[#111827]">
                    Filters
                  </h2>

                  <button
                    onClick={resetFilters}
                    className="w-10 h-10 rounded-full bg-[#F8FAFC] text-slate-500 flex items-center justify-center hover:bg-[#FF6B35] hover:text-white transition"
                  >
                    <FiRefreshCcw />
                  </button>
                </div>

                <div className="mb-8">
                  <h3 className="font-black text-[#111827] mb-4">
                    Category
                  </h3>

                  <div className="flex flex-col gap-2 max-h-[280px] overflow-auto pr-1">
                    {categorys.map((c, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setCategory(prev => prev === c.name ? '' : c.name)
                          setPageNumber(1)
                        }}
                        className={`flex items-center gap-3 p-3 rounded-2xl text-left transition ${
                          category === c.name
                            ? 'bg-[#FFF0EA] text-[#FF6B35]'
                            : 'hover:bg-[#F8FAFC] text-slate-600'
                        }`}
                      >
                        <span
                          className={`w-5 h-5 rounded-md border flex-shrink-0 ${
                            category === c.name
                              ? 'bg-[#FF6B35] border-[#FF6B35]'
                              : 'border-slate-300'
                          }`}
                        />
                        <span className="font-bold">{c.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="font-black text-[#111827] mb-5">Price</h3>

                  {rangeData && (
                    <Range
                      step={1}
                      min={rangeData.low}
                      max={rangeData.high}
                      values={state.values}
                      onChange={values => {
                        setState({ values })
                        setPageNumber(1)
                      }}
                      renderTrack={({ props, children }) => (
                        <div {...props} className="w-full h-[7px] bg-slate-100 rounded-full">
                          {children}
                        </div>
                      )}
                      renderThumb={({ props }) => (
                        <div
                          {...props}
                          className="w-[18px] h-[18px] bg-[#FF6B35] rounded-full shadow-[0_8px_20px_rgba(255,107,53,0.35)]"
                        />
                      )}
                    />
                  )}

                  <div className="mt-5 px-4 py-3 rounded-2xl bg-[#F8FAFC] text-[#FF6B35] font-black">
                    ${Math.floor(state.values[0])} - ${Math.floor(state.values[1])}
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="font-black text-[#111827] mb-4">
                    Rating
                  </h3>

                  <div className="flex flex-col gap-2">
                    {[5, 4, 3, 2, 1].map(value => (
                      <RatingOption key={value} value={value} />
                    ))}

                    <button
                      onClick={() => {
                        setRatingQ('')
                        setPageNumber(1)
                      }}
                      className="text-left px-4 py-3 rounded-2xl bg-[#F8FAFC] text-slate-500 font-bold hover:text-[#FF6B35]"
                    >
                      Reset Rating
                    </button>
                  </div>
                </div>

                <div className="md:hidden">
                  <Products title="Latest Products" products={latest_product} />
                </div>
              </div>
            </aside>

            <div className="col-span-9 md-lg:col-span-8 md:col-span-12">
              <div className="bg-white rounded-[28px] border border-slate-100 shadow-sm p-5 mb-8 flex justify-between items-center gap-4 sm:flex-col sm:items-start">
                <div>
                  <p className="text-sm uppercase tracking-[3px] font-black text-[#FF6B35]">
                    Results
                  </p>
                  <h2 className="text-2xl font-black text-[#111827]">
                    {totalProduct} Products
                  </h2>
                </div>

                <div className="flex items-center gap-3">
                  <select
                    value={sortPrice}
                    onChange={e => {
                      setSortPrice(e.target.value)
                      setPageNumber(1)
                    }}
                    className="h-[46px] px-4 rounded-full border border-slate-200 outline-none bg-[#F8FAFC] text-slate-600 font-bold"
                  >
                    <option value="">Sort By</option>
                    <option value="low-to-high">Low to High Price</option>
                    <option value="high-to-low">High to Low Price</option>
                  </select>

                  <div className="flex gap-2 md-lg:hidden">
                    <button
                      onClick={() => setStyles('grid')}
                      className={`w-11 h-11 rounded-full flex items-center justify-center ${
                        styles === 'grid'
                          ? 'bg-[#111827] text-white'
                          : 'bg-[#F8FAFC] text-slate-500'
                      }`}
                    >
                      <BsFillGridFill />
                    </button>

                    <button
                      onClick={() => setStyles('list')}
                      className={`w-11 h-11 rounded-full flex items-center justify-center ${
                        styles === 'list'
                          ? 'bg-[#111827] text-white'
                          : 'bg-[#F8FAFC] text-slate-500'
                      }`}
                    >
                      <FaThList />
                    </button>
                  </div>
                </div>
              </div>

              {products.length > 0 ? (
                <>
                  <div className="pb-10">
                    <ShopProducts products={products} styles={styles} />
                  </div>

                  <div className="flex justify-center">
                    {totalProduct > parPage && (
                      <Pagination
                        pageNumber={pageNumber}
                        setPageNumber={setPageNumber}
                        totalItem={totalProduct}
                        parPage={parPage}
                        showItem={5}
                      />
                    )}
                  </div>
                </>
              ) : (
                <div className="bg-white rounded-[32px] border border-slate-100 p-14 text-center">
                  <div className="w-20 h-20 mx-auto rounded-3xl bg-[#FFF0EA] text-[#FF6B35] flex items-center justify-center text-4xl">
                    <FiShoppingBag />
                  </div>

                  <h3 className="text-3xl font-black text-[#111827] mt-6">
                    No products found
                  </h3>

                  <p className="text-slate-500 mt-2">
                    Try changing filters or reset all filters.
                  </p>

                  <button
                    onClick={resetFilters}
                    className="mt-7 px-8 py-4 rounded-full bg-[#111827] text-white font-black hover:bg-[#FF6B35] transition"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Shops