import { ErrorResponse } from "react-router-dom";
import { UseAuthFetch } from "../authenticatedGetHook";
import { AddressesOut } from "./creds-out";




export function UseAddresses(){
    const [getAddresses, {data: adds, isLoad, error}] = UseAuthFetch<AddressesOut | ErrorResponse | null>(`users/addresses`, null)
    return {adds, isLoad, error, update: getAddresses}
}