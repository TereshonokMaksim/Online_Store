export type GenericHookOutput<dataType> = [
    (linkEnding: string, method: string, body?: BodyInit, headers?: HeadersInit) => Promise<void | dataType>,
    {
        data: dataType | undefined,
        isLoad: boolean,
        error: string | null
    }
]