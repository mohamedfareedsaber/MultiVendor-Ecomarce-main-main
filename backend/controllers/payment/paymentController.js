const mongoose = require('mongoose')
const sellerWallet = require('../../models/sellerWallet')
const withdrowRequest = require('../../models/withdrowRequest')
const { responseReturn } = require('../../utiles/response')
const moment = require('moment')

class paymentController {
  sumAmount(data) {
    return data.reduce((sum, item) => sum + Number(item.amount || 0), 0)
  }

  async getSellerBalance(sellerId) {
    const credits = await sellerWallet.find({
      sellerId: new mongoose.Types.ObjectId(sellerId),
      type: 'credit'
    })

    const pendingWithdraws = await withdrowRequest.find({
      sellerId: new mongoose.Types.ObjectId(sellerId),
      status: 'pending'
    })

    const successWithdraws = await withdrowRequest.find({
      sellerId: new mongoose.Types.ObjectId(sellerId),
      status: 'success'
    })

    const totalAmount = this.sumAmount(credits)
    const pendingAmount = this.sumAmount(pendingWithdraws)
    const withdrawAmount = this.sumAmount(successWithdraws)
    const availableAmount = totalAmount - pendingAmount - withdrawAmount

    return {
      totalAmount,
      pendingAmount,
      withdrawAmount,
      availableAmount,
      pendingWithdraws,
      successWithdraws
    }
  }

  get_seller_payemt_details = async (req, res) => {
    const { sellerId } = req.params

    if (!mongoose.Types.ObjectId.isValid(sellerId)) {
      return responseReturn(res, 400, { message: 'Invalid seller ID' })
    }

    try {
      const balance = await this.getSellerBalance(sellerId)

      return responseReturn(res, 200, {
        totalAmount: balance.totalAmount,
        pendingAmount: balance.pendingAmount,
        withdrowAmount: balance.withdrawAmount,
        availableAmount: balance.availableAmount,
        successWithdrows: balance.successWithdraws,
        pendingWithdrows: balance.pendingWithdraws
      })
    } catch (error) {
      return responseReturn(res, 500, { message: 'Internal server error' })
    }
  }

  withdrowal_request = async (req, res) => {
    const { amount, sellerId } = req.body

    if (!mongoose.Types.ObjectId.isValid(sellerId)) {
      return responseReturn(res, 400, { message: 'Invalid seller ID' })
    }

    const requestedAmount = Number(amount)

    if (!requestedAmount || requestedAmount <= 0) {
      return responseReturn(res, 400, { message: 'Invalid amount' })
    }

    try {
      const balance = await this.getSellerBalance(sellerId)

      if (requestedAmount > balance.availableAmount) {
        return responseReturn(res, 400, {
          message: 'Withdraw amount is greater than available balance'
        })
      }

      const withdrowal = await withdrowRequest.create({
        sellerId: new mongoose.Types.ObjectId(sellerId),
        amount: requestedAmount
      })

      return responseReturn(res, 200, {
        withdrowal,
        message: 'Withdrawal request sent successfully'
      })
    } catch (error) {
      return responseReturn(res, 500, { message: 'Internal server error' })
    }
  }

  get_payment_request = async (req, res) => {
    try {
      const withdrowalRequest = await withdrowRequest.find({ status: 'pending' })
        .populate('sellerId', 'name email shopName')

      return responseReturn(res, 200, { withdrowalRequest })
    } catch (error) {
      return responseReturn(res, 500, { message: 'Internal server error' })
    }
  }

payment_request_confirm = async (req, res) => {
  const { paymentId } = req.body

  if (!mongoose.Types.ObjectId.isValid(paymentId)) {
    return responseReturn(res, 400, { message: 'Invalid payment request ID' })
  }

  const session = await mongoose.startSession()

  try {
    session.startTransaction()

    const payment = await withdrowRequest.findById(paymentId).session(session)

    if (!payment) {
      throw new Error('Withdrawal request not found')
    }

    if (payment.status !== 'pending') {
      throw new Error('Withdrawal request already processed')
    }

    const credits = await sellerWallet.find({
      sellerId: payment.sellerId,
      type: 'credit'
    }).session(session)

    const successWithdraws = await withdrowRequest.find({
      sellerId: payment.sellerId,
      status: 'success'
    }).session(session)

    const totalAmount = credits.reduce(
      (sum, item) => sum + Number(item.amount || 0),
      0
    )

    const withdrawnAmount = successWithdraws.reduce(
      (sum, item) => sum + Number(item.amount || 0),
      0
    )

    const realAvailableAmount = totalAmount - withdrawnAmount

    if (Number(payment.amount) > realAvailableAmount) {
      throw new Error('Seller does not have enough available balance')
    }

    payment.status = 'success'
    await payment.save({ session })

    const now = moment()
    const month = Number(now.format('M'))
    const year = Number(now.format('YYYY'))

    await sellerWallet.create(
      [
        {
          sellerId: payment.sellerId,
          orderId: payment._id,
          amount: payment.amount,
          type: 'debit',
          source: 'withdraw',
          month,
          year
        }
      ],
      { session }
    )

    await session.commitTransaction()

    return responseReturn(res, 200, {
      payment,
      message: 'Withdrawal request confirmed successfully'
    })
  } catch (error) {
    await session.abortTransaction()

    return responseReturn(res, 500, {
      message: error.message || 'Internal server error'
    })
  } finally {
    session.endSession()
  }
}

  payment_request_reject = async (req, res) => {
    const { paymentId, note } = req.body

    if (!mongoose.Types.ObjectId.isValid(paymentId)) {
      return responseReturn(res, 400, { message: 'Invalid payment request ID' })
    }

    try {
      const payment = await withdrowRequest.findByIdAndUpdate(
        paymentId,
        {
          status: 'rejected',
          note: note || ''
        },
        { new: true }
      )

      return responseReturn(res, 200, {
        payment,
        message: 'Withdrawal request rejected'
      })
    } catch (error) {
      return responseReturn(res, 500, { message: 'Internal server error' })
    }
  }
}

module.exports = new paymentController()