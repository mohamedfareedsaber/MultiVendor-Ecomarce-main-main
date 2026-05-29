import React, { useEffect, useState, useRef } from 'react'
import {
  send_message_seller_admin,
  messageClear,
  get_seller_message,
  updateAdminMessage
} from '../../store/Reducers/chatReducer'
import { useDispatch, useSelector } from 'react-redux'
import { socket } from '../../utils/utils'
import adminImage from '../../assets/admin.jpg'
import sellerImage from '../../assets/seller.png'
import { FiSend, FiMessageCircle } from 'react-icons/fi'

const SellerToAdmin = () => {
  const scrollRef = useRef()
  const [text, setText] = useState('')
  const dispatch = useDispatch()

  const { seller_admin_message, successMessage, activeAdmin } = useSelector(
    state => state.chat
  )

  const { userInfo } = useSelector(state => state.auth)

  useEffect(() => {
    dispatch(get_seller_message())
  }, [dispatch])

  const send = e => {
    e.preventDefault()

    if (!text.trim()) return

    dispatch(
      send_message_seller_admin({
        senderId: userInfo._id,
        receverId: '',
        message: text,
        senderName: userInfo.name
      })
    )

    setText('')
  }

  useEffect(() => {
    socket.on('receved_admin_message', msg => {
      dispatch(updateAdminMessage(msg))
    })

    return () => {
      socket.off('receved_admin_message')
    }
  }, [dispatch])

  useEffect(() => {
    if (successMessage) {
      socket.emit(
        'send_message_seller_to_admin',
        seller_admin_message[seller_admin_message.length - 1]
      )
      dispatch(messageClear())
    }
  }, [successMessage, dispatch, seller_admin_message])

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [seller_admin_message])

  return (
    <div className='px-3 md:px-7 py-6'>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes messageIn {
          from { opacity: 0; transform: translateY(8px) scale(.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>

      <div className='mb-6 animate-[fadeUp_.5s_ease-out_both]'>
        <div className='inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-4 py-2 text-xs font-black text-[#2563EB] mb-3'>
          <FiMessageCircle />
          Support Chat
        </div>

        <h1 className='text-3xl md:text-4xl font-black tracking-tight text-[#101828]'>
          Chat Support
        </h1>

        <p className='mt-2 text-sm md:text-base font-semibold text-[#667085]'>
          Contact platform support and track your conversation.
        </p>
      </div>

      <div className='h-[calc(100vh-205px)] min-h-[620px] rounded-[36px] border border-white bg-white/90 p-4 shadow-[0_24px_75px_rgba(15,23,42,0.08)] animate-[fadeUp_.6s_ease-out_both]'>
        <div className='flex h-full flex-col overflow-hidden rounded-[30px] border border-[#E6EAF2] bg-[#F8FAFC]'>
          <div className='flex h-[78px] items-center justify-between border-b border-[#E6EAF2] bg-white px-5'>
            <div className='flex items-center gap-3'>
              <div className='relative'>
                <img
                  className='h-12 w-12 rounded-[18px] border-2 border-white object-cover shadow-sm'
                  src={adminImage}
                  alt='Support'
                />

                {activeAdmin && (
                  <span className='absolute -right-0.5 -bottom-0.5 h-3.5 w-3.5 rounded-full bg-[#12B76A] ring-4 ring-white' />
                )}
              </div>

              <div>
                <h2 className='text-base font-black text-[#101828]'>
                  Support Team
                </h2>
                <p className={`text-xs font-bold ${activeAdmin ? 'text-[#12B76A]' : 'text-[#98A2B3]'}`}>
                  {activeAdmin ? 'Online now' : 'Offline'}
                </p>
              </div>
            </div>
          </div>

          <div className='flex-1 overflow-y-auto bg-[radial-gradient(circle_at_1px_1px,rgba(15,23,42,0.055)_1px,transparent_0)] [background-size:24px_24px] p-4 md:p-5'>
            {seller_admin_message && seller_admin_message.length > 0 ? (
              seller_admin_message.map((m, i) => {
                const adminMessage = userInfo._id !== m.senderId

                return (
                  <div
                    key={i}
                    ref={scrollRef}
                    className={`mb-4 flex w-full animate-[messageIn_.28s_ease-out_both] ${
                      adminMessage ? 'justify-start' : 'justify-end'
                    }`}
                  >
                    <div
                      className={`flex max-w-full items-end gap-2 lg:max-w-[78%] ${
                        adminMessage ? 'flex-row' : 'flex-row-reverse'
                      }`}
                    >
                      <img
                        className='h-9 w-9 rounded-[14px] border-2 border-white object-cover shadow-sm'
                        src={adminMessage ? adminImage : userInfo?.image || sellerImage}
                        alt=''
                      />

                      <div
                        className={`rounded-[24px] px-4 py-3 text-sm font-semibold leading-6 shadow-sm ${
                          adminMessage
                            ? 'rounded-bl-md bg-white text-[#101828] border border-[#E6EAF2]'
                            : 'rounded-br-md bg-gradient-to-r from-[#2563EB] to-[#14B8A6] text-white shadow-[0_14px_34px_rgba(37,99,235,0.22)]'
                        }`}
                      >
                        {m.message}
                      </div>
                    </div>
                  </div>
                )
              })
            ) : (
              <div className='flex h-full items-center justify-center text-center'>
                <div>
                  <div className='mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-[30px] bg-white text-4xl text-[#2563EB] shadow-sm'>
                    <FiMessageCircle />
                  </div>

                  <h2 className='text-xl font-black text-[#101828]'>
                    Start a conversation
                  </h2>

                  <p className='mt-2 max-w-sm text-sm font-semibold text-[#667085]'>
                    Send your first message to the support team.
                  </p>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={send} className='flex items-center gap-3 border-t border-[#E6EAF2] bg-white p-4'>
            <input
              required
              value={text}
              onChange={e => setText(e.target.value)}
              className='h-12 w-full rounded-[20px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#101828] outline-none transition-all placeholder:text-[#98A2B3] focus:border-[#2563EB] focus:bg-white focus:shadow-[0_12px_30px_rgba(37,99,235,0.10)]'
              type='text'
              placeholder='Type your message...'
            />

            <button className='flex h-12 min-w-[54px] items-center justify-center rounded-[20px] bg-gradient-to-r from-[#2563EB] to-[#14B8A6] text-white shadow-[0_16px_35px_rgba(37,99,235,0.24)] transition-all duration-300 hover:-translate-y-1'>
              <FiSend />
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default SellerToAdmin