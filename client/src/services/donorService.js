import axios from 'axios'

const BASE_URL = '/api/donors'

export const getDonorCount = () => axios.get(BASE_URL)
