import products from "../data/products";

import ProductCard from "../components/ProductCard";

function Products() {

    return (

        <div className="container">

            <h1>Our Products</h1>

            <div className="products">

                {products.map(product => (

                    <ProductCard
                        key={product.id}
                        product={product}
                    />

                ))}

            </div>

        </div>

    );

}

export default Products;