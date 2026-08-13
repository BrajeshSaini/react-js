import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux";
import { fetchProduct } from '../redux/slices/product/productSlice';

export const ProductDetails = () =>{

    const product_dispatch = useDispatch();
    useEffect(()=>{
        // Now
        product_dispatch(fetchProduct());
    },[])                                                  // this useEffect call only one time show paas empty array.

    // Now setup or show data in UI 
    const products_selector = useSelector((state)=>state.products)



    return (
        <>
            <h1>Product Details</h1>
        </>
    )
}