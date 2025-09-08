// const BASE_URL = "http://localhost:5000/api"
const BASE_URL = "https://e-commerce-wguk.onrender.com/api"

// AUTH ENDPOINTS
export const endpoints = {
  SENDOTP_API: BASE_URL + "/auth/sendotp",
  SIGNUP_API: BASE_URL + "/auth/signup",
  LOGIN_API: BASE_URL + "/auth/login",
  RESETPASSTOKEN_API: BASE_URL + "/auth/reset-password-token",
  RESETPASSWORD_API: BASE_URL + "/auth/reset-password",
  ADD_PRODUCT_API: BASE_URL + "/products/add",
  GET_PRODUCT_API: BASE_URL + "/products/get",
}