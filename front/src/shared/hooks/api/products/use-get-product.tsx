import {Product, ProductFull} from "../../../types";
import {UseFetch} from "../fetchHook";

interface UseGetProductReturn {
	product: ProductFull | Product | null | undefined;
	isLoad: boolean;
	error: string | null;
	update: (anotherId?: string) => Promise<void | Product>;
}

export function UseGetProduct(id: number, dontAutoSend?: boolean): UseGetProductReturn {
	const [getProductReq, {data: product, isLoad, error}] = UseFetch<Product>();
    async function getProduct(anotherId?: number | string){
        return getProductReq(`products/${anotherId ? anotherId : id}?dontSendFull=true`, "GET")
    }
    if (!dontAutoSend){
        getProduct()
    }
	return {product, isLoad, error, update: getProduct};
}
