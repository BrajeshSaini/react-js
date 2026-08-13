import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './slices/product/productSlice';       /*    give name "cartReducer" or "reducer" or "abc" it not matter because one slice file for one reducer like cart,
   
                                                            for ex. - 
                                                                    🛒 Cart logic → cartSlice.js
                                                                    📦 Products → productSlice.js
                                                                    👤 User/Login → userSlice.js
                                                                    ❤️ Wishlist → wishlistSlice.js
                                                                    📋 Orders → orderSlice.js

                                                                for cart create cartSlice.js
                                                                for product create productSlice.js 
                                                                for user create userSlice.js 
                                                                for login create authSlice.js 
                                                                for Wishlist create wishlistSlice.js 
                                                                for Orders create orderSlice.js 

                                                        */

import authReducer from './slices/auth/authSlice'

const reduxStore = configureStore({
    reducer: {
        products:productsReducer,
        auth: authReducer
    }
})

export default reduxStore;