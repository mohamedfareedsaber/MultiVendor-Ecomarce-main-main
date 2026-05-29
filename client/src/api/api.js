import axios from 'axios'
import { api_url } from '../utils/config'
const api = axios.create({
    baseURL: `https://ecommerce.yeniseycloud.com/api`,
})
export default api