import React, { useEffect, useState, useRef } from 'react'
import { IoMdClose } from 'react-icons/io'
import { FaList } from 'react-icons/fa'
import { useParams, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { get_sellers } from '../../store/Reducers/chatReducer'
import { BsEmojiSmile } from 'react-icons/bs'
import { FiSend, FiMessageCircle, FiUsers } from 'react-icons/fi'
import adminImage from '../../assets/admin.jpg'
import sellerImage from '../../assets/seller.png'
import toast from 'react-hot-toast'
import {
  send_message_seller_admin,
  messageClear,
  get_admin_message,
  updateSellerMessage
} from '../../store/Reducers/chatReducer'
import { socket } from '../../utils/utils'

const ChatSeller = () => {
  const scrollRef = useRef()

  const { sellerId } = useParams()
  const dispatch = useDispatch()

  const {
    sellers,
    activeSellers,
    seller_admin_message,
    currentSeller,
    successMessage
  } = useSelector(state => state.chat)

  const { userInfo } = useSelector(state => state.auth)

  const [show, setShow] = useState(false)
  const [recevedMessage, setRecevedMessage] = useState('')
  const [text, setText] = useState('')

  useEffect(() => {
    dispatch(get_sellers())
  }, [dispatch])

  const send = e => {
    e.preventDefault()

    if (!text.trim()) return

    dispatch(
      send_message_seller_admin({
        senderId: '',
        receverId: sellerId,
        message: text,
        senderName: 'Myshop support'
      })
    )

    setText('')
  }

  useEffect(() => {
    if (sellerId) {
      dispatch(get_admin_message(sellerId))
    }
  }, [sellerId, dispatch])

  useEffect(() => {
    if (successMessage) {
      socket.emit(
        'send_message_admin_to_seller',
        seller_admin_message[seller_admin_message.length - 1]
      )
      dispatch(messageClear())
    }
  }, [successMessage, dispatch, seller_admin_message])

  useEffect(() => {
    socket.on('receved_seller_message', msg => {
      setRecevedMessage(msg)
    })

    return () => {
      socket.off('receved_seller_message')
    }
  }, [])

  useEffect(() => {
    if (recevedMessage) {
      if (
        recevedMessage.senderId === sellerId &&
        recevedMessage.receverId === ''
      ) {
        dispatch(updateSellerMessage(recevedMessage))
      } else {
        toast.success(recevedMessage.senderName + ' sent a message')
      }
    }
  }, [recevedMessage, sellerId, dispatch])

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [seller_admin_message])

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

          @keyframes messageIn {
            from {
              opacity: 0;
              transform: translateY(8px) scale(.98);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
        `}
      </style>

      <div className='mb-6 flex items-center justify-between animate-[fadeUp_.5s_ease-out_both]'>
        <div>
          <div className='inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-4 py-2 text-xs font-black text-[#2563EB] mb-3'>
            <FiMessageCircle />
            Seller Support Chat
          </div>

          <h1 className='text-3xl md:text-4xl font-black tracking-tight text-[#101828]'>
            Messages
          </h1>

          <p className='mt-2 text-sm md:text-base font-semibold text-[#667085]'>
            Chat with sellers and manage support communication.
          </p>
        </div>

        <button
          onClick={() => setShow(true)}
          className='md:hidden flex h-12 w-12 items-center justify-center rounded-[20px] bg-[#101828] text-white shadow-xl shadow-slate-900/20'
        >
          <FaList />
        </button>
      </div>

      <div className='w-full rounded-[36px] border border-white bg-white/90 p-4 shadow-[0_24px_75px_rgba(15,23,42,0.08)] h-[calc(100vh-190px)] min-h-[620px] animate-[fadeUp_.6s_ease-out_both]'>
        <div className='relative flex h-full w-full overflow-hidden rounded-[30px] border border-[#E6EAF2] bg-[#F8FAFC]'>
          <div
            className={`absolute md:relative z-20 h-full w-[310px] border-r border-[#E6EAF2] bg-white transition-all duration-500 ease-out ${
              show ? 'left-0' : '-left-[330px] md:left-0'
            }`}
          >
            <div className='flex h-[74px] items-center justify-between border-b border-[#E6EAF2] px-5'>
              <div>
                <div className='flex items-center gap-2'>
                  <FiUsers className='text-[#2563EB]' />
                  <h2 className='text-lg font-black text-[#101828]'>
                    Sellers
                  </h2>
                </div>
                <p className='mt-1 text-xs font-bold text-[#98A2B3]'>
                  {sellers?.length || 0} total sellers
                </p>
              </div>

              <button
                onClick={() => setShow(false)}
                className='md:hidden rounded-[14px] bg-[#F8FAFC] border border-[#E6EAF2] p-2 text-[#667085]'
              >
                <IoMdClose />
              </button>
            </div>

            <div className='h-[calc(100%-74px)] overflow-y-auto p-3'>
              {sellers.map((s, i) => {
                const active = sellerId === s._id
                const online = activeSellers.some(a => a.sellerId === s._id)

                return (
                  <Link
                    key={i}
                    to={`/admin/dashboard/chat-sellers/${s._id}`}
                    onClick={() => setShow(false)}
                    className={`group mb-2 flex items-center gap-3 rounded-[24px] p-3 transition-all duration-300 ${
                      active
                        ? 'bg-[#101828] text-white shadow-[0_18px_45px_rgba(16,24,40,0.22)]'
                        : 'bg-white text-[#101828] hover:bg-[#EFF6FF]'
                    }`}
                  >
                    <div className='relative'>
                      <img
                        className='h-12 w-12 rounded-[18px] border-2 border-white object-cover shadow-sm'
                        src={s.image ? s.image : sellerImage}
                        alt={s.name}
                      />

                      {online && (
                        <span className='absolute -right-0.5 -bottom-0.5 h-3.5 w-3.5 rounded-full bg-[#12B76A] ring-4 ring-white' />
                      )}
                    </div>

                    <div className='min-w-0 flex-1'>
                      <h3
                        className={`truncate text-sm font-black ${
                          active ? 'text-white' : 'text-[#101828]'
                        }`}
                      >
                        {s.name}
                      </h3>

                      <p
                        className={`mt-1 text-xs font-bold ${
                          active ? 'text-white/60' : 'text-[#98A2B3]'
                        }`}
                      >
                        {online ? 'Online now' : 'Offline'}
                      </p>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>

          <div className='flex h-full w-full flex-col md:w-[calc(100%-310px)]'>
            <div className='flex h-[74px] items-center justify-between border-b border-[#E6EAF2] bg-white px-4 md:px-5'>
              {sellerId ? (
                <div className='flex items-center gap-3'>
                  <div className='relative'>
                    <img
                      className='h-12 w-12 rounded-[18px] border-2 border-white object-cover shadow-sm'
                      src={
                        currentSeller?.image
                          ? currentSeller.image
                          : sellerImage
                      }
                      alt=''
                    />
                    <span className='absolute -right-0.5 -bottom-0.5 h-3.5 w-3.5 rounded-full bg-[#12B76A] ring-4 ring-white' />
                  </div>

                  <div>
                    <h2 className='text-base font-black text-[#101828]'>
                      {currentSeller?.name}
                    </h2>
                    <p className='text-xs font-bold text-[#12B76A]'>
                      Active seller
                    </p>
                  </div>
                </div>
              ) : (
                <div>
                  <h2 className='text-base font-black text-[#101828]'>
                    Select a seller
                  </h2>
                  <p className='text-xs font-bold text-[#98A2B3]'>
                    Choose a seller to start conversation
                  </p>
                </div>
              )}

              <button
                onClick={() => setShow(true)}
                className='md:hidden flex h-11 w-11 items-center justify-center rounded-[18px] bg-[#101828] text-white'
              >
                <FaList />
              </button>
            </div>

            <div className='flex-1 overflow-y-auto bg-[radial-gradient(circle_at_1px_1px,rgba(15,23,42,0.055)_1px,transparent_0)] [background-size:24px_24px] p-4 md:p-5'>
              {sellerId ? (
                seller_admin_message.map((m, i) => {
                  const sellerMessage = m.senderId === sellerId

                  return (
                    <div
                      key={i}
                      ref={scrollRef}
                      className={`mb-4 flex w-full animate-[messageIn_.28s_ease-out_both] ${
                        sellerMessage ? 'justify-start' : 'justify-end'
                      }`}
                    >
                      <div
                        className={`flex max-w-full items-end gap-2 lg:max-w-[78%] ${
                          sellerMessage ? 'flex-row' : 'flex-row-reverse'
                        }`}
                      >
                        <img
                          className='h-9 w-9 rounded-[14px] border-2 border-white object-cover shadow-sm'
                          src={
                            sellerMessage
                              ? currentSeller?.image || sellerImage
                              : userInfo?.image || adminImage
                          }
                          alt=''
                        />

                        <div
                          className={`rounded-[24px] px-4 py-3 text-sm font-semibold leading-6 shadow-sm ${
                            sellerMessage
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
                <div className='flex h-full flex-col items-center justify-center text-center'>
                  <div className='mb-4 flex h-20 w-20 items-center justify-center rounded-[30px] bg-white text-4xl text-[#2563EB] shadow-sm'>
                    <BsEmojiSmile />
                  </div>

                  <h2 className='text-xl font-black text-[#101828]'>
                    Select seller
                  </h2>

                  <p className='mt-2 max-w-sm text-sm font-semibold text-[#667085]'>
                    Pick a seller from the list to view messages and start a support conversation.
                  </p>
                </div>
              )}
            </div>

            <form
              onSubmit={send}
              className='flex items-center gap-3 border-t border-[#E6EAF2] bg-white p-4'
            >
              <input
                required
                value={text}
                onChange={e => setText(e.target.value)}
                readOnly={!sellerId}
                className='h-12 w-full rounded-[20px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#101828] outline-none transition-all placeholder:text-[#98A2B3] focus:border-[#2563EB] focus:bg-white focus:shadow-[0_12px_30px_rgba(37,99,235,0.10)] disabled:cursor-not-allowed'
                type='text'
                placeholder={
                  sellerId
                    ? 'Type your message...'
                    : 'Select seller to send message'
                }
              />

              <button
                disabled={!sellerId}
                className='flex h-12 min-w-[54px] items-center justify-center rounded-[20px] bg-gradient-to-r from-[#2563EB] to-[#14B8A6] text-white shadow-[0_16px_35px_rgba(37,99,235,0.24)] transition-all duration-300 hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-50'
              >
                <FiSend />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ChatSeller