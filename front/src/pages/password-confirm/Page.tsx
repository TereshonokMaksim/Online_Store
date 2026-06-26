import { useParams } from "react-router-dom";
import { Title, Text } from "../../shared/ui";
import { useEffect } from "react";
import { UseVerifyEmail } from "../../shared/hooks";
import styles from "./password-confirm-page.module.css"


export function PasswordConfirmPage(){
    const params = useParams<{email_code: string}>()
    const [fakeVerify] = UseVerifyEmail()
    useEffect(() => {
        if (!params.email_code) return
        fakeVerify(params.email_code)
    }, [params])
    return (
        <div className = {styles.page}>
            <Title variant = "primary" className = {styles.pageH}>ПОШТУ ПІДВЕРДЖЕНО</Title>
            <Text variant = "primary" className = {styles.pageT}>Ви підтвердили свою пошту успішно, тепер ви можете<br/>продовжити відновлення паролю.</Text>
        </div>
    )
}