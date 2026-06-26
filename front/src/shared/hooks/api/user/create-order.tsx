import { UsePost } from "../genericPostHook"; 
import { useUserContext } from "../../../../context";


export interface Order {
    customerName: string;
    customerSurname: string, 
    customerPatronymic: string;
    customerPhoneNumber: string;
    customerEmail: string;
    customerComment: string;
    deliveryMethod: string;
    paymentMethod: string;
    totalPrice: number;
    totalDiscount: number;
    products: {
        [key: number]: number;
    },
    location: string;
}

export type Help = [
    (credentials: Order) => Promise<void>,
    {
        isLoading: boolean,
        error: string | null
    }
]

export function UseCreateOrder(): Help{
    const [postReq, {error, data: dat, isLoad}] = UsePost<void>("orders")
    const {token} = useUserContext()
    async function UseRequest(data: Order): Promise<void>{
        const smth = await postReq(data, "POST", token ? token : undefined)
        return smth
    }
    return [UseRequest, {isLoading: isLoad, error}]
}