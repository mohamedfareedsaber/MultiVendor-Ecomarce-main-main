import React, { useState } from 'react'
import Headers from '../components/Headers'
import Footer from '../components/Footer'
import { useLocation, Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { place_order } from '../store/reducers/orderReducer'
import { FiMapPin, FiPackage, FiArrowRight, FiEdit2 } from 'react-icons/fi'

const Shipping = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const { userInfo } = useSelector(state => state.auth)
  const { state: locationState } = useLocation()
  const { products = [], shipping_fee = 5 } = locationState || {}

  const [res, setRes] = useState(false)
  const [state, setState] = useState({
    name: '',
    address: '',
    phone: '',
    post: '',
    province: '',
    city: '',
    area: ''
  })

  const inputHandle = e => {
    setState({
      ...state,
      [e.target.name]: e.target.value
    })
  }

  const calculateTotalPrice = list => {
    return list.reduce((acc, curr) => {
      return acc + curr.products.reduce((a, item) => {
        const price = Number(item.productInfo.price || 0)
        const discount = Number(item.productInfo.discount || 0)
        const discounted = price - Math.floor((price * discount) / 100)
        return a + discounted * Number(item.quantity || 1)
      }, 0)
    }, 0)
  }

  const totalItems = products.reduce((acc, curr) => {
    return acc + curr.products.reduce((a, item) => a + Number(item.quantity || 1), 0)
  }, 0)

  const totalPrice = calculateTotalPrice(products)

  const save = e => {
    e.preventDefault()

    const { name, address, phone, post, province, city, area } = state

    if (name && address && phone && post && province && city && area) {
      setRes(true)
    } else {
      alert('من فضلك املأ كل البيانات')
    }
  }

  const placeOrder = () => {
    dispatch(place_order({
      price: totalPrice,
      products,
      shipping_fee,
      shippingInfo: state,
      userId: userInfo?.id,
      navigate,
      items: totalItems
    }))
  }

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Headers />

      <main className="max-w-[1500px] mx-auto px-16 md-lg:px-10 sm:px-5 py-12">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[4px] font-black text-[#FF6B35]">
            Checkout
          </p>
          <h1 className="text-5xl md:text-4xl sm:text-3xl font-black text-[#111827] mt-3">
            Shipping Information
          </h1>
        </div>

        <div className="grid grid-cols-12 gap-8">
          <section className="col-span-8 md:col-span-12">
            <div className="flex flex-col gap-6">
              <div className="bg-white rounded-[30px] border border-slate-100 shadow-sm p-7">
                {!res ? (
                  <>
                    <div className="flex items-center gap-4 mb-7">
                      <div className="w-14 h-14 rounded-2xl bg-[#FFF0EA] text-[#FF6B35] flex items-center justify-center text-2xl">
                        <FiMapPin />
                      </div>

                      <h2 className="text-3xl font-black text-[#111827]">
                        Delivery Address
                      </h2>
                    </div>

                    <form onSubmit={save}>
                      <div className="grid grid-cols-2 md:grid-cols-1 gap-5">
                        {[
                          ['name', 'Name'],
                          ['address', 'Address'],
                          ['phone', 'Phone'],
                          ['post', 'Post'],
                          ['province', 'Province'],
                          ['city', 'City'],
                          ['area', 'Area']
                        ].map(([name, label]) => (
                          <div key={name}>
                            <label htmlFor={name} className="font-black text-[#111827]">
                              {label}
                            </label>

                            <input
                              onChange={inputHandle}
                              value={state[name]}
                              type="text"
                              className="mt-2 w-full h-[52px] px-4 border border-slate-200 bg-[#F8FAFC] outline-none focus:border-[#FF6B35] rounded-2xl text-slate-600"
                              name={name}
                              placeholder={label}
                              id={name}
                            />
                          </div>
                        ))}

                        <div className="flex items-end">
                          <button className="w-full h-[52px] rounded-full bg-[#111827] text-white font-black hover:bg-[#FF6B35] transition">
                            Save Address
                          </button>
                        </div>
                      </div>
                    </form>
                  </>
                ) : (
                  <div>
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <p className="text-sm uppercase tracking-[4px] font-black text-[#FF6B35]">
                          Deliver To
                        </p>

                        <h2 className="text-3xl font-black text-[#111827] mt-2">
                          {state.name}
                        </h2>
                      </div>

                      <button
                        onClick={() => setRes(false)}
                        className="w-11 h-11 rounded-full bg-[#F8FAFC] flex items-center justify-center hover:bg-[#FF6B35] hover:text-white transition"
                      >
                        <FiEdit2 />
                      </button>
                    </div>

                    <div className="mt-5 rounded-[24px] bg-[#F8FAFC] border border-slate-100 p-5">
                      <span className="inline-flex mb-3 bg-[#EEF2FF] text-[#4F46E5] text-xs font-black px-3 py-1 rounded-full">
                        Home
                      </span>

                      <p className="text-slate-600 leading-7">
                        {state.address}, {state.area}, {state.city}, {state.province}, {state.post}
                      </p>

                      <p className="text-slate-500 mt-2">
                        Phone: {state.phone}
                      </p>

                      <p className="text-slate-500">
                        Email: {userInfo?.email || 'N/A'}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {products.map((group, i) => (
                <div key={i} className="bg-white rounded-[30px] border border-slate-100 shadow-sm p-6">
                  <h2 className="text-xl font-black text-[#111827] mb-5">
                    {group.shopName}
                  </h2>

                  <div className="flex flex-col gap-4">
                    {group.products.map((item, j) => {
                      const product = item.productInfo
                      const price = Number(product.price || 0)
                      const discount = Number(product.discount || 0)
                      const finalPrice = price - Math.floor((price * discount) / 100)

                      return (
                        <div
                          key={j}
                          className="flex justify-between items-center gap-4 rounded-[24px] bg-[#F8FAFC] border border-slate-100 p-4 md:flex-col md:items-start"
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-[90px] h-[90px] rounded-2xl bg-white overflow-hidden">
                              <img
                                className="w-full h-full object-contain p-2"
                                src={product.images?.[0]}
                                alt={product.name}
                              />
                            </div>

                            <div>
                              <h3 className="font-black text-[#111827]">
                                {product.name}
                              </h3>

                              <p className="text-sm text-slate-500 mt-1">
                                Brand: {product.brand || 'N/A'}
                              </p>

                              <p className="text-sm text-slate-500">
                                Qty: {item.quantity || 1}
                              </p>
                            </div>
                          </div>

                          <div className="text-right md:text-left">
                            <h2 className="text-xl font-black text-[#FF6B35]">
                              ${finalPrice.toFixed(2)}
                            </h2>

                            {discount > 0 && (
                              <>
                                <p className="line-through text-slate-400 text-sm">
                                  ${price.toFixed(2)}
                                </p>
                                <p className="text-red-500 text-xs font-black">
                                  -{discount}%
                                </p>
                              </>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <aside className="col-span-4 md:col-span-12">
            <div className="bg-white rounded-[30px] border border-slate-100 shadow-sm p-7 sticky top-32">
              <div className="w-14 h-14 rounded-2xl bg-[#FFF0EA] text-[#FF6B35] flex items-center justify-center text-2xl mb-5">
                <FiPackage />
              </div>

              <h2 className="text-3xl font-black text-[#111827]">
                Order Summary
              </h2>

              <div className="mt-6 flex flex-col gap-4">
                <div className="flex justify-between text-slate-600">
                  <span>Total Items</span>
                  <span className="font-black text-[#111827]">{totalItems}</span>
                </div>

                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-black text-[#111827]">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between text-slate-600">
                  <span>Shipping Fee</span>
                  <span className="font-black text-[#111827]">
                    ${Number(shipping_fee).toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between pt-5 border-t border-slate-100 text-xl">
                  <span className="font-black text-[#111827]">Total</span>
                  <span className="font-black text-[#FF6B35]">
                    ${(totalPrice + Number(shipping_fee)).toFixed(2)}
                  </span>
                </div>
              </div>

              {res ? (
                <button
                  onClick={placeOrder}
                  className="mt-6 w-full h-[54px] rounded-full bg-[#FF6B35] text-white font-black hover:bg-[#111827] transition flex justify-center items-center gap-2"
                >
                  Place Order <FiArrowRight />
                </button>
              ) : (
                <p className="mt-6 rounded-2xl bg-[#F8FAFC] p-4 text-slate-500 text-sm">
                  Save your shipping address first to place the order.
                </p>
              )}
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Shipping