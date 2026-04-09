import axios from 'axios'
import Constants from 'expo-constants'

// Get the IP address of the machine running the Expo dev server
const debuggerHost = Constants.expoConfig?.hostUri; 
const localhost = debuggerHost?.split(':').shift(); 

// Set your server port
const PORT = 3000;

// Create a base URL
// THIS WILL NOT WORK IN A PRODUCTION CONTEXT
const BASE_URL = `http://${localhost}:${PORT}` 

console.log("Connecting to API at:", BASE_URL);

// Create an Axios instance
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export default api;