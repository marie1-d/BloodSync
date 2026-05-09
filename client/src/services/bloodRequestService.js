import axios from 'axios'

const BASE_URL = '/api/blood-request'

export const submitBloodRequest = (data) => axios.post(BASE_URL, data)

export const getAllBloodRequests = () => axios.get(BASE_URL)

export const acceptBloodRequest = (id) => axios.post(`${BASE_URL}/accept/${id}`)

export const deleteBloodRequest = (id) => axios.delete(`${BASE_URL}/${id}`)
