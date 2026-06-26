import { UsePost } from "../genericPostHook"; 
import { useUserContext } from "../../../../context";



export interface Address {
    id: number
    city: string
    street: string
    houseNum: number
    flatNum: number
    entranceNum: number
}

export type Help = [
    (credentials: Address) => Promise<void | Address>,
    {
        isLoading: boolean,
        error: string | null
    }
]

export function UseEditAddress(): Help{
    console.log("ASDASD")
    const [postReq, {error, data: dat, isLoad}] = UsePost<Address>("users/addresses", {id:-3,city:"",houseNum:0,flatNum:0,entranceNum:0,street:""})
    const {token} = useUserContext()
    async function UseRequest(data: Address): Promise<void | Address>{
        console.log("POST DATA", data)
        const {id, ...actualData} = data
        const smth = await postReq(actualData, "PATCH", token ? token : undefined, `/${id}`)
        return smth
    }
    return [UseRequest, {isLoading: isLoad, error}]
}