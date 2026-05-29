import React, { useEffect } from 'react'
import { BsCurrencyDollar } from 'react-icons/bs'
import { RiProductHuntLine } from 'react-icons/ri'
import { Link } from 'react-router-dom'
import { AiOutlineShoppingCart } from 'react-icons/ai'
import { FiArrowUpRight, FiActivity, FiTrendingUp } from 'react-icons/fi'
import Chart from 'react-apexcharts'
import customer from '../../assets/seller.png'
import { useSelector, useDispatch } from 'react-redux'
import { get_seller_dashboard_index_data } from '../../store/Reducers/dashboardIndexReducer'
import moment from 'moment'

const StatCard = ({ title, value, icon, iconBg, iconColor, glow, badge }) => {
  return (
    <div className='group relative overflow-hidden rounded-[32px] border border-white bg-white/90 p-6 shadow-[0_22px_70px_rgba(15,23,42,0.08)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_90px_rgba(15,23,42,0.14)]'>
      <div className={`absolute -right-12 -top-12 h-36 w-36 ${glow} blur-[45px] rounded-full opacity-80 transition-all group-hover:scale-125`} />

      <div className='relative flex items-start justify-between gap-4'>
        <div>
          <span className='text-sm font-black text-[#667085]'>{title}</span>
          <h2 className='mt-2 text-4xl font-black tracking-tight text-[#101828]'>
            {value}
          </h2>

          <div className='mt-5 inline-flex items-center gap-1 rounded-full bg-[#ECFDF3] px-3 py-1.5 text-xs font-black text-[#039855]'>
            <FiTrendingUp />
            <span>{badge}</span>
          </div>
        </div>

        <div className={`flex h-[60px] w-[60px] items-center justify-center rounded-[24px] ${iconBg} text-2xl shadow-sm transition-all duration-500 group-hover:rotate-6 group-hover:scale-110`}>
          <span className={iconColor}>{icon}</span>
        </div>
      </div>
    </div>
  )
}

const SellerDashboard = () => {
  const { userInfo } = useSelector(state => state.auth)

  const {
    totalSale,
    totalOrder,
    totalProduct,
    totalPendingOrder,
    recentOrders,
    recentMessage,
    chartData
  } = useSelector(state => state.dashboardIndex)

  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(get_seller_dashboard_index_data())
  }, [dispatch])

  const state = {
    series: [
      {
        name: 'Orders',
        data: chartData?.orders || Array(12).fill(0)
      },
      {
        name: 'Revenue',
        data: chartData?.revenue || Array(12).fill(0)
      },
      {
        name: 'Sales',
        data: chartData?.sales || Array(12).fill(0)
      }
    ],
    options: {
      colors: ['#2563EB', '#F97316', '#14B8A6'],
      chart: {
        background: 'transparent',
        foreColor: '#667085',
        toolbar: { show: false },
        animations: {
          enabled: true,
          easing: 'easeinout',
          speed: 900
        }
      },
      plotOptions: {
        bar: {
          borderRadius: 12,
          columnWidth: '38%'
        }
      },
      grid: {
        borderColor: '#E6EAF2',
        strokeDashArray: 5
      },
      dataLabels: { enabled: false },
      stroke: {
        show: true,
        curve: 'smooth',
        width: 2
      },
      xaxis: {
        categories: [
          'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
          'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
        ],
        labels: {
          style: {
            colors: '#667085',
            fontWeight: 800
          }
        },
        axisBorder: { color: '#E6EAF2' },
        axisTicks: { color: '#E6EAF2' }
      },
      yaxis: {
        labels: {
          style: {
            colors: '#667085',
            fontWeight: 800
          }
        }
      },
      legend: {
        position: 'top',
        horizontalAlign: 'right',
        fontWeight: 900,
        labels: {
          colors: '#101828'
        }
      },
      tooltip: {
        theme: 'light'
      },
      responsive: [
        {
          breakpoint: 565,
          options: {
            plotOptions: {
              bar: { horizontal: true }
            },
            chart: { height: 520 },
            legend: { position: 'bottom' }
          }
        }
      ]
    }
  }

  return (
    <div className='px-3 md:px-7 py-6'>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <section className='relative mb-7 overflow-hidden rounded-[36px] border border-white bg-white/80 p-6 md:p-7 shadow-[0_25px_80px_rgba(15,23,42,0.08)] animate-[fadeUp_.5s_ease-out_both]'>
        <div className='absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#2563EB]/12 blur-[70px]' />
        <div className='absolute -bottom-24 right-40 h-72 w-72 rounded-full bg-[#F97316]/12 blur-[70px]' />

        <div className='relative flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5'>
          <div>
            <div className='mb-4 inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-4 py-2 text-xs font-black text-[#2563EB]'>
              <FiActivity />
              Seller Live Dashboard
            </div>

            <h1 className='text-3xl md:text-5xl font-black tracking-tight text-[#101828]'>
              Welcome back, {userInfo?.name}
            </h1>

            <p className='mt-3 max-w-2xl text-sm md:text-base font-semibold leading-7 text-[#667085]'>
              Track your sales, products, orders and customer messages from one premium seller workspace.
            </p>
          </div>

          <div className='rounded-[26px] border border-[#E6EAF2] bg-white px-5 py-4 shadow-sm'>
            <p className='text-[11px] font-black uppercase tracking-wider text-[#98A2B3]'>
              Store
            </p>
            <h3 className='mt-1 text-base font-black capitalize text-[#101828]'>
              {userInfo?.shopInfo?.shopName || 'Seller Store'}
            </h3>
          </div>
        </div>
      </section>

      <div className='grid w-full grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4'>
        <StatCard
          title='Total Sales'
          value={`$${Number(totalSale || 0).toFixed(2)}`}
          icon={<BsCurrencyDollar />}
          iconBg='bg-[#ECFDF3]'
          iconColor='text-[#039855]'
          glow='bg-[#12B76A]/25'
          badge='Revenue'
        />

        <StatCard
          title='Products'
          value={totalProduct || 0}
          icon={<RiProductHuntLine />}
          iconBg='bg-[#EFF6FF]'
          iconColor='text-[#2563EB]'
          glow='bg-[#2563EB]/25'
          badge='Catalog'
        />

        <StatCard
          title='Orders'
          value={totalOrder || 0}
          icon={<AiOutlineShoppingCart />}
          iconBg='bg-[#F0FDFA]'
          iconColor='text-[#0F766E]'
          glow='bg-[#14B8A6]/25'
          badge='Orders'
        />

        <StatCard
          title='Pending Orders'
          value={totalPendingOrder || 0}
          icon={<AiOutlineShoppingCart />}
          iconBg='bg-[#FFF7ED]'
          iconColor='text-[#F97316]'
          glow='bg-[#F97316]/25'
          badge='Pending'
        />
      </div>

      <div className='mt-7 flex w-full flex-wrap gap-y-6'>
        <div className='w-full xl:w-7/12 xl:pr-3'>
          <div className='rounded-[34px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)]'>
            <div className='mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
              <div>
                <h2 className='text-2xl font-black text-[#101828]'>
                  Store Performance
                </h2>
                <p className='mt-1 text-sm font-semibold text-[#667085]'>
                  Real orders, revenue and sales growth.
                </p>
              </div>

              <span className='w-fit rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-4 py-2 text-xs font-black text-[#2563EB]'>
                This Year
              </span>
            </div>

            <Chart
              options={state.options}
              series={state.series}
              type='bar'
              height={370}
            />
          </div>
        </div>

        <div className='w-full xl:w-5/12 xl:pl-4'>
          <div className='min-h-full rounded-[34px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)]'>
            <div className='mb-5 flex items-center justify-between'>
              <div>
                <h2 className='text-2xl font-black text-[#101828]'>
                  Customer Messages
                </h2>
                <p className='mt-1 text-sm font-semibold text-[#667085]'>
                  Latest customer communication.
                </p>
              </div>

              <Link className='text-sm font-black text-[#2563EB] hover:text-[#1D4ED8]'>
                View All
              </Link>
            </div>

            <div className='flex flex-col gap-4'>
              {recentMessage && recentMessage.length > 0 ? (
                recentMessage.slice(0, 4).map((m, i) => (
                  <div
                    key={m._id || i}
                    className='group flex gap-3 rounded-[26px] border border-[#E6EAF2] bg-[#F8FAFC] p-4 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]'
                  >
                    <img
                      className='h-12 w-12 rounded-[19px] border-2 border-white object-cover shadow-sm'
                      src={m.senderId === userInfo?._id ? userInfo?.image : customer}
                      alt=''
                    />

                    <div className='min-w-0 flex-1'>
                      <div className='flex items-center justify-between gap-3'>
                        <Link className='truncate text-sm font-black text-[#101828]'>
                          {m.senderName || 'Customer'}
                        </Link>

                        <time className='shrink-0 text-xs font-bold text-[#98A2B3]'>
                          {m.createdAt ? moment(m.createdAt).fromNow() : 'N/A'}
                        </time>
                      </div>

                      <p className='mt-2 line-clamp-2 text-sm font-semibold text-[#667085]'>
                        {m.message || 'No message content.'}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className='rounded-[26px] border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-7 text-center font-black text-[#98A2B3]'>
                  No recent messages yet.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className='mt-7 rounded-[34px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)]'>
        <div className='mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <h2 className='text-2xl font-black text-[#101828]'>
              Recent Orders
            </h2>
            <p className='mt-1 text-sm font-semibold text-[#667085]'>
              Newest orders and payment updates.
            </p>
          </div>

          <Link
            to='/seller/dashboard/orders'
            className='text-sm font-black text-[#2563EB] hover:text-[#1D4ED8]'
          >
            View All
          </Link>
        </div>

        <div className='relative overflow-x-auto rounded-[28px] border border-[#E6EAF2]'>
          <table className='w-full text-left text-sm text-[#667085]'>
            <thead className='border-b border-[#E6EAF2] bg-[#F8FAFC] text-xs uppercase text-[#667085]'>
              <tr>
                <th className='px-4 py-4 font-black'>Order ID</th>
                <th className='px-4 py-4 font-black'>Price</th>
                <th className='px-4 py-4 font-black'>Payment</th>
                <th className='px-4 py-4 font-black'>Status</th>
                <th className='px-4 py-4 font-black'>Action</th>
              </tr>
            </thead>

            <tbody>
              {recentOrders && recentOrders.length > 0 ? (
                recentOrders.map((d, i) => (
                  <tr
                    key={d._id || i}
                    className='border-b border-[#E6EAF2] last:border-0 transition-all duration-300 hover:bg-[#F8FAFC]'
                  >
                    <td className='whitespace-nowrap px-4 py-4 font-black text-[#101828]'>
                      #{d.invoiceNumber || d._id}
                    </td>

                    <td className='whitespace-nowrap px-4 py-4 font-black text-[#101828]'>
                      ${Number(d.price || 0).toFixed(2)}
                    </td>

                    <td className='whitespace-nowrap px-4 py-4'>
                      <span className='inline-flex rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-xs font-black text-[#2563EB] capitalize'>
                        {d.payment_status || 'N/A'}
                      </span>
                    </td>

                    <td className='whitespace-nowrap px-4 py-4'>
                      <span className='inline-flex rounded-full border border-[#FED7AA] bg-[#FFF7ED] px-3 py-1 text-xs font-black text-[#F97316] capitalize'>
                        {d.delivery_status ||
                          d.statusHistory?.[d.statusHistory.length - 1]?.status ||
                          'N/A'}
                      </span>
                    </td>

                    <td className='whitespace-nowrap px-4 py-4'>
                      <Link
                        to={`/seller/dashboard/order/details/${d._id}`}
                        className='inline-flex items-center gap-2 rounded-[17px] bg-[#101828] px-4 py-2.5 text-xs font-black text-white transition-all hover:-translate-y-0.5 hover:bg-[#2563EB]'
                      >
                        View
                        <FiArrowUpRight />
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan='5' className='py-9 text-center font-black text-[#98A2B3]'>
                    No recent orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default SellerDashboard