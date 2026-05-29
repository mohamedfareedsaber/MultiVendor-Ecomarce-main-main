const sellerModel = require('../../models/sellerModel')
const { responseReturn } = require('../../utiles/response')

class sellerController {
    
    
    get_seller_request = async (req, res) => {
        const { page, searchValue, parPage } = req.query
        const skipPage = parseInt(parPage) * (parseInt(page) - 1)
        try {
            if (searchValue) {
                //const seller
            } else {
                const sellers = await sellerModel.find({ status: 'pending' }).skip(skipPage).limit(parPage).sort({ createdAt: -1 })
                const totalSeller = await sellerModel.find({ status: 'pending' }).countDocuments()
                responseReturn(res, 200, { totalSeller, sellers })
            }
        } catch (error) {
            responseReturn(res, 500, { error: error.message })
        }
    }
    get_seller = async (req, res) => {
        const { sellerId } = req.params

        try {
            const seller = await sellerModel.findById(sellerId)
            responseReturn(res, 200, { seller })
        } catch (error) {
            responseReturn(res, 500, { error: error.message })
        }
    }
    get_all_sellers = async (req, res) => {
  let { page = 1, parPage = 5, searchValue = '', status = 'all', payment = 'all' } = req.query

  page = parseInt(page)
  parPage = parseInt(parPage)

  const skipPage = parPage * (page - 1)

  try {
    const query = {}

    if (status !== 'all') {
      query.status = status
    }

    if (payment !== 'all') {
      query.payment = payment
    }

    if (searchValue && searchValue.trim() !== '') {
      query.$or = [
        { name: { $regex: searchValue, $options: 'i' } },
        { email: { $regex: searchValue, $options: 'i' } },
        { 'shopInfo.shopName': { $regex: searchValue, $options: 'i' } },
        { 'shopInfo.division': { $regex: searchValue, $options: 'i' } },
        { 'shopInfo.district': { $regex: searchValue, $options: 'i' } }
      ]
    }

    const sellers = await sellerModel
      .find(query)
      .skip(skipPage)
      .limit(parPage)
      .sort({ createdAt: -1 })

    const totalSeller = await sellerModel.countDocuments(query)

    responseReturn(res, 200, {
      sellers,
      totalSeller
    })
  } catch (error) {
    responseReturn(res, 500, { message: error.message })
  }
}

seller_status_update = async (req, res) => {
  const { sellerId, status } = req.body

  try {
    const updateData = { status }

    if (status === 'active') {
      updateData.payment = 'active'
    }

    if (status === 'deactive' || status === 'pending') {
      updateData.payment = 'inactive'
    }

    await sellerModel.findByIdAndUpdate(sellerId, updateData)

    const seller = await sellerModel.findById(sellerId)

    responseReturn(res, 200, {
      seller,
      message: 'seller status update success'
    })
  } catch (error) {
    responseReturn(res, 500, { error: error.message })
  }
}
    get_active_sellers = async (req, res) => {
        let { page, searchValue, parPage } = req.query
        page = parseInt(page)
        parPage = parseInt(parPage)

        const skipPage = parPage * (page - 1)

        try {
            if (searchValue) {
                const sellers = await sellerModel.find({
                    $text: { $search: searchValue },
                    status: 'active'
                }).skip(skipPage).limit(parPage).sort({ createdAt: -1 })

                const totalSeller = await sellerModel.find({
                    $text: { $search: searchValue },
                    status: 'active'
                }).countDocuments()

                responseReturn(res, 200, { totalSeller, sellers })
            } else {
                const sellers = await sellerModel.find({ status: 'active' }).skip(skipPage).limit(parPage).sort({ createdAt: -1 })
                const totalSeller = await sellerModel.find({ status: 'active' }).countDocuments()
                responseReturn(res, 200, { totalSeller, sellers })
            }

        } catch (error) {
            console.log('active seller get ' + error.message)
        }
    }

    get_deactive_sellers = async (req, res) => {
        let { page, searchValue, parPage } = req.query
        page = parseInt(page)
        parPage = parseInt(parPage)

        const skipPage = parPage * (page - 1)

        try {
            if (searchValue) {
                const sellers = await sellerModel.find({
                    $text: { $search: searchValue },
                    status: 'deactive'
                }).skip(skipPage).limit(parPage).sort({ createdAt: -1 })

                const totalSeller = await sellerModel.find({
                    $text: { $search: searchValue },
                    status: 'deactive'
                }).countDocuments()

                responseReturn(res, 200, { totalSeller, sellers })
            } else {
                const sellers = await sellerModel.find({ status: 'deactive' }).skip(skipPage).limit(parPage).sort({ createdAt: -1 })
                const totalSeller = await sellerModel.find({ status: 'deactive' }).countDocuments()
                responseReturn(res, 200, { totalSeller, sellers })
            }

        } catch (error) {
            console.log('active seller get ' + error.message)
        }
    }
}

module.exports = new sellerController()