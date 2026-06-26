import { ErrorResponse } from "react-router-dom";
import { UseAuthFetch } from "../authenticatedGetHook";
import { OrdersOut } from "./creds-out";




export function UseGetOrders(){
    const [getOrders, {data, isLoad, error}] = UseAuthFetch<OrdersOut | ErrorResponse | null>(`orders`, {status: 1, statusText:  "didnt load", data: "What?"})
    return {data, isLoad, error, update: getOrders}
}