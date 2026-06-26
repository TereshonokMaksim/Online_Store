import { useForm } from "react-hook-form"
import styles from "./pass-change-start-form.module.css"
import { PCSFormProps, PCSFormFields } from "./pass-change-start-form.types"
import { forwardRef, useEffect } from "react"
import { Input } from "../../../shared/ui"
import { UsePasschangeEmail } from "../../../shared/hooks/api"
import { useUserContext } from "../../../context"


export const PassChangeStartForm = forwardRef<HTMLFormElement, PCSFormProps>((props: PCSFormProps, ref) => {
    const { setCodeId } = useUserContext()
    const { onSuccess } = props
    const FORM_WIDTH = 388//px
    const {register, formState, handleSubmit, setError} = useForm<PCSFormFields>()
    const [sendPCSReq, {isLoading, error}] = UsePasschangeEmail()
    async function onPCSSubmit(data: PCSFormFields){
        const res = await sendPCSReq(data.email)
        if ("message" in res){
            setError("root", {message: res.message})
            return
        }
        setCodeId(res.idCode)
        onSuccess()
    }
    useEffect(() => {
        if (!error) return;
        setError('root', {message: error})
    }, [error])
    const emailError = formState.errors.email?.message
    return (
        <form onSubmit={handleSubmit(onPCSSubmit)} className = {styles.feedbackForm} ref = {ref} id = "PCSFormElement">
            <Input label="Email" placeholder = "Введіть email" width={FORM_WIDTH} type="email" error={emailError} registerData={register("email", {
                required: {
                    value: true,
                    message: "Адреса електронної скриньки обов'язкове"
                },
                maxLength: {
                    value: 63,
                    message: "Довжина вашої електронної скриньки повинна бути менше 63 символів."
                },
                minLength: {
                    value: 3,
                    message: "Довжина вашої електронної скриньки повинна бути вище 3 символів."
                },
                validate: (value) => {
                    const checkValue1=value.split("@")
                    if (checkValue1.length!=2)return `У електронній адресі може бути тільки одна "@"`
                    if (!checkValue1[1].includes("."))return `Електронна адреса повинна бути прив'язана до доменного імені`
                }
            })}/>
        </form>
    )
})
