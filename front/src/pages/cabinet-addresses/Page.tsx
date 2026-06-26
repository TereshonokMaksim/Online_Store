import styles from "./cabinet-addresses-page.module.css";
import {Button, Input, VECTORS} from "../../shared/ui";
import {Link, useNavigate} from "react-router-dom";
import {useUserContext} from "../../context";
import {useForm} from "react-hook-form";
import {UseCreateAddress, UseAddresses, UseEditAddress} from "../../shared/hooks/api/user";
import {UseLoadPage} from "../../shared/hooks";
import {useEffect, useRef, useState} from "react";
import { Address } from "../../shared/hooks/api/user/create-address";

interface ContactsCabinetFormProps {
	city: string;
	street: string;
	home: number;
	flat: number;
	entrance: number;
    id?: number
}

export function AddressesCabinetPage() {
	const {token, logout} = useUserContext();
	const navigate = useNavigate();
	UseLoadPage();
	console.log("huh");
	const FORM_WIDTH = 636; //px
	const {register, formState, handleSubmit} = useForm<ContactsCabinetFormProps>();
	const [sendCreateReq, {isLoading, error}] = UseCreateAddress();
    const [sendEditReq] = UseEditAddress()
	const {update: addressesGet, adds: addressData} = UseAddresses();
    const [newAddresses, setNewAddresses] = useState<Address[]>([])
    const [allAddresses, setAllAddresses] = useState<Address[]>([])
	useEffect(() => {
		if (!token) {
			navigate("/");
		} else addressesGet(token);
	}, []);
    useEffect(() => {
        let newData: Address[] = []
        if (Array.isArray(addressData)) newData = [...newData, ...addressData]
        if (Array.isArray(newAddresses)) newData = [...newData, ...newAddresses]
        setAllAddresses([...newData])
    }, [addressData, newAddresses])
	console.log(token, "ADDRESS");
	async function onCreateSubmit(data: ContactsCabinetFormProps) {
		// const res = await sendEditReq({partonymic: data.patronymic, name: data.name, surname: data.surname, birthday: `${data.birthday.split("/").toReversed().join("-")}T00:00:00.000Z`, email: data.email, phoneNumber: data.phone})
		const newA = await sendCreateReq({
            city: data.city, 
            street: data.street, 
            houseNum: Number(data.home), 
            flatNum: Number(data.flat), 
            entranceNum: Number(data.entrance)
        });
        setAddressVisible(-2)
        if (newA) setNewAddresses([...newAddresses, newA])
	}
    async function onEditSubmit(data: ContactsCabinetFormProps) {
        if (!data.id) return
        await sendEditReq({
            id: data.id,
            city: data.city, 
            street: data.street, 
            houseNum: Number(data.home), 
            flatNum: Number(data.flat), 
            entranceNum: Number(data.entrance)
        })
        setAddressVisible(-2)
    }
	const [addressVisible, setAddressVisible] = useState<number>(-2);
	const newAddressInputCheck = useRef<HTMLInputElement>(null);

    function openNewAddress(){
        setAddressVisible(-1);
        console.log(newAddressInputCheck)
        if (newAddressInputCheck.current) {newAddressInputCheck.current.checked = true; console.log("ASDIJASIPDJ")}
    }

	const cityError = formState.errors.city?.message;
	const streetError = formState.errors.street?.message;
	const homeError = formState.errors.home?.message;
	const flatError = formState.errors.flat?.message;
	const entranceError = formState.errors.entrance?.message;

	return (
		<div className={styles.page}>
			<div className={styles.cabinetPageLeft}>
				<h1 className={styles.cabinetTitle}>ОСОБИСТИЙ КАБІНЕТ</h1>
				<Link className={styles.linkLeft} to="/cabinet">
					КОНТАКТНІ ДАНІ
				</Link>
				<Link className={styles.linkLeft} to="/cabinet_orders">
					МОЇ ЗАМОВЛЕННЯ
				</Link>
				<Link className={`${styles.linkLeft} ${styles.linkSelected}`} id="linkSelected" to="/cabinet_addresses">
					АДРЕСА ДОСТАВКИ
				</Link>
				<hr />
				<button
					className={styles.linkLeft}
					onClick={() => {
						logout();
						navigate("/");
					}}
				>
					ВИЙТИ
				</button>
			</div>
			<div className={styles.cabFormMain}>
				<h2 className={styles.cabFormHeader}>Адреса доставки</h2>
                {allAddresses && (Array.isArray(allAddresses) ? 
                allAddresses.map((el) => (
                    <form key = {el.id} className={`${styles.cabForm} ${styles.cabFormNew}`} onSubmit={handleSubmit(onEditSubmit)}>
						<div className={styles.cabHeader}>
							<input type="radio" name="addressCurrent" onClick = {() => {setAddressVisible(el.id)}}/>
							<label>м. {el.city}, {el.street}</label>
                            <VECTORS.PencilVector onClick = {() => {setAddressVisible(el.id)}} className = {styles.ultraFormPencil}/>
						</div>
                        <input type="hidden" value = {el.id} {...register("id")}/>
						{addressVisible == el.id && (<div className = {styles.fIC}><Input
							label="Місто"
							placeholder="Місто"
							width={FORM_WIDTH}
							error={cityError}
                            defaultValue={el.city}
							registerData={register("city", {
								required: {
									value: true,
									message: "Місто обов'язкове!",
								},
							})}
						></Input>
                        <p className = {styles.cityList}>Вінниця  Одеса  Харків  Дніпро  Київ  Львів</p>
						<Input
							label="Вулиця"
							placeholder="Вулиця"
                            inputType="text"
							width={FORM_WIDTH}
							error={streetError}
                            defaultValue={el.street}
							registerData={register("street", {
								required: {
									value: true,
									message: "Вулиця обов'язкова!",
								},
							})}
						></Input>
						<Input
							label="Будинок"
							placeholder="Номер будинку"
							inputType="number"
							error={homeError}
							width={FORM_WIDTH}
                            defaultValue={el.houseNum}
							registerData={register("home", {
								required: {
									value: true,
									message: "Будинок обов'язковий!",
								},
							})}
						></Input>
						<Input
							label="Квартира"
							inputType="number"
							placeholder="Номер квартири"
							width={FORM_WIDTH}
							error={flatError}
                            defaultValue={el.flatNum}
							registerData={register("flat", {
								required: {
									value: true,
									message: "Квартира обов'язкова!",
								},
							})}
						></Input>
						<Input
							label="Підїзд"
							inputType="number"
							placeholder="Номер підїзду"
							width={FORM_WIDTH}
							error={entranceError}
                            defaultValue={el.entranceNum}
							registerData={register("entrance", {
								required: {
									value: true,
									message: "Підїзд обов'язковий!",
								},
							})}
						></Input>
						<button className={styles.cabFormButton} type="submit" disabled={!formState.isDirty}>
							ЗБЕРЕГТИ ЗМІНИ
						</button></div>)}
					</form>))
                : null)}
				{(addressVisible == -1) && (
					<form className={`${styles.cabForm} ${styles.cabFormNew}`} onSubmit={handleSubmit(onCreateSubmit)}>
						<div className={styles.cabHeader}>
							<input type="radio" name="addressCurrent" disabled/>
							<label>Нова Адреса</label>
						</div>
						<Input
							label="Місто"
							placeholder="Місто"
							width={FORM_WIDTH}
							error={cityError}
							registerData={register("city", {
								required: {
									value: true,
									message: "Місто обов'язкове!",
								},
							})}
						></Input>
                        <p className = {styles.cityList}>Вінниця  Одеса  Харків  Дніпро  Київ  Львів</p>
						<Input
							label="Вулиця"
							placeholder="Вулиця"
                            inputType="text"
							width={FORM_WIDTH}
							error={streetError}
							registerData={register("street", {
								required: {
									value: true,
									message: "Вулиця обов'язкова!",
								},
							})}
						></Input>
						<Input
							label="Будинок"
							placeholder="Номер будинку"
							inputType="number"
							error={homeError}
							width={FORM_WIDTH}
							registerData={register("home", {
								required: {
									value: true,
									message: "Будинок обов'язковий!",
								},
							})}
						></Input>
						<Input
							label="Квартира"
							inputType="number"
							placeholder="Номер квартири"
							width={FORM_WIDTH}
							error={flatError}
							registerData={register("flat", {
								required: {
									value: true,
									message: "Квартира обов'язкова!",
								},
							})}
						></Input>
						<Input
							label="Підїзд"
							inputType="number"
							placeholder="Номер підїзду"
							width={FORM_WIDTH}
							error={entranceError}
							registerData={register("entrance", {
								required: {
									value: true,
									message: "Підїзд обов'язковий!",
								},
							})}
						></Input>
						<button className={styles.cabFormButton} type="submit" disabled={!formState.isDirty}>
							ЗБЕРЕГТИ ЗМІНИ
						</button>
					</form>
				)}
				<Button
					variant="secondary"
					isArrowShown={false}
					isBgOn={false}
					onClick={openNewAddress}
				>
					+ ДОДАТИ АДРЕСУ
				</Button>
			</div>
		</div>
	);
}
