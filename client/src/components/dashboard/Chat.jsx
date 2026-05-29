import React, { useEffect, useState, useRef } from 'react'
import { AiOutlineMessage, AiOutlinePlus } from 'react-icons/ai'
import { GrEmoji } from 'react-icons/gr'
import { IoSend } from 'react-icons/io5'
import { FaList } from 'react-icons/fa'
import { Link, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import io from 'socket.io-client'
import {
  add_friend,
  send_message,
  updateMessage,
  messageClear
} from '../../store/reducers/chatReducer'
import toast from 'react-hot-toast'
import { api_url } from '../../utils/config'

const socket = io(api_url)

const Chat = () => {
  const scrollRef = useRef()
  const dispatch = useDispatch()
  const { sellerId } = useParams()

  const [text, setText] = useState('')
  const [receverMessage, setReceverMessage] = useState('')
  const [activeSeller, setActiveSeller] = useState([])
  const [show, setShow] = useState(false)

  const { userInfo } = useSelector(state => state.auth)
  const {
    fd_messages = [],
    currentFd,
    my_friends = [],
    successMessage
  } = useSelector(state => state.chat)

  useEffect(() => {
    if (userInfo?.id) {
      socket.emit('add_user', userInfo.id, userInfo)
    }
  }, [userInfo])

  useEffect(() => {
    if (userInfo?.id) {
      dispatch(add_friend({
        sellerId: sellerId || '',
        userId: userInfo.id
      }))
    }
  }, [sellerId, userInfo?.id, dispatch])

  const send = () => {
    if (!text.trim()) return

    dispatch(send_message({
      userId: userInfo.id,
      text,
      sellerId,
      name: userInfo.name
    }))

    setText('')
  }

  useEffect(() => {
    socket.on('seller_message', msg => {
      setReceverMessage(msg)
    })

    socket.on('activeSeller', sellers => {
      setActiveSeller(sellers)
    })

    return () => {
      socket.off('seller_message')
      socket.off('activeSeller')
    }
  }, [])

  useEffect(() => {
    if (successMessage && fd_messages.length > 0) {
      socket.emit('send_customer_message', fd_messages[fd_messages.length - 1])
      dispatch(messageClear())
    }
  }, [successMessage, fd_messages, dispatch])

  useEffect(() => {
    if (receverMessage) {
      if (
        sellerId === receverMessage.senderId &&
        userInfo?.id === receverMessage.receverId
      ) {
        dispatch(updateMessage(receverMessage))
      } else {
        toast.success(`${receverMessage.senderName} sent a message`)
        dispatch(messageClear())
      }
    }
  }, [receverMessage, sellerId, userInfo?.id, dispatch])

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [fd_messages])

  return (
    <div className="bg-white rounded-[30px] border border-slate-100 shadow-sm overflow-hidden">
      <div className="w-full flex relative min-h-[560px]">
        {/* Friends Sidebar */}
        <div
          className={`w-[280px] md-lg:absolute md-lg:z-30 bg-white border-r border-slate-100 transition-all md-lg:h-full ${
            show ? 'left-0' : 'md-lg:-left-[350px]'
          }`}
        >
          <div className="h-[72px] px-5 flex items-center gap-3 border-b border-slate-100">
            <div className="w-11 h-11 rounded-2xl bg-[#FFF0EA] text-[#FF6B35] flex items-center justify-center text-2xl">
              <AiOutlineMessage />
            </div>

            <div>
              <h2 className="font-black text-[#111827]">Messages</h2>
              <p className="text-xs text-slate-400">Customer support chat</p>
            </div>
          </div>

          <div className="p-4 flex flex-col gap-2 h-[488px] overflow-y-auto">
            {my_friends.length > 0 ? (
              my_friends.map((friend, i) => {
                const isActive = activeSeller.some(c => c.sellerId === friend.fdId)
                const selected = currentFd?.fdId === friend.fdId

                return (
                  <Link
                    to={`/dashboard/chat/${friend.fdId}`}
                    key={i}
                    onClick={() => setShow(false)}
                    className={`flex gap-3 items-center p-3 rounded-2xl transition ${
                      selected ? 'bg-[#FFF0EA]' : 'hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="w-[42px] h-[42px] rounded-full relative bg-[#F1F5F9] overflow-hidden">
                      {isActive && (
                        <span className="w-[11px] h-[11px] rounded-full bg-green-500 absolute right-1 bottom-1 border-2 border-white z-10" />
                      )}
                      <img src="/images/user.png" alt="" className="w-full h-full object-cover" />
                    </div>

                    <div>
                      <h3 className="font-black text-sm text-[#111827]">
                        {friend.name}
                      </h3>
                      <p className="text-xs text-slate-400">
                        {isActive ? 'Online' : 'Offline'}
                      </p>
                    </div>
                  </Link>
                )
              })
            ) : (
              <div className="text-center text-slate-500 py-10">
                No conversations yet.
              </div>
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className="w-[calc(100%-280px)] md-lg:w-full">
          {currentFd ? (
            <div className="w-full h-full flex flex-col">
              <div className="h-[72px] px-5 flex justify-between items-center border-b border-slate-100">
                <div className="flex gap-3 items-center">
                  <div className="w-[44px] h-[44px] rounded-full relative bg-[#F1F5F9] overflow-hidden">
                    {activeSeller.some(c => c.sellerId === currentFd.fdId) && (
                      <span className="w-[11px] h-[11px] rounded-full bg-green-500 absolute right-1 bottom-1 border-2 border-white z-10" />
                    )}
                    <img src="/images/user.png" alt="" className="w-full h-full object-cover" />
                  </div>

                  <div>
                    <h3 className="font-black text-[#111827]">{currentFd.name}</h3>
                    <p className="text-xs text-slate-400">Seller conversation</p>
                  </div>
                </div>

                <button
                  onClick={() => setShow(!show)}
                  className="w-[42px] hidden md-lg:flex cursor-pointer h-[42px] rounded-2xl justify-center items-center bg-[#111827] text-white"
                >
                  <FaList />
                </button>
              </div>

              <div className="h-[420px] bg-[#F8FAFC] p-5">
                <div className="w-full h-full overflow-y-auto flex flex-col gap-4 pr-2">
                  {fd_messages.map((message, i) => {
                    const isSeller = currentFd?.fdId !== message.receverId

                    return (
                      <div
                        key={i}
                        ref={scrollRef}
                        className={`w-full flex gap-3 items-end text-sm ${
                          isSeller ? 'justify-start' : 'justify-end'
                        }`}
                      >
                        {isSeller && (
                          <img
                            className="w-[32px] h-[32px] rounded-full"
                            src="/images/user.png"
                            alt=""
                          />
                        )}

                        <div
                          className={`max-w-[70%] px-5 py-3 rounded-[22px] ${
                            isSeller
                              ? 'bg-white text-[#111827] rounded-bl-sm'
                              : 'bg-[#FF6B35] text-white rounded-br-sm'
                          }`}
                        >
                          <span>{message.message}</span>
                        </div>

                        {!isSeller && (
                          <img
                            className="w-[32px] h-[32px] rounded-full"
                            src="/images/user.png"
                            alt=""
                          />
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="h-[76px] p-4 flex items-center gap-3 border-t border-slate-100">
                <label className="w-[46px] h-[46px] rounded-full bg-[#F8FAFC] border border-slate-100 flex justify-center items-center cursor-pointer">
                  <AiOutlinePlus />
                  <input className="hidden" type="file" />
                </label>

                <div className="flex-1 h-[46px] rounded-full bg-[#F8FAFC] border border-slate-100 relative">
                  <input
                    value={text}
                    onChange={e => setText(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && send()}
                    type="text"
                    placeholder="Type your message..."
                    className="w-full h-full rounded-full outline-none px-5 pr-12 bg-transparent"
                  />

                  <span className="text-xl right-4 top-1/2 -translate-y-1/2 absolute text-slate-400">
                    <GrEmoji />
                  </span>
                </div>

                <button
                  onClick={send}
                  className="w-[46px] h-[46px] rounded-full bg-[#111827] text-white flex justify-center items-center hover:bg-[#FF6B35] transition text-xl"
                >
                  <IoSend />
                </button>
              </div>
            </div>
          ) : (
            <div
              onClick={() => setShow(true)}
              className="w-full h-[560px] flex flex-col justify-center items-center text-center p-8"
            >
              <div className="w-20 h-20 rounded-3xl bg-[#FFF0EA] text-[#FF6B35] flex items-center justify-center text-4xl mb-5">
                <AiOutlineMessage />
              </div>

              <h3 className="text-3xl font-black text-[#111827]">
                Select a seller
              </h3>

              <p className="text-slate-500 mt-2">
                Choose a conversation from the list to start messaging.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Chat