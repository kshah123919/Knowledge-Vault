import axios from "axios";
const api=axios.create({
 baseURL: "http://localhost:8000",
 withCredentials: true, //This tells the browser to include your authentication cookies when communicating with your backend.
})

export default api;