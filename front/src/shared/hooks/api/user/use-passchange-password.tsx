import { UsePost } from "../genericPostHook"; 
import { AuthErrorResponse } from "./creds-out";


export type UsePasschangePOutput = [
    (password: string, idCode: string) => Promise<AuthErrorResponse | void>,
    {
        isLoading: boolean,
        error: string | null
    }
]

export function UsePasschangePassword(): UsePasschangePOutput{
    // PCP - Pass Change Password
    const [postPCP, {error, data: dat, isLoad}] = UsePost<{code: number}>("users/password", {"code": 0})
    async function PCERequest(password: string, idCode: string): Promise<AuthErrorResponse | void>{
        const data = await postPCP({password: password}, "PATCH")
        if (!data){
            return {message: "Network error. Try again later."}
        }
        else if ("code" in data){
            let message="";
            if (data.code===400){
                // This shouldnt be possible if form verification works, so its only
                // for those, who go for links directly for no reason
                message="You didn't enter your new password!"
            }
            else if (data.code === 403){
                message = "Ви ще не підтвердили свою електрону скриньку"
            }
            else {
                message = "Network error. Try again later."
            }
            return {message}
        }
        else {
            return 
        }
    }
    return [PCERequest, {isLoading: isLoad, error}]
}