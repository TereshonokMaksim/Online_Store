import { UsePost } from "../genericPostHook"; 
import { AuthErrorResponse } from "./creds-out";


export type UsePasschangeOutput = [
    (email: string) => Promise<AuthErrorResponse | {idCode: string}>,
    {
        isLoading: boolean,
        error: string | null
    }
]

export function UsePasschangeEmail(): UsePasschangeOutput{
    // PCE - Pass Change Email
    const [postPCE, {error, data: dat, isLoad}] = UsePost<{idCode: string}>("users/password", {idCode: ""})
    async function PCERequest(email: string): Promise<AuthErrorResponse | {idCode: string}>{
        const data = await postPCE({email: email})
        if (!data){
            return {message: "Network error. Try again later."}
        }
        else if ("code" in data){
            let message="";
            if (data.code===400){
                // This shouldnt be possible if form verification works, so its only
                // for those, who go for links directly for no reason
                message="You didn't enter your email!"
            }
            else {
                message = "Network error. Try again later."
            }
            return {message}
        }
        else {
            return {idCode: data.idCode}
        }
    }
    return [PCERequest, {isLoading: isLoad, error}]
}