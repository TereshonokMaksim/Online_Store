export interface PCPFormFields{
    newPassword: string
    passwordConfirm: string
}

export interface PCPFormProps{
    onSuccess: () => void
}