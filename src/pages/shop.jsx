import { useEffect, useState } from "react"

import { AllProducts } from "../components/all-products/AllProducts";
import { getAppProducts } from "../services/common-service";

export function Shop() {
     const [products, setProducts] = useState([]);
    useEffect(() => {
        getAppProducts().then(res => {
            setProducts(() => res.data.products);
        })
    }, [])
    return (
        <>
            <AllProducts products={products} />
        </>
    )
}