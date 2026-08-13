import { createSlice } from "@reduxjs/toolkit";

// Define initial value in const variable type name is whatever who you like
const initialState = {                             // here state means initial value kya ha state ki. what is initial value of state
    value: 0
}

// Create slice for add to cart
const addToCart_Slice = createSlice({                 // create Slice is a function but need to define it name in name property here I give name 'cart'
    name: 'cart',                               // this name use in reduxer or 
    initialState,                                  // paas initial value of state. who define in initState object
    reducers: {                                 // Reducer have functions
        addItem: (value_or_state) => {          // I create addItem function and it parametter is alwasy state name give whatever you need. When we call this function paas value in parameter or argument

            value_or_state.value += 1           // jo bhi state hai uski value 1 se increment karte hai .
        },
        // "So here addItem is our action "
        
        /* remove item */ 
        removeItem: (value_or_state) =>{
            value_or_state.value > 0 ? value_or_state.value -= 1 : null
        },

        /* Clear all items */ 
        clearAllItems: (value_or_state) =>{
            value_or_state.value = 0;
        }
    }
})


// Now need to export Action -
export const { addItem, removeItem, clearAllItems } = addToCart_Slice.actions;   // 'addToCart' function ke under jo bhi 'actions' hai unko paas karege. jaha par 'action -> addItem' hai 'addToCart' function main se.

                                                        /*
                                                            Call this action "addItem" in onclick in add to cart button .
                                                            we don't user directly addItem function for use this function we need to use
                                                            dispatch function karte hai yeh ek hook hota hai react-redux ka.

                                                            yeh hum add to cart button

                                                            ===========================================================================

                                                            Now jo data diya hai us se show  bhi karna hoga us ke liye hum "useSelector()" hook ka use karte hai jo ki react-redux ka function hai.

                                                            issue hum "common/cart.jsx" file main show karege.

                                                            like this- 
                                                            const selector = useSelector((state)=>state.cart.value);

                                                            console.log(selector);
                                                        */

// Now take Reducer
export default addToCart_Slice.reducer;            // so this redurcer fatch in store.



/*
    Important Note - 

    this Slice.js file only for addToCart Slice. 
    we not user mulitple slices in one slice.js file 
    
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


    so in this file no need to export like this -

    "export const cartReducer = addToCart_Slice.reducer;"

    we simple user like this -

    "export default addToCart_Slice.reducer;""


    in store.js file - 
    use like this - 

    import  cartReducer  from "./slice";

    also we give whatever name of this slice file because this slice file only for add to card functionality

    so if user like this - 

    import cartReducer from "./slice";
    or
    import reducer from "./slice";
    or
    import abc from "./slice";

    and use here - 

    const ReduxStore = configureStore({
        reducer:{
            cart: cartReducer
            or
            cart: reducer
            or
            cart: abc
        }
    })

    because one slice file use for one reducer.









*/ 

