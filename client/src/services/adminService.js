import axios from 'axios'

const BASE_URL = '/api/admin'

export const adminLogin = (credentials) => axios.post(`${BASE_URL}/login`, credentials)
