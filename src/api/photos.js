import axios from "axios";

const baseUrl = import.meta.env.VITE_UNSPLASH_URL
const apiKey = import.meta.env.VITE_UNSPLASH_ACCESS_KEY

axios.defaults.baseURL = baseUrl

export const fetchPhotosByQuery = async (query, page) => {
  const per_page = 12;
  const response = await axios.get('/search/photos', {
    params: {
      query,
      page,
      per_page,
      client_id: apiKey,
    }
  })
  return response.data;
}