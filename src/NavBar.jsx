import { useState } from "react";
import { useCart } from './CartStore';
import { Link, useLocation } from "wouter";

export default function NavBar() {
    const [showNavbar, setShowNavBar] = useState(false);
    const [location] = useLocation();
    const { cart } = useCart();
    const quantity = cart.reduce((total, item) => total + item.quantity, 0);
    //const links = [['/books', 'Shop books'], ['/cart', `Cart (${quantity})`], ['/register', 'Register']];

    return (
        <header className="site-header">
            <nav className="navbar navbar-expand-lg">
                <div className="container">
                    <Link href="/" className="wordmark">Open Shelf <span>Bookstore</span></Link>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"
                        aria-controls="navbarNav"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                        onClick={() => {
                            setShowNavBar(!showNavbar)
                        }}
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className={`collapse navbar-collapse ${showNavbar ? "show" : ""}`} id="navbarNav">
                        <ul className="navbar-nav ms-auto">
                            <li className="nav-item">
                                <Link className={`nav-link ${location === "/" ? "active" : ""}`} aria-current={location === '/' ? 'page' : undefined} href="/">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link className={`nav-link ${location === "/books" ? "active" : ""}`} aria-current={location === '/books' ? 'page' : undefined} href="/books">Shop books</Link>
                            </li>
                            <li className="nav-item">
                                <Link className={`nav-link ${location === "/cart" ? "active" : ""}`} aria-current={location === '/cart' ? 'page' : undefined} href="/cart">{`Cart (${quantity})`}</Link>
                            </li>
                            <li className="nav-item">
                                <Link className={`nav-link ${location === "/register" ? "active" : ""}`} aria-current={location === '/register' ? 'page' : undefined} href="/register">Register</Link>
                            </li>
                        </ul>
                    </div>
                    {/* <div className="d-flex flex-wrap gap-3 gap-md-4">
                    <Link key='/books' href='/books' aria-current={location === '/books' ? 'page' : undefined}>Shop books</Link>
                    <Link key='/cart' href='/cart' aria-current={location === '/cart' ? 'page' : undefined}>{`Cart (${quantity})`}</Link>
                    <Link key='/register' href='/register' aria-current={location === '/register' ? 'page' : undefined}>Register</Link>
                </div> */}
                </div>

            </nav>
        </header>
    );
}