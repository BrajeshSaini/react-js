import { createSlice } from '@reduxjs/toolkit';

// Store in db
const store_cart_in_db= ()=>{

}

// init
const initialState = {
    items: localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')) : []
}

// Create Slice
const addToCart = createSlice({
    name: 'cart',
    initialState,
    reducers : {

    }
})