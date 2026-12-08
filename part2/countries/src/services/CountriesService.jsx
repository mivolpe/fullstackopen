import axios from 'axios'
const baseUrl = 'https://studies.cs.helsinki.fi/restcountries'

const getAll = () => {
  const request = axios.get(`${baseUrl}/api/all`)
  return request.then(response => response.data)
}

const getPerName = (name) => {
    const request = axios.get(`${baseUrl}/api/${name}`)
    return request.then(response => response.data)
}

export default { getAll, getPerName }