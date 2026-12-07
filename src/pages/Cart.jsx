import { useSelector, useDispatch } from "react-redux";

import {
    increaseQuantity,
    decreaseQuantity,
    removeFromCart
} from "../redux/cartSlice";

function Cart() {

    const cart = useSelector(state => state.cart);

    const dispatch = useDispatch();

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    const totalAmount = cart.reduce(
        (total, item) => total + item.price * item.quantity, 0
    );

    return (

        <div className="container">

            <h1>My Shopping Cart</h1>

            {cart.length === 0 ? (

                <h2>Your Cart is Empty!</h2>

            ) : (

                <>

                    {cart.map(item => (

                        <div className="cart-item" key={item.id}>

                            <img src={item.image} alt={item.name} />

                            <div>

                                <h3>{item.name}</h3>

                                <p>Price: ₹{item.price}</p>

                                <p>Quantity: {item.quantity}</p>

                                <p>
                                    Total: ₹{item.price * item.quantity}
                                </p>

                                <button
                                    onClick={() => dispatch(decreaseQuantity(item.id))}
                                >
                                    -
                                </button>

                                <button
                                    onClick={() => dispatch(increaseQuantity(item.id))}
                                >
                                    +
                                </button>

                                <button
                                    onClick={() => dispatch(removeFromCart(item.id))}
                                >
                                    Remove
                                </button>

                            </div>

                        </div>

                    ))}

                    <div className="summary">

                        <h2>Cart Summary</h2>

                        <h3>Total Products: {totalItems}</h3>

                        <h3>Total Amount: ₹{totalAmount}</h3>

                    </div>

                </>

            )}

        </div>

    );

}

export default Cart;