import {ProductFull} from "../../../types";
import {UseFetch} from "../fetchHook";

interface UseGetProductReturn {
    product: ProductFull | null | undefined;
    isLoad: boolean;
    error: string | null;
    update: (anotherId?: string) => Promise<void | ProductFull>;
}

export function UseGetFullProduct(id: number, dontAutoSend?: boolean): UseGetProductReturn {
    const [getProductReq, {data: product, isLoad, error}] = UseFetch<ProductFull>();
    async function getProduct(anotherId?: number | string){
        return getProductReq(`products/${anotherId ? anotherId : id}?dontSendFull=false`, "GET")
    }
    return {product, isLoad, error, update: getProduct};
}
