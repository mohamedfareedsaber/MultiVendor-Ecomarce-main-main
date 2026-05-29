import React, { useEffect } from 'react'
import { BsCurrencyDollar } from 'react-icons/bs'
import { RiProductHuntLine } from 'react-icons/ri'
import { FaUsers } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { AiOutlineShoppingCart } from 'react-icons/ai'
import { FiArrowUpRight, FiTrendingUp, FiActivity } from 'react-icons/fi'
import Chart from 'react-apexcharts'
import moment from 'moment'
import { useSelector, useDispatch } from 'react-redux'
import seller from '../../assets/seller.png'
import { get_admin_dashboard_index_data } from '../../store/Reducers/dashboardIndexReducer'

const StatCard = ({
  title,
  value,
  icon,
  iconBg,
  iconColor,
  glow,
  badge,
  delay = 'delay-0'
}) => {
  return (
    <div
      className={`group relative overflow-hidden rounded-[32px] border border-white bg-white/90 p-6 shadow-[0_22px_70px_rgba(15,23,42,0.08)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_90px_rgba(15,23,42,0.14)] animate-[fadeUp_.6s_ease-out_both] ${delay}`}
    >
      <div className={`absolute -right-12 -top-12 h-36 w-36 ${glow} blur-[45px] rounded-full opacity-80 transition-all duration-500 group-hover:scale-125`} />
      <div className='absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-[#2563EB]/40 to-transparent opacity-0 transition-all group-hover:opacity-100' />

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

const AdminDashboard = () => {
  const { userInfo } = useSelector(state => state.auth)

  const {
    totalSale,
    totalOrder,
    totalProduct,
    totalSeller,
    recentOrders,
    recentMessage,
    chartData
  } = useSelector(state => state.dashboardIndex)

  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(get_admin_dashboard_index_data())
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
        name: 'Sellers',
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
          speed: 900,
          animateGradually: {
            enabled: true,
            delay: 160
          },
          dynamicAnimation: {
            enabled: true,
            speed: 450
          }
        }
      },
      plotOptions: {
        bar: {
          borderRadius: 12,
          columnWidth: '38%',
          endingShape: 'rounded'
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
        categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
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
      <style>
        {`
          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(18px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>

      <section className='relative mb-7 overflow-hidden rounded-[36px] border border-white bg-white/80 p-6 md:p-7 shadow-[0_25px_80px_rgba(15,23,42,0.08)] animate-[fadeUp_.5s_ease-out_both]'>
        <div className='absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#2563EB]/12 blur-[70px]' />
        <div className='absolute -bottom-24 right-40 h-72 w-72 rounded-full bg-[#F97316]/12 blur-[70px]' />

        <div className='relative flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5'>
          <div>
            <div className='mb-4 inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-4 py-2 text-xs font-black text-[#2563EB]'>
              <FiActivity />
              Ecommerce Live Dashboard
            </div>

            <h1 className='text-3xl md:text-5xl font-black tracking-tight text-[#101828]'>
              Welcome back, {userInfo?.name}
            </h1>

            <p className='mt-3 max-w-2xl text-sm md:text-base font-semibold leading-7 text-[#667085]'>
              Manage store performance, sellers, products, orders and revenue with a premium ecommerce control experience.
            </p>
          </div>

          <div className='grid grid-cols-2 gap-3'>
            <div className='rounded-[26px] border border-[#E6EAF2] bg-white px-5 py-4 shadow-sm'>
              <p className='text-[11px] font-black uppercase tracking-wider text-[#98A2B3]'>
                Role
              </p>
              <h3 className='mt-1 text-base font-black capitalize text-[#101828]'>
                {userInfo?.role}
              </h3>
            </div>

            <div className='rounded-[26px] border border-[#FED7AA] bg-[#FFF7ED] px-5 py-4 shadow-sm'>
              <p className='text-[11px] font-black uppercase tracking-wider text-[#EA580C]'>
                Store Status
              </p>
              <h3 className='mt-1 text-base font-black text-[#9A3412]'>
                Active
              </h3>
            </div>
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
          badge='Revenue up'
          delay='[animation-delay:80ms]'
        />

        <StatCard
          title='Products'
          value={totalProduct || 0}
          icon={<RiProductHuntLine />}
          iconBg='bg-[#EFF6FF]'
          iconColor='text-[#2563EB]'
          glow='bg-[#2563EB]/25'
          badge='Catalog active'
          delay='[animation-delay:160ms]'
        />

        <StatCard
          title='Sellers'
          value={totalSeller || 0}
          icon={<FaUsers />}
          iconBg='bg-[#F0FDFA]'
          iconColor='text-[#0F766E]'
          glow='bg-[#14B8A6]/25'
          badge='Network live'
          delay='[animation-delay:240ms]'
        />

        <StatCard
          title='Orders'
          value={totalOrder || 0}
          icon={<AiOutlineShoppingCart />}
          iconBg='bg-[#FFF7ED]'
          iconColor='text-[#F97316]'
          glow='bg-[#F97316]/25'
          badge='Order flow'
          delay='[animation-delay:320ms]'
        />
      </div>

      <div className='mt-7 flex w-full flex-wrap gap-y-6'>
        <div className='w-full xl:w-7/12 xl:pr-3'>
          <div className='rounded-[34px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)] animate-[fadeUp_.6s_ease-out_both] [animation-delay:420ms]'>
            <div className='mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
              <div>
                <h2 className='text-2xl font-black text-[#101828]'>
                  Store Performance
                </h2>
                <p className='mt-1 text-sm font-semibold text-[#667085]'>
                  Real orders, revenue and sellers growth across the year.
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
          <div className='min-h-full rounded-[34px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)] animate-[fadeUp_.6s_ease-out_both] [animation-delay:520ms]'>
            <div className='mb-5 flex items-center justify-between'>
              <div>
                <h2 className='text-2xl font-black text-[#101828]'>
                  Seller Messages
                </h2>
                <p className='mt-1 text-sm font-semibold text-[#667085]'>
                  Latest communication.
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
                    key={i}
                    className='group flex gap-3 rounded-[26px] border border-[#E6EAF2] bg-[#F8FAFC] p-4 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]'
                  >
                    <div className='h-12 w-12 shrink-0 overflow-hidden rounded-[19px] border-2 border-white bg-[#F0FDFA] shadow-sm transition-all duration-300 group-hover:scale-105'>
                      {m.senderId === userInfo?._id ? (
                        <img className='h-full w-full object-cover' src={userInfo?.image} alt='' />
                      ) : (
                        <img className='h-full w-full object-cover' src={seller} alt='' />
                      )}
                    </div>

                    <div className='min-w-0 flex-1'>
                      <div className='flex items-center justify-between gap-3'>
                        <Link className='truncate text-sm font-black text-[#101828]'>
                          {m.senderName || 'Seller'}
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

      <div className='mt-7 rounded-[34px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)] animate-[fadeUp_.6s_ease-out_both] [animation-delay:620ms]'>
        <div className='mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <h2 className='text-2xl font-black text-[#101828]'>
              Recent Orders
            </h2>
            <p className='mt-1 text-sm font-semibold text-[#667085]'>
              Newest customer orders and payment updates.
            </p>
          </div>

          <Link
            to='/admin/dashboard/orders'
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
                <th className='px-4 py-4 font-black'>Order Status</th>
                <th className='px-4 py-4 font-black'>Payment</th>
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
                      <span className='inline-flex rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-xs font-black text-[#2563EB]'>
                        {d.delivery_status ||
                          d.statusHistory?.[d.statusHistory.length - 1]?.status ||
                          'N/A'}
                      </span>
                    </td>

                    <td className='whitespace-nowrap px-4 py-4'>
                      <span className='inline-flex rounded-full border border-[#BBF7D0] bg-[#ECFDF3] px-3 py-1 text-xs font-black capitalize text-[#039855]'>
                        {d.payment_status || 'N/A'}
                      </span>
                    </td>

                    <td className='whitespace-nowrap px-4 py-4'>
                      <Link
                        className='inline-flex items-center gap-2 rounded-[17px] bg-[#101828] px-4 py-2.5 text-xs font-black text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2563EB] hover:shadow-[0_14px_30px_rgba(37,99,235,0.24)]'
                        to={`/admin/dashboard/order/details/${d._id}`}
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

export default AdminDashboard