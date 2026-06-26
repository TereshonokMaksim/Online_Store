import { useNavigate } from "react-router-dom"
import styles from "./catalog-product-card.module.css"
import { CatalogButton, Price } from "../../../shared/ui"
import { useCartContext } from "../../../context"
import { useEffectEvent, useRef, MouseEvent } from "react"


interface CatalogueProductCardProps {
    image: string,
    title: string,
    price: number,
    discount: number,
    id: number
}

export function CatalogueProductCard(props: CatalogueProductCardProps){
    const {image, title, price, discount, id} = props
    const navigate = useNavigate()
    const {addProduct} = useCartContext()
    const catBut = useRef<HTMLButtonElement>(null)
    function handleProductThrow(event: MouseEvent){
        if (event.target == catBut.current) return
        navigate(`/product/${id}`)
    }

    return (
        <div className = {styles.catalogItem} onClick = {(event) => {handleProductThrow(event)}}>
            <img src={image} alt="drone" className={styles.catalogItem}/>
            <div className = {styles.catalogItemBottom}>
                <div className = {styles.catalogItemDesc}>
                    <h6 className = {styles.catalogItemTitle}>{title}</h6>
                    <Price discount = {discount} price = {price}/>
                </div>
                <CatalogButton ref = {catBut} className={styles.catalogItemCatalog} onClick = {() => {addProduct(id, 1)}}/>
            </div>
        </div>
    )
}