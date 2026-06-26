import { UsePost } from "../genericPostHook"; 
import { useUserContext } from "../../../../context";


export interface UseAddressData {
    city: string
    street: string
    houseNum: number
    flatNum: number
    entranceNum: number
}

export interface Address {
    id: number
    city: string
    street: string
    houseNum: number
    flatNum: number
    entranceNum: number
}

export type Help = [
    (credentials: UseAddressData) => Promise<void | Address>,
    {
        isLoading: boolean,
        error: string | null
    }
]

export function UseCreateAddress(): Help{
    const [postReq, {error, data: dat, isLoad}] = UsePost<Address>("users/addresses", {id:-3,city:"",houseNum:0,flatNum:0,entranceNum:0,street:""})
    const {token} = useUserContext()
    async function UseRequest(data: UseAddressData): Promise<void | Address>{
        console.log("POST DATA", data)
        const smth = await postReq(data, "POST", token ? token : undefined)
        return smth
    }
    return [UseRequest, {isLoading: isLoad, error}]
}