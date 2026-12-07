import { useDispatch } from "react-redux";

import { addToCart } from "../redux/cartSlice";

function ProductCard({ product }) {

    const dispatch = useDispatch();

    const handleAddToCart = () => {

        dispatch(addToCart(product));

        alert("Product added successfully!");

    };

    return (

        <div className="product-card">

            <img src={product.image} alt={product.name} />

            <h3>{product.name}</h3>

            <p>{product.description}</p>

            <h3>₹{product.price}</h3>

            <button onClick={handleAddToCart}>
                Add to Cart
            </button>

        </div>

    );
}

export default ProductCard;