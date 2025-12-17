import "./product-card.css";

export function ProductCard({product}) {
    return (
        <span className="product-card">
            <img src={product.thumbnail} />
            <span classname="product-title">{product.title}</span>
            <span>${product.price}</span>
            <div className="actions">
            <button>
                Details
            </button>
            <button>
                Add to cart
            </button>
            </div>
            
        </span>
    )
}