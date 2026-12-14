import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

/*
    Whenever 'Call API' we need 'middleware', because our api work as 'Asynchronous'. So in react redux main api call karne ke liye
    'createAsyncThunk()' ka use karte hai.

    createAsyncThunk() have some parametter -
    - 1st have 'Name' of this 'createAsyncThunk'
    - 2nd paramenter have 'async function (2nd parametter main is ke undar async function aata hai.)'

    createAsyncThunk('products', async ()=>{ ... })
*/ 


// fetch product api 
export const fetchProduct = createAsyncThunk('products/fetchProducts', async()=>{
    
    
    try {
        // Call api here
        const res = await axios.get('http://localhost:5000/api/product/');

        // Data is automatically parsed into a JavaScript object
        console.log(res);
        console.log(res.data);


        // Now if every product have empty qty (quantity) then - we need to give quantity: 1, every product use map():

        const product_with_qty  = res.data.products.map((product)=>({
            ...product,
            qty:parseInt(1)
        }))
     

        console.log(product_with_qty);

        return product_with_qty;

    } catch (error) {
        console.error('Error fetching data ... ', error);
        
    }
})

// Define init state
const initialState = {
    success: false,
    products: [],
    status: "idle"
}

// Let's create product slice
const productsSlice = createSlice({
    name:'products',
    initialState,
    extraReducers : (bundle) =>{                                                      /* 'extraReducers' when we work on 'Async (Asynchronous)' opration or 'call async' karte or directly call 
                                                                                        karte hai jab UI se ya component se. it take one paramenter name give whatever you like. 

                                                                                        Yah par main builder paramenter or argument liya hai.
                                                                                        
                                                                                        is builder ke under data aayega
                                                                                    */

        bundle
            .addCase(fetchProduct.pending, (state) => {
                state.status = "loading";
            })

            .addCase(fetchProduct.rejected, (state) => {
                state.status = "failed";
            })
            
            .addCase(fetchProduct.fulfilled, (state, action)=>{                  // it take 2 paramtter - 1. State, 2. parametter main two parametter hote hai 1. state and 2. action.
                // after (.) use initialState I think work like interface for redux  
                state.status = 'successed',
                state.products = action.payload
            })

                                                                                    /*      Now add cases  . Ab case kya banta hai aapka -
                                                                                            Ek case banta hai - Response aayega fullfill hoga 

                                                                                            Jab hamre paas promises hote hai to unke 3 state  hote hai -  1). Pendding, 2). Fullfill, and 3). Rejected

                                                                                            1st add fullfile state.
                                                                                    

                                                                                            fullfilled ke case main 
                                                                                    */

    }
})


export default productsSlice.reducer;



/*
    Note for addCase ------

    Why does Redux Toolkit use builder?
    When you use createAsyncThunk, Redux automatically creates three actions for you.

    If your thunk is:

        export const fetchProduct = createAsyncThunk(
            "products/fetchProducts",
            async () => {
                // API Call
            }
        );

    Redux Toolkit creates these actions automatically:

        fetchProduct.pending
        fetchProduct.fulfilled
        fetchProduct.rejected

    Each represents a different stage of the async operation.

        dispatch(fetchProduct())

                 │
                 ▼
              pending
                 │
                 ▼
            API Request
                 │
            ┌────┴────┐
            │         │
          Success   Error
            │         │
            ▼         ▼
        fulfilled  rejected


    ------------------------------------------------------------------------------------------
    
    What does each one mean?

    1. pending 

        Runs immediately when the API call starts.
        
            builder.addCase(fetchProduct.pending, (state) => {
                state.status = "loading";
            });

        Example:

            User clicks "Load Products"

                ↓

            status = "loading"

                ↓

            Show Spinner...

        ----------------------------------------------------------------------------------------

    2. fulfilled

        Runs when the API succeeds.

            builder.addCase(fetchProduct.fulfilled, (state, action) => {
                state.status = "success";
                state.products = action.payload;
            });

        Suppose your API returns:

            {
                "products": [
                    {
                    "title": "iPhone"
                    }
                ]
            }

        If your thunk returns:

            return res.data.products;

        then:

            action.payload

        becomes:

            [
                {
                    title: "iPhone"
                }
            ]

        So:
            
            state.products = action.payload;

        stores the products in Redux.

        ----------------------------------------------------------------------------------------

    3. rejected

        Runs if the API fails.

            builder.addCase(fetchProduct.rejected, (state) => {
                state.status = "failed";
            });
        
        Example:

            Internet Off

                ↓

            API Failed

                ↓

            status = "failed"

                ↓

            Show Error Message

        ----------------------------------------------------------------------------------------

    ------------------------------------------------------------------------------------------

    Why use chaining?

    You could write it like this:

        builder.addCase(fetchProduct.pending, (state) => {
            state.status = "loading";
        });

        builder.addCase(fetchProduct.fulfilled, (state, action) => {
            state.products = action.payload;
        });

        builder.addCase(fetchProduct.rejected, (state) => {
            state.status = "failed";
        });

    This works exactly the same.

    "Redux Toolkit uses chaining because it is shorter and groups related cases together."
                                              --------------------

    ------------------------------------------------------------------------------------------

    What is builder?

    Think of builder as an object with an addCase() method.

    Conceptually, it's similar to:

        const builder = {
            addCase(action, callback) {
                console.log(action.type);
                return this;
            },
        };

    Because addCase() returns the builder object, you can chain another call:

        builder
            .addCase(...)
            .addCase(...)
            .addCase(...);

    This pattern is common in JavaScript libraries.

    ------------------------------------------------------------------------------------------

    An analogy with Express.js

    Express also uses chaining:

        app
            .route("/products")
            .get(getProducts)
            .post(createProduct)
            .put(updateProduct);

    Same idea:

        builder.addCase() → Redux Toolkit
        mail.addAddress() → PHPMailer
        app.route().get().post() → Express

    They all use method chaining to make code more readable.


    ==========================================================================================

*/ 

/* 
    Interview Question - 

    How to perform Async opration with redux tool kit . ya fir  how to call api with redux tool kit.
    Ans. - We use createAsyncThunk() function . ye ek middle ware hota hai jo async opration ko perform karne ke kaam aata hai.

    ex. - 

    export const fetch_products = createAsyncThunk('products', async()=>{
        // Call api here
        const api_res = await fetch("https://dummyjson.com/products");
        // Convert api_res in json format 
        const json_api_res = await api_res.json();
        // return api data
        return json_api_res;    
    })


    for get this data in UI call this function using dispatch in UI with useEffect() Hook it need to call only one time so need to paas empty array in useEffect(()=>{..},[])

    import { useEffect } from 'react';
    import { useDispatch } from 'react-redux';
    import { fetch_products } from './../redux/productSlice';


    export defualt function productSection(){

        useEffect(()=>{
            // Call store or slice or redux from UI using useDispatch()
            const product_dispatch = useDispatch(fetch_products())      // in useDispatch() or hook of react-redux paas create Async Thunk who create in productSlice.js for call api.              
        },[])                                                           // Paas Empty error for call only once.

        // Now get data using selector in UI
        const product_selector = useSelector((state)=>state)
        // Now see what we get data in product_selector form store
        // console.log(products_selector);
/* 
            We get two value from store - cart :  {value: 0}, products : { error: null, items:[], itmes: undefined, status: "successed" }
            So we need products now
*/ 
/*                
        // console.log(products_selector.products)
        // Now see only product items


        // See data in console 
        // console.log(products_selector.products.items)



        return (<>......</>)
    }


*/