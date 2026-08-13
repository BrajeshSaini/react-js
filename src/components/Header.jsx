import { Link, useNavigate } from "react-router";
import {
  FiSearch,
  FiHeart,
  FiShoppingCart,
  FiUser,
  FiMenu,
} from "react-icons/fi";
import { HiOutlineSquares2X2 } from "react-icons/hi2";
import { FaShopify } from "react-icons/fa6";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from '../redux/slices/auth/authSlice';


// const Header = () => {
export const Header = () => {


  const navigate = useNavigate();


  const [menuOpen, setMenuOpen] = useState(false);

  const { isAuthenticate, user } = useSelector((state) => state.auth)

  console.log(isAuthenticate);
  console.log(user);

  const logoutDispatch = useDispatch();

  // handle logut
  const handleLogout = () => {
    logoutDispatch(logout());
    Navigate('/login');
  }


  return (
    <header className="sticky top-0 z-50 border-b bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-bold text-indigo-600"
        >
          <FaShopify className="text-3xl" />
          MERN SHOP

        </Link>

        {/* Search */}
        <div className="mx-10 hidden flex-1 lg:flex">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full rounded-lg border border-gray-300 py-2 pl-4 pr-12 outline-none focus:border-indigo-500"
            />

            <button className="absolute right-0 top-0 flex h-full w-12 items-center justify-center rounded-r-lg bg-indigo-600 text-white">
              <FiSearch />
            </button>
          </div>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-6 lg:flex">

          <Link to="/" className="font-medium hover:text-indigo-600">
            Home
          </Link>




          <Link
            to="/products"
            className="font-medium hover:text-indigo-600"
          >
            Products
          </Link>

          {/* <Link
            to="/categories"
            className="flex items-center gap-1 hover:text-indigo-600"
          >
            <HiOutlineSquares2X2 />
            Categories
          </Link>

          <Link
            to="/wishlist"
            className="relative hover:text-red-500"
          >
            <FiHeart className="text-xl" />
          </Link> */}

          <Link
            to="/cart"
            className="relative hover:text-indigo-600"
          >
            <FiShoppingCart className="text-xl" />

            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
              3
            </span>
          </Link>


          {
            isAuthenticate ?
              <>
                <p>
                  Welcome back!
                  <b className="text-capitalize ml-2">
                    {user.name}
                  </b>

                </p>
                <button type="button"

                  className="flex items-center gap-1 hover:text-indigo-600"
                  onClick={handleLogout}
                >
                  {/* <FiUser /> */}
                  Logout
                </button>

              </>

              :
              // <p>
              //   Please log in
              // </p>

              <>
                <Link
                  to="/login"
                  className="flex items-center gap-1 hover:text-indigo-600"
                >
                  <FiUser />
                  Login
                </Link>

                <Link
                  to="/signup"
                  className="rounded-lg bg-indigo-600 px-5 py-2 text-white transition hover:bg-indigo-700"
                >
                  Signup
                </Link>
              </>
          }



        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl lg:hidden"
        >
          <FiMenu />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t bg-white lg:hidden">
          <div className="space-y-4 px-4 py-5">

            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full rounded-lg border py-2 pl-4 pr-10"
              />

              <FiSearch className="absolute right-3 top-3 text-gray-500" />
            </div>

            <Link to="/" className="block">
              Home
            </Link>

            <Link to="/products" className="block">
              Products
            </Link>

            {/* <Link to="/categories" className="block">
              Categories
            </Link>

            <Link to="/wishlist" className="block">
              Wishlist
            </Link> */}

            <Link to="/cart" className="block">
              Cart (3)
            </Link>

            <Link to="/login" className="block">
              Login
            </Link>

            <Link
              to="/signup"
              className="block rounded-lg bg-indigo-600 py-2 text-center text-white"
            >
              Signup
            </Link>

          </div>
        </div>
      )}
    </header>
  );
};
