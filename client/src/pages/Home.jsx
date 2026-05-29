import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  FiArrowRight,
  FiTruck,
  FiShield,
  FiRefreshCcw,
  FiHeadphones,
  FiShoppingBag
} from 'react-icons/fi'

import Heders from '../components/Headers'
import Banner from '../components/Banner'
import Categorys from '../components/Categorys'
import FeatureProducts from '../components/products/FeatureProducts'
import Products from '../components/products/Products'
import Footer from '../components/Footer'
import { get_products } from '../store/reducers/homeReducer'

const Home = () => {
  const dispatch = useDispatch()

  const {
    products = [],
    latest_product = [],
    topRated_product = [],
    discount_product = []
  } = useSelector(state => state.home)

  useEffect(() => {
    dispatch(get_products())
  }, [dispatch])

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#111827] overflow-hidden">
      <Heders />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0B1020]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,#FF6B3540,transparent_30%),radial-gradient(circle_at_90%_10%,#4F46E540,transparent_28%),radial-gradient(circle_at_50%_100%,#22C55E30,transparent_30%)]" />

        <div className="relative max-w-[1500px] mx-auto px-16 md-lg:px-10 sm:px-5 pt-16 pb-28">
          <div className="grid grid-cols-12 gap-7 items-stretch">
            <div className="col-span-7 md:col-span-12 min-h-[620px] flex flex-col justify-between">
              <div>
                <span className="inline-flex px-5 py-2 rounded-full bg-white/10 border border-white/10 text-white/80 font-bold text-sm">
                  Modern Ecommerce Experience
                </span>

                <h1 className="mt-8 text-[76px] xl:text-[62px] sm:text-[42px] leading-[0.95] font-black text-white tracking-tight">
                  Better products.
                  <br />
                  Better shopping.
                  <br />
                  Better brand.
                </h1>

                <p className="mt-7 text-white/65 max-w-2xl text-lg leading-8">
                  A clean premium homepage designed around product clarity,
                  customer trust, strong offers, and smooth discovery.
                </p>
              </div>

              <div className="flex gap-4 sm:flex-col">
                <Link
                  to="/shops"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#FF6B35] text-white font-black hover:bg-white hover:text-[#111827] transition"
                >
                  Shop Now <FiArrowRight />
                </Link>

                <Link
                  to="/shops"
                  className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white/10 border border-white/10 text-white font-black hover:bg-white hover:text-[#111827] transition"
                >
                  Explore Collection
                </Link>
              </div>
            </div>

            <div className="col-span-5 md:col-span-12">
              <div className="rounded-[42px] bg-white p-4 shadow-[0_40px_100px_rgba(0,0,0,0.35)]">
                <div className="relative rounded-[32px] overflow-hidden bg-[#EEF2FF] h-[520px]">
                  <img
                    src="/images/banner/shop.gif"
                    alt="Ecommerce"
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute left-6 right-6 bottom-6 bg-white/90 backdrop-blur-xl rounded-[28px] p-5 flex justify-between items-center">
                    <div>
                      <p className="text-sm text-slate-500 font-bold">
                        Limited Offer
                      </p>
                      <h3 className="text-3xl font-black">
                        Up to 50% Off
                      </h3>
                    </div>

                    <Link
                      to="/shops"
                      className="w-12 h-12 rounded-full bg-[#111827] text-white flex items-center justify-center"
                    >
                      <FiArrowRight />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FEATURES */}
          <div className="grid grid-cols-4 md-lg:grid-cols-2 sm:grid-cols-1 gap-5 mt-10">
            {[
              [FiTruck, 'Fast Delivery', 'Quick shipping with tracking'],
              [FiShield, 'Secure Payment', 'Safe checkout experience'],
              [FiRefreshCcw, 'Easy Returns', 'Simple return process'],
              [FiHeadphones, 'Premium Support', 'Help whenever needed']
            ].map(([Icon, title, text], i) => (
              <div
                key={i}
                className="rounded-[26px] bg-white/10 border border-white/10 backdrop-blur-xl p-6 text-white"
              >
                <Icon className="text-3xl text-[#FF6B35]" />
                <h3 className="font-black text-lg mt-4">{title}</h3>
                <p className="text-white/55 text-sm mt-1">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PREMIUM SLIDER BANNER */}
      <section className="max-w-[1500px] mx-auto px-16 md-lg:px-10 sm:px-5 -mt-10 relative z-20">
        <div className="bg-white rounded-[38px] p-4 border border-slate-100 shadow-[0_30px_80px_rgba(15,23,42,0.10)]">
          <Banner />
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-[1500px] mx-auto px-16 md-lg:px-10 sm:px-5 py-20">
        <div className="flex items-end justify-between mb-9 md:flex-col md:items-start gap-4">
          <div>
            <p className="text-[#FF6B35] text-sm uppercase tracking-[4px] font-black">
              Categories
            </p>
            <h2 className="text-5xl md:text-4xl sm:text-3xl font-black mt-3">
              Shop by collection
            </h2>
          </div>

          <p className="max-w-md text-slate-500 leading-7">
            Clean category discovery to help customers reach the right products faster.
          </p>
        </div>

        <div className="bg-white rounded-[36px] p-7 sm:p-4 border border-slate-100 shadow-[0_25px_80px_rgba(15,23,42,0.07)]">
          <Categorys />
        </div>
      </section>

      {/* FEATURE PRODUCTS */}
      <section className="max-w-[1500px] mx-auto px-16 md-lg:px-10 sm:px-5 py-10">
        <FeatureProducts products={products} />
      </section>

      {/* PREMIUM SECTION */}
      <section className="max-w-[1500px] mx-auto px-16 md-lg:px-10 sm:px-5 py-16">
        <div className="grid grid-cols-12 gap-7">
          <div className="col-span-5 md:col-span-12 rounded-[38px] bg-[#111827] p-10 text-white">
            <p className="uppercase tracking-[4px] text-sm font-black text-[#FF6B35]">
              Premium Strategy
            </p>

            <h2 className="text-5xl sm:text-4xl font-black leading-tight mt-5">
              Products should feel valuable before the customer clicks.
            </h2>

            <p className="text-white/60 mt-5 leading-7">
              Better spacing, better cards, stronger CTAs and cleaner product hierarchy.
            </p>

            <Link
              to="/shops"
              className="inline-flex items-center gap-2 mt-8 px-8 py-4 rounded-full bg-white text-[#111827] font-black"
            >
              Browse Store <FiArrowRight />
            </Link>
          </div>

          <div className="col-span-7 md:col-span-12 grid grid-cols-2 sm:grid-cols-1 gap-7">
            <div className="rounded-[38px] bg-[#FF6B35] p-8 text-white">
              <h3 className="text-6xl font-black">50%</h3>
              <p className="text-white/75 mt-3">
                Discount products section with clearer visual impact.
              </p>
            </div>

            <div className="rounded-[38px] bg-white p-8 border border-slate-100">
              <h3 className="text-6xl font-black text-[#111827]">
                4.8
              </h3>
              <p className="text-slate-500 mt-3">
                Trust driven layout for top rated products.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT GROUPS */}
      <section className="max-w-[1500px] mx-auto px-16 md-lg:px-10 sm:px-5 pb-24">
        <div className="grid grid-cols-3 md-lg:grid-cols-2 md:grid-cols-1 gap-7">
          <div className="bg-white rounded-[34px] p-6 border border-slate-100 shadow-sm">
            <Products title="Latest Product" products={latest_product} />
          </div>

          <div className="bg-white rounded-[34px] p-6 border border-slate-100 shadow-sm">
            <Products title="Top Rated Product" products={topRated_product} />
          </div>

          <div className="bg-white rounded-[34px] p-6 border border-slate-100 shadow-sm">
            <Products title="Discount Product" products={discount_product} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-[1500px] mx-auto px-16 md-lg:px-10 sm:px-5 pb-24">
        <div className="relative overflow-hidden rounded-[40px] bg-[#FF6B35] p-14 sm:p-8 text-center text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#ffffff30,transparent_30%)]" />

          <div className="relative z-10">
            <div className="w-20 h-20 mx-auto rounded-[28px] bg-white/15 backdrop-blur-xl flex items-center justify-center text-4xl">
              <FiShoppingBag />
            </div>

            <h2 className="text-6xl md:text-5xl sm:text-4xl font-black mt-7 leading-tight">
              Start shopping smarter today.
            </h2>

            <p className="max-w-2xl mx-auto mt-5 text-white/80 leading-8">
              Discover premium products, modern ecommerce experience and beautifully designed shopping flow.
            </p>

            <Link
              to="/shops"
              className="inline-flex items-center justify-center gap-2 mt-9 px-10 py-5 rounded-full bg-white text-[#111827] font-black hover:bg-[#111827] hover:text-white transition"
            >
              Explore Store <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Home