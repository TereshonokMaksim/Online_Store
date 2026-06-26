import styles from "./orders-layout.module.css"
import { OrderSpecificHeader } from "../../components"
import { Main } from "../../components"
import { OrdersFooter } from "../../components"
import { Outlet } from "react-router-dom"


export function OrdersLayout(){
    return (
        <div className = {styles.ordLayout}>
            <OrderSpecificHeader/>
            <Main>
                <Outlet/>
            </Main>
            <OrdersFooter/>
        </div>
    )
}