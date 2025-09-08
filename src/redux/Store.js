import cartsReducer from "../Slices/CartSlice";
import authReducer from "../Slices/authSlice";
import profileReducer from "../Slices/profileSlice";
import {combineReducers} from "@reduxjs/toolkit";

const rootReducer  = combineReducers({
    auth: authReducer,
    profile:profileReducer,
    cart:cartsReducer,
})

export default rootReducer