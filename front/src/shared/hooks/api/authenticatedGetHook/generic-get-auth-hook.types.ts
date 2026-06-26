import { AuthErrorResponse } from "../user/creds-out"


export type GenericHookOutput<dataType> = [
    (token: string, customMethod?: string, anotherEnd?: string) => Promise<void | dataType>,
    {
        data: dataType | undefined | AuthErrorResponse,
        isLoad: boolean,
        error: string | null
    }
]