import io from 'socket.io-client'
const overrideStyle = {
    display: 'flex',
    margin: '0 auto',
    height: '24px',
    justifyContent: 'center',
    alignItems: "center"
}


const production = 'n'
const dev = 'development'

const mode = production

let app_url, api_url


    app_url = 'https://ecommerce.yeniseycloud.com'
    api_url = 'https://ecommerce.yeniseycloud.com'


const socket = io(api_url)

export {
    socket,
    app_url,
    api_url,
    overrideStyle
}