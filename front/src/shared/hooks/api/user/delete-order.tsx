import { useUserContext } from "../../../../context";
import { UseAuthFetch } from "../authenticatedGetHook";


interface UseDeleteOrderReturn {
	data: any;
	isLoad: boolean;
	error: string | null;
	update: (anotherId?: string) => Promise<void>;
}

export function UseDeleteOrder(id: number, dontAutoSend?: boolean): UseDeleteOrderReturn {
    const {token} = useUserContext()
	const [deleteOrderReq, {data, isLoad, error}] = UseAuthFetch<void>(`orders/${id}`);
    async function deleteOrder(anotherId?: number | string){
        return deleteOrderReq(token as string, "DELETE", `orders/${anotherId ? anotherId : id}`)
    }
    if (!dontAutoSend){
        deleteOrder()
    }
	return {data, isLoad, error, update: deleteOrder};
}
