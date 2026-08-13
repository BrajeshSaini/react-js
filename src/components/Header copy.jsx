import { Link } from "react-router"

export const Header = () => {
  return (
    <>
      <header className="header">

        <div className="logo">
          <Link to="/">🛍️ MERN SHOP</Link>
        </div>

        <div className="search-box">
          <input type="text" placeholder="Search products..." />

          <button>
            <i className="fa-solid fa-magnifying-glass"></i>
          </button>
        </div>

        <nav className="nav-links">

          <Link to="/">
            <i className="fa-solid fa-house"></i>
            <span>Home</span>
          </Link>

          <Link to="/products">
            <i className="fa-solid fa-box"></i>
            <span>Products</span>
          </Link>

          {/* <Link to="/categories">
            <i className="fa-solid fa-layer-group"></i>
            <span>Categories</span>
          </Link>

          <Link to="/wishlist">
            <i className="fa-regular fa-heart"></i>
            <span>Wishlist</span>
          </Link> */}

          <Link to="/cart" className="cart">
            <i className="fa-solid fa-cart-shopping"></i>
            <span>Cart</span>

            <span className="cart-count">3</span>
          </Link>

          <Link to="/login">
            <i className="fa-regular fa-user"></i>
            <span>Login</span>
          </Link>

          <Link to="/signup" className="signup-btn">
            Signup
          </Link>

        </nav>

      </header>
    </>
  )
}