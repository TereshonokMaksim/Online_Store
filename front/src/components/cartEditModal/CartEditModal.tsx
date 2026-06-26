import styles from "./cart-edit-modal.module.css";
import {Button, Text, Modal, Price, VECTORS} from "../../shared/ui";
import {CartEditModalProps} from "./cart-edit-modal.types";
import {useCartContext} from "../../context";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Product } from "../../shared/types";


type ProductTableZipped = {
    [key: number]: number;
};

type ProductTableFull = {
    [key: number]: Product;
};

export function CartEditModal(props: CartEditModalProps) {
	const {show, setShow} = props;
    const {productsFull, length, addProduct, productsZipped, removeProduct, totalDiscount, totalFullPrice, setFP, setZP} = useCartContext()
    const [savedZP, setSavedZP] = useState<ProductTableZipped>({})
    const [savedFP, setSavedFP] = useState<ProductTableFull>({})
    function updateSaveData(){
        setSavedZP({...productsZipped})
        setSavedFP({...productsFull})
    }
    function cancelEdit(){
        setZP(savedZP)
        setFP(savedFP)
    }
    useEffect(() => {
        updateSaveData()
        return cancelEdit
    }, [])
	if (!show) {
		return;
	}
    
	if (length) {return (
		<Modal show={show} setVisibility={setShow} doBlurBackground={true} className = {styles.actualCartModal}>
			<h3 className = {styles.titleCartModal}>Редагувати товари</h3>
            <div className = {styles.productModalContainer}>
                {Object.keys(productsFull).map((id) => {const p=productsFull[+id];return (
                    <div className = {styles.productCardCartM} key = {id}>
                        <img src = {p.media} alt="a" className = {styles.productImageCartM} />
                        <div className = {styles.productDescCartM}>
                            <div className = {styles.productTextsCartM}>
                                <h2 className = {styles.productTitleCartM}>{p.name}</h2>
                                <Price price = {p.price} discount = {p.discount}/>
                            </div>
                            <div className = {styles.productControlCartM}>
                                <button className = {styles.productButtonCartM} onClick = {() => {removeProduct(+id, 1)}}>-</button>
                                <span className = {styles.productAmountCartM}>{productsZipped[+id]}</span>
                                <button className = {styles.productButtonCartM} onClick = {() => {addProduct(+id, 1)}}>+</button>
                            </div>
                            <VECTORS.TrashVector onClick= {() => {removeProduct(+id, -1)}}/>
                        </div>
                    </div>
                )})}
            </div>
            <hr/>
            <div className = {styles.priceBlockModal}>
                <div className = {styles.priceBlockPart}>
                    <p className = {styles.priceBlockName}>Загальна сума</p>
                    <span className = {`${styles.priceBlockValue} ${totalDiscount ? styles.priceBlockOverline : ""}`}>{totalFullPrice}$</span>
                </div>
                {totalDiscount && (
                <div className = {styles.priceBlockWrap}>
                    <div className = {styles.priceBlockPart}>
                        <p className = {styles.priceBlockName}>Заощаджено</p>
                        <span className = {`${styles.priceBlockValue} ${styles.priceBlockDiscount}`}>{totalDiscount}$</span>
                    </div>
                    <div className = {styles.priceBlockPart}>
                        <p className = {styles.priceBlockName}>Зі знижкою</p>
                        <span className = {`${styles.priceBlockValue} ${styles.priceBlockFinal}`}>{totalFullPrice - totalDiscount}$</span>
                    </div>
                </div>)}
            </div>
            <hr/>
            <div className = {styles.buttonBlockModal}>
                <Button variant = "secondary" isArrowShown = {false} isBgOn = {false} onClick = {() => {cancelEdit(); setShow(false)}}>СКАСУВАТИ</Button>
                <Button variant = "secondary" isArrowShown = {true} isBgOn = {true} onClick = {() => {updateSaveData(); setShow(false)}}>ЗБЕРЕГТИ</Button>
            </div>
		</Modal>
	)}
    else{return (
		<Modal show={show} setVisibility={setShow} doBlurBackground={false} className = {styles.actualCartModal}>
			<h3 className = {styles.titleCartModal}>Редагувати товари</h3>
            <hr className = {styles.cartModalSplit}/>
            <p className={styles.blankCartText}>Ваш кошик порожній.<br/>Почніть вибирати товари, щоб вони з'явилися тут</p>    
            <hr className = {styles.cartModalSplit}/>
            <div className = {styles.buttonBlockModal}>
                <Button variant = "secondary" isArrowShown = {false} isBgOn = {false} onClick = {() => {setShow(false)}}>ПРОДОВЖИТИ ПОКУПКИ</Button>
            </div>
        </Modal>
    )}
}
