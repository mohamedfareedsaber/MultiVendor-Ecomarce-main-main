import axios from 'axios'
const api = axios.create({
    baseURL: 'https://ecommerce.yeniseycloud.com/api'
})
export default api