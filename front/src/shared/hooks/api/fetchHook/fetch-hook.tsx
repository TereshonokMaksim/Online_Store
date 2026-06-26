import { useState } from "react";
import { API_URL } from "../api-url";
import { GenericHookOutput } from "./fetch-hook.types";


export function UseFetch<dataType>(): GenericHookOutput<dataType> {
    const [data, setData] = useState<dataType | undefined>(undefined)
    const [isLoad, setLoad] = useState<boolean>(true)
    const [error, setError] = useState<string| null>(null)
    async function sendFetchRequest(linkEnding: string, method: string, body?: BodyInit, headers?: HeadersInit){
        try {
            setLoad(true)
            const link = `${API_URL}/${linkEnding}`
            const response = await fetch(link, {method: method, body, headers})
            const data = await response.json()
            setData(data)
            return data
        } catch (error) {
            console.error(error)
            if (error instanceof Error) {
                setError(error.message)
            } 
            return error
        } finally{
            setLoad(false)
        }
    }
    return [sendFetchRequest, {data, isLoad, error}]
}