import { useEffect } from "react";
import { GenericHookOutput } from "./generic-get-hook.types";
import { UseFetch } from "../fetchHook";


export function UseGetFetch<dataType>(linkEnding: string, defaultValue?: dataType): GenericHookOutput<dataType> {
    const [reqMaker, {data, isLoad, error}] = UseFetch<dataType>()
    async function getData(anotherData?: string){
        return reqMaker(anotherData ? anotherData : linkEnding, "GET")
    }
    useEffect(() => {
        getData()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
    return [getData, {data, isLoad, error}]
}