import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProduct } from '../redux/slices/product/productSlice';

export const Product = () => {

  const product_dispatch = useDispatch()

  useEffect(() => {
    // Now dispatch for get product form api.
    product_dispatch(fetchProduct())
  }, [])

  // show value process
  // const product_selector = useSelector((state) => state.products)
  const { products, status, error } = useSelector( (state) =>  state.products );
  // console.log(products);


  return (
    <>
      <div className="min-h-screen bg-gray-100 py-10">
        <div className="mx-auto max-w-7xl px-4">

          <h1 className="mb-8 text-center text-4xl font-bold">
            Our Products
          </h1>

          {/* Idle */}
          {status === "idle" && (
            <div className="rounded-lg bg-white p-8 text-center shadow">
              Waiting to load products...
            </div>
          )}

          {/* Loading */}
          {status === "loading" && (
            <div className="flex flex-col items-center py-20">

              <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent"></div>

              <p className="mt-4 text-lg font-medium">
                Loading products...
              </p>

            </div>
          )}

          {/* Error */}
          {status === "failed" && (
            <div className="rounded-lg border border-red-300 bg-red-50 p-6 text-center text-red-600 shadow">
              ❌ Failed to load products.
              <br />
              {error && <p className="mt-2">{error}</p>}
            </div>
          )}

          {/* Success */}
          {/* {status} */}
          {status === "successed" && (
            <>
              <p className="mb-6 text-gray-600 text-sm">
                {products.length} Products Found
              </p>

              <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

                {products.map((product) => (
                  <div
                    key={product._id}
                    className="overflow-hidden rounded-xl bg-white shadow transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <img
                      src={product.img}
                      alt={product.title}
                      className="h-56 w-full object-cover"
                    />

                    <div className="p-4">

                      <span className="rounded bg-indigo-100 px-2 py-1 text-xs font-medium text-indigo-700">
                        {product.category}
                      </span>

                      <h2 className="mt-3 text-lg font-bold">
                        {product.title}
                      </h2>

                      <p className="mt-2 text-sm text-gray-500">
                        {product.desc}
                      </p>

                      <div className="mt-4 flex items-center justify-between">

                        <span className="text-xl font-bold text-indigo-600">
                          ₹{product.price}
                        </span>

                        <span
                          className={`rounded px-2 py-1 text-xs font-semibold ${product.stock > 0
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                            }`}
                        >
                          {product.stock > 0
                            ? `${product.stock} In Stock`
                            : "Out of Stock"}
                        </span>

                      </div>

                      <button className="mt-5 w-full rounded-lg bg-indigo-600 py-2 font-medium text-white transition hover:bg-indigo-700">
                        Add to Cart
                      </button>

                    </div>
                  </div>
                ))}

              </div>
            </>
          )}
        </div>
      </div>
    </>
  )
}