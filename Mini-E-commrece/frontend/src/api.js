import axios from 'axios';

// Scope account headers to the store's own API.
export default axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000',
  timeout: 15000
});
