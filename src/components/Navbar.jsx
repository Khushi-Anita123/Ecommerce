import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {

    const cart = useSelector(state => state.cart);

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    return (

        <nav className="navbar">

            <h2>ShopEasy</h2>

            <div className="nav-links">

                <Link to="/">Home</Link>

                <Link to="/products">Products</Link>

                <Link to="/about">About</Link>

                <Link to="/cart">Cart ({totalItems})</Link>

            </div>

        </nav>

    );
}

export default Navbar;