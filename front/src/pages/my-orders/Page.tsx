import styles from "./my-orders-page.module.css"
import { Link, useNavigate } from "react-router-dom"
import { useUserContext } from "../../context"
import { UseLoadPage } from "../../shared/hooks"
import { UseGetOrders } from "../../shared/hooks/api/user/get-orders"
import { act, useEffect, useState } from "react"
import { Button, VECTORS } from "../../shared/ui"
import { UseDeleteOrder } from "../../shared/hooks/api"


type d = {
    productForOrders: ({
        product: {
            name: string;
            id: number;
            price: number;
            discount: number;
            media: string;
        };
        id: number;
        discount: number;
        count: number;
        productId: number;
        orderId: number | null;
    })[],
    location: {
        id: number;
        userId: number | null;
        active: boolean;
        city: string;
        street: string;
        houseNum: number;
        flatNum: number;
        entranceNum: number;
    },
    id: number;
    customerName: string;
    customerSurname: string;
    customerPatronymic: string;
    customerPhoneNumber: string;
    customerEmail: string;
    customerComment: string;
    deliveryMethod: string;
    paymentMethod: string;
    totalPrice: number;
    totalDiscount: number;
    userId: number;
    locationId: number;
}[]


export function OrdersCabinetPage(){
    const { logout, token } = useUserContext()
    const {data: orderData, update} = UseGetOrders()
    
    const [currentOrder, setCurrentOrder] = useState(-1)
    const [actualOrders, setActualOrders] = useState<d>([])
    const {update: deleteOrderRequest} = UseDeleteOrder(currentOrder, true)
    console.log("Real data", orderData)

    UseLoadPage()
    useEffect(() => {update(token ? token : "")}, [token])
    useEffect(() => {if (Array.isArray(orderData)) setActualOrders(orderData)}, [orderData])

    const navigate = useNavigate()
    if (!token) {navigate("/")}
    
    async function setClipboard(text: string) {
        const type = "text/plain";
        const clipboardItemData = {
            [type]: text,
        };
        const clipboardItem = new ClipboardItem(clipboardItemData);
        await navigator.clipboard.write([clipboardItem]);
    }

    function deleteOrder(){
        deleteOrderRequest(String(currentOrder))
        if (Array.isArray(actualOrders)){
            const copy = [...actualOrders]
            copy.splice(copy.indexOf(copy.filter((el) => el.id===currentOrder)[0]))
            setActualOrders(copy)
        }
        setCurrentOrder(-1)
    }

    return (
        <div className={styles.page}>
            <div className = {styles.cabinetPageLeft}>
                <h1 className = {styles.cabinetTitle}>ОСОБИСТИЙ КАБІНЕТ</h1>
                <Link className = {styles.linkLeft} to = "/cabinet">КОНТАКТНІ ДАНІ</Link>
                <Link className = {`${styles.linkLeft} ${styles.linkSelected}`} id = "linkSelected" to = "/cabinet_orders">МОЇ ЗАМОВЛЕННЯ</Link>
                <Link className = {styles.linkLeft} to = "/cabinet_addresses">АДРЕСА ДОСТАВКИ</Link>
                <hr/>
                <button className = {styles.linkLeft} onClick = {() => {logout(); navigate("/")}}>ВИЙТИ</button>
            </div>
            <div className = {styles.cabForm}>
                <h2 className = {styles.cabFormHeader}>Мої замовлення</h2>
                {actualOrders ? (Array.isArray(actualOrders) ? (actualOrders.length > 0 ? actualOrders.map(
                    (el) => {
                        if (!("id" in el)) return null
                        const orData = el.productForOrders
                        return (
                            <div className = {styles.orderBody} key = {el.id}>
                                <div className = {styles.orderTitleHeader}>
                                    <div className = {styles.orderHeaderLeft}>
                                        <div className = {styles.orderIndicator}/>
                                        <div className = {styles.orderHeaderBlock}>
                                            <p className = {styles.orderHeaderHeader}>
                                                №{el.id} Заказ від 06.03.2026
                                            </p>
                                            <p className = {styles.orderHeaderValue}>
                                                Оформлення
                                            </p>
                                        </div>
                                        <div className = {styles.orderHeaderBlock}>
                                            <p className = {styles.orderHeaderHeader}>
                                                Номер відправлення
                                            </p>
                                            <p className = {styles.orderHeaderValue}>
                                                {20030040230495 + el.id}
                                            </p>
                                        </div>
                                        <div className = {styles.orderHeaderBlock}>
                                            <p className = {styles.orderHeaderHeader}>
                                                Сума замовлення
                                            </p>
                                            <p className = {styles.orderHeaderValue}>
                                                {Math.round((el.totalPrice - el.totalDiscount) * 100) / 100} $
                                            </p>
                                        </div>
                                    </div>
                                    <div className = {styles.orderHeaderRight}>
                                        {orData.map((el) => {
                                            return <img src={el.product.media} alt="NO IMG????" className = {styles.orderHeaderImg} />
                                        })}
                                        <VECTORS.ArrowDownVector onClick = {
                                            () => {
                                                if (currentOrder == el.id) setCurrentOrder(-1)
                                                else setCurrentOrder(el.id)
                                            }
                                        } className = {(currentOrder == el.id) ? styles.rotateUpsideDown : ""}/>
                                    </div>
                                </div>
                                {(currentOrder == el.id) ? 
                                (
                                <div className = {styles.orderRealBody}>
                                    <div className = {styles.orderTrackerBlock}>
                                        <div className = {styles.orderTrackerTextual}>
                                            <p className = {styles.orderTrackerBadText}>
                                                Номер відправлення: 
                                            </p>
                                            <span className = {styles.orderTrackerNumber}>
                                                {20030040230495 + el.id}
                                            </span>
                                            <VECTORS.CopyIconVector onClick = {() => setClipboard(String(20030040230495 + el.id))}/>
                                        </div>
                                        <div className = {styles.orderTrackerBar}>
                                            <div className = {styles.orderTrackerBg}/>
                                            <div className = {styles.orderTrackerFill}/>
                                            <div className = {styles.orderTrackerPoints}>
                                                <div className = {`${styles.orderTrackingP} ${styles.orderTrackingCompleted}`}>
                                                    <div className = {styles.orderTrackMarker}/>
                                                    <p className = {styles.orderTrackDesc}>Оформлено</p>
                                                </div>
                                                <div className = {styles.orderTrackingP}>
                                                    <div className = {styles.orderTrackMarker}/>
                                                    <p className = {styles.orderTrackDesc}>Збирається</p>
                                                </div>
                                                <div className = {styles.orderTrackingP}>
                                                    <div className = {styles.orderTrackMarker}/>
                                                    <p className = {styles.orderTrackDesc}>У дорозі</p>
                                                </div>
                                                <div className = {styles.orderTrackingP}>
                                                    <div className = {styles.orderTrackMarker}/>
                                                    <p className = {styles.orderTrackDesc}>Доставлено</p>
                                                </div>
                                                <div className = {styles.orderTrackingP}>
                                                    <div className = {styles.orderTrackMarker}/>
                                                    <p className = {styles.orderTrackDesc}>Отримано</p>
                                                </div>
                                            </div>
                                            <VECTORS.DeliveryIconVector className = {styles.delIcon}/>
                                        </div>
                                    </div>
                                    <div className = {styles.actualOrderBody}>
                                        <h2 className = {styles.orderTrackerBadText}>
                                            Інформація про замовлення:
                                        </h2>
                                        <div className = {styles.orderMainData}>
                                            <div className = {styles.orderLeftData}>
                                                <div className = {styles.orderDeliveryData}>
                                                    <h2 className = {styles.orderTrackerBadText}>
                                                        Адреса доставки
                                                    </h2>
                                                    <p className = {styles.orderMainValue}>
                                                        {el.deliveryMethod}
                                                    </p>
                                                    <p className = {styles.orderMainValue}>
                                                        {el.location.city}
                                                    </p>
                                                </div>
                                                <div className = {styles.orderDeliveryData}>
                                                    <h2 className = {styles.orderTrackerBadText}>
                                                        Отримувач
                                                    </h2>
                                                    <p className = {styles.orderMainValue}>
                                                        {el.customerName} {el.customerSurname}
                                                    </p>
                                                    <p className = {styles.orderMainValue}>
                                                        {el.customerPhoneNumber}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className = {styles.verticalOrderLine}/>
                                            <div className = {styles.orderRightData}>
                                                <div className = {styles.orderProds}>
                                                    <div className = {styles.orderProdHeader}>
                                                        <p className = {`${styles.orderProdTitle} ${styles.photoTitle}`}>
                                                            Фото
                                                        </p>
                                                        <p className = {styles.orderProdTitle}>
                                                            Назва
                                                        </p>
                                                        <p className = {styles.orderProdTitle}>
                                                            Ціна
                                                        </p>
                                                        <p className = {styles.orderProdTitle}>
                                                            Кількість
                                                        </p>
                                                        <p className = {`${styles.orderProdTitle} ${styles.summaryTitle}`}>
                                                            Сума
                                                        </p>
                                                    </div>
                                                    {orData.map((pr) => { return (
                                                    <div className = {styles.orderProduct}>
                                                        <img src = {pr.product.media} className = {`${styles.orderProdTitle} ${styles.photoBlock}`}/>
                                                        <p className = {styles.orderProdTitle}>
                                                            {pr.product.name}
                                                        </p>
                                                        {(pr.product.discount > 0) ? (
                                                        <p className = {styles.orderProdTitle}>
                                                            <span className = {styles.ordPrevPrice}>{pr.product.price}$</span>
                                                            <span className = {styles.ordNewPrice}>{pr.product.price - pr.product.discount}$</span>
                                                        </p>
                                                        ) :
                                                        (
                                                        <p className = {styles.orderProdTitle}>
                                                            {pr.product.price}$
                                                        </p>)}
                                                        <p className = {styles.orderProdTitle}>
                                                            {pr.count}
                                                        </p>
                                                        <p className = {`${styles.orderProdTitle} ${styles.summaryTitle}`}>
                                                            {(pr.product.price - pr.product.discount) * pr.count}$
                                                        </p>
                                                    </div>
                                                    )})}
                                                </div>
                                                <div className = {styles.ordAddData}>
                                                    <div className = {styles.ordAddDDD}>
                                                        <p className = {styles.ordTitleAdd}>
                                                            Оплата
                                                        </p>
                                                        <p className = {styles.ordValueAdd}>
                                                            {el.paymentMethod}
                                                        </p>
                                                    </div>
                                                    <div className = {styles.ordAddDDD}>
                                                        <p className = {styles.ordTitleAdd}>
                                                            Доставка
                                                        </p>
                                                        <p className = {styles.ordValueAdd}>
                                                            {el.deliveryMethod}
                                                        </p>
                                                    </div>
                                                    <div className = {styles.ordAddDDD}>
                                                        <p className = {styles.ordTitleAdd}>
                                                            Загальна сума
                                                        </p>
                                                        <p className = {styles.ordValueAdd}>
                                                            {el.totalPrice}$
                                                        </p>
                                                    </div>
                                                    <div className = {styles.ordAddDDD}>
                                                        <p className = {styles.ordTitleAdd}>
                                                            Заощаджено
                                                        </p>
                                                        <p className = {styles.ordValueAdd}>
                                                            {el.totalDiscount}$
                                                        </p>
                                                    </div>
                                                    <div className = {styles.ordAddDDD}>
                                                        <p className = {styles.ordTitleAdd}>
                                                            Разом
                                                        </p>
                                                        <p className = {styles.ordValueAdd}>
                                                            {el.totalPrice - el.totalDiscount}$
                                                        </p>
                                                    </div>
                                                </div>
                                                <Button variant = "secondary" isBgOn = {false} isArrowShown = {false} onClick = {deleteOrder}>СКАСУВАТИ</Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                )
                                : null}
                            </div>
                        )
                    }
                ) : (<div className={styles.notFoundOrders}>
                    <p className = {styles.noOrdersText}>
                        Ви ще не маєте жодних замовлень.
                    </p>
                </div>)
                ) : (<div className={styles.notFoundOrders}>
                    <p className = {styles.noOrdersText}>
                        Ви ще не маєте жодних замовлень.
                    </p>
                </div>)) : 
                (<div className={styles.notFoundOrders}>
                    <p className = {styles.noOrdersText}>
                        Ви ще не маєте жодних замовлень.
                    </p>
                </div>)}
            </div>
        </div>
    )
}