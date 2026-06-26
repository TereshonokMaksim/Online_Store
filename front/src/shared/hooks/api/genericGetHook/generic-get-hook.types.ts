export type GenericHookOutput<dataType> = [
    (anotherLink?: string) => Promise<void | dataType>,
    {
        data: dataType | undefined,
        isLoad: boolean,
        error: string | null
    }
]