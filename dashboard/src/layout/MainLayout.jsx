import React, { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Sidebar from './Sidebar'
import { socket } from '../utils/utils'
import { useSelector, useDispatch } from 'react-redux'
import {
  updateCustomer,
  updateSellers,
  activeStatus_update
} from '../store/Reducers/chatReducer'

const MainLayout = () => {
  const dispatch = useDispatch()
  const { userInfo } = useSelector(state => state.auth)
  const [showSidebar, setShowSidebar] = useState(false)

  useEffect(() => {
    if (!userInfo) return

    if (userInfo.role === 'seller') {
      socket.emit('add_seller', userInfo._id, userInfo)
    } else {
      socket.emit('add_admin', userInfo)
    }
  }, [userInfo])

  useEffect(() => {
    socket.on('activeCustomer', customers => {
      dispatch(updateCustomer(customers))
    })

    socket.on('activeSeller', sellers => {
      dispatch(updateSellers(sellers))
    })

    socket.on('activeAdmin', data => {
      dispatch(activeStatus_update(data))
    })

    return () => {
      socket.off('activeCustomer')
      socket.off('activeSeller')
      socket.off('activeAdmin')
    }
  }, [dispatch])

  return (
    <div className='relative min-h-screen w-full overflow-hidden bg-[#F4F7FB] text-[#101828]'>
      <div className='fixed inset-0 pointer-events-none'>
        <div className='absolute -top-40 left-[250px] h-[520px] w-[520px] rounded-full bg-[#2563EB]/12 blur-[140px]' />
        <div className='absolute top-[220px] -right-40 h-[520px] w-[520px] rounded-full bg-[#F97316]/12 blur-[150px]' />
        <div className='absolute -bottom-48 left-[38%] h-[460px] w-[460px] rounded-full bg-[#14B8A6]/12 blur-[150px]' />
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(15,23,42,0.06)_1px,transparent_0)] [background-size:26px_26px]' />
      </div>

      <Sidebar showSidebar={showSidebar} setShowSidebar={setShowSidebar} />
      <Header showSidebar={showSidebar} setShowSidebar={setShowSidebar} />

      <main className='relative ml-0 lg:ml-[292px] pt-[102px] transition-all duration-500 ease-out'>
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout