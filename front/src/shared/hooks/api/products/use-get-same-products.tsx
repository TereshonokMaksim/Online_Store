import { Product } from "../../../types"
import { UseGetFetch } from "../genericGetHook"


interface UseGetSameProductsReturn {
    products: Product[] | undefined
    isLoad: boolean
    error: string | null
    update: () => void
}

export function UseGetSameProducts(id: number): UseGetSameProductsReturn {
    const [getProducts, {data: products, isLoad, error}] = UseGetFetch<Product[]>(`products?sameAs=${id}&page=0&perPage=4`, [])
    return {products, isLoad, error, update: getProducts}
}