import { useNavigate } from "react-router-dom"
import { Button } from "../../shared/ui"
import styles from "./order-confirmed-page.module.css"
import { UseLoadPage } from "../../shared/hooks"


export function OrderConfirmedPage(){
    const navigate = useNavigate()
    UseLoadPage()
    return (
        <div className = {styles.page}>
            <h1 className = {styles.OCTitle}>УСПІХ!</h1>
            <p className = {styles.OCThanks}>Ваше замовлення №{6} прийнято та відправлено на обробку.<br/><br/>Ми сповістимо Вас щойно замовлення буде відправлено.<br/>Дякуємо за довіру!</p>
            <Button variant = "primary" isBgOn = {true} isArrowShown = {false} onClick = {() => {navigate("/")}}>НА ГОЛОВНУ</Button>
        </div>
    )
}