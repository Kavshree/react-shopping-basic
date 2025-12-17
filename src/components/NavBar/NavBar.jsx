import {BrowserRouter, Link, Routes, Route, Outlet} from "react-router-dom";

import { Cart } from "../../pages/cart";
import { Orders } from "../../pages/orders";
import { Shop } from "../../pages/shop";
import { Product } from "../../pages/product";
import './Navbar.css'
import { Login } from "../../pages/login";
import { ProtectedRoute } from "../protected-route/protected-route";

export function NavBar() {
    return(
        <>
            <BrowserRouter>
                <nav className="d-flex justify-space-between align-items-center">
                    <Link className="left-menu" to="/">
                        <img width="60" height="60" src="/shop.png" />
                    </Link>
                    <span className="right-menu">
                        <Link to="/shop"> Shop </Link>
                        <Link to="/orders"> Orders </Link>
                        <Link to="/cart"> 
                            <img width="30" height="30" src="/cart.png" /> 
                        </Link>
                        <Link to="/login"> 
                            <span className="bordered p-05">
                                <img width="15" height="15" src="/user.png" /> Login
                            </span>
                        </Link>
                    </span>
                </nav>
                <hr />
                <Outlet />
                <Routes>
                    <Route path="/" element={ <Shop/> } />
                    <Route path="/shop" element={ <Shop/> } />
                    <Route path="/product/:id" element={ <Product/> } />
                    <Route path="/cart" element={ <Cart/> } />
                    <Route path="/orders" element={ 
                        <ProtectedRoute>
                            <Orders/> 
                        </ProtectedRoute>
                    } 
                    />
                    <Route path="/login" element={ <Login/> } />
                    <Route path="*" element={ <Shop/> } />
                </Routes>
            </BrowserRouter>
        </>
    )
}