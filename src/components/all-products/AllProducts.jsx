import "./AllProducts.css";
import { ProductCard } from "../product-card/product-card";

export function AllProducts({products}) {
    return (
        <div>
            {products && products.length==0 && 'No products found'}
            {!products && 'loading....'}
            {products && products.length > 0 &&
                <div className="card-list d-flex">
                {
                    products.map(product => (
                        <ProductCard key={product.id} product={product}/>
                    )) 
                }
                </div>
            }
        </div>
    )
}