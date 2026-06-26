import {useCartContext, useUserContext} from "../../context";
import {Input, Button, TextArea, VECTORS, IMAGES, Price} from "../../shared/ui";
import {CartEditModal} from "../../components";
import styles from "./order-confirm-page.module.css";
import {useForm} from "react-hook-form";
import {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import { UseCreateOrder } from "../../shared/hooks/api/user/create-order";
import { UseLoadPage } from "../../shared/hooks";
import { SelectNew } from "../../shared/ui/components/select/select";
import { UseFetch } from "../../shared/hooks/api/fetchHook";

export interface OrderConfirmFormProps {
	surname: string;
	name: string;
	patronymic: string;
	phoneNumber: string;
	email: string;
	comment: string;
	city: string;
	place: string;
}export interface City {
    Ref: string;
    Description: string;
}
export interface Warehouse {
    Ref: string;
    Description: string;
    TypeOfWarehouse: string;
    TotalMaxWeightAllowed: string;
    WarehouseStatus: string;
    POSTerminal: string;
    PostalCodeUA: string;
    Schedule: {
        Monday: string;
        Tuesday: string;
        Wednesday: string;
        Thursday: string;
        Friday: string;
        Saturday: string;
        Sunday: string;
    };
}
export interface MakeOrderProps {
    setOpenModal: () => void
}

const POPULAR_CITIES: City[] = [
    { Description: 'Вінниця', Ref: 'db5c88de-391c-11dd-90d9-001a92567626' },
    { Description: 'Київ', Ref: '8d5a980d-391c-11dd-90d9-001a92567626' },
    { Description: 'Харків', Ref: 'db5c88e0-391c-11dd-90d9-001a92567626' },
    { Description: 'Одеса', Ref: 'db5c88d0-391c-11dd-90d9-001a92567626' },
    { Description: 'Дніпро', Ref: 'db5c88f0-391c-11dd-90d9-001a92567626' },
    { Description: 'Львів', Ref: 'db5c88f5-391c-11dd-90d9-001a92567626' },
    { Description: 'Запоріжжя', Ref: 'db5c88c6-391c-11dd-90d9-001a92567626' },
];

export interface NPCity {
    Description: string;
    Ref: string;
    AreaDescription: string;
}

export interface NPPost {
    Description: string;
    Ref: string;
    Number: string;
    CategoryOfWarehouse: string;
}

const JUST_CITIES = [
	'Вінниця',
	'Київ', 
	'Харків', 
	'Одеса', 
	'Дніпро', 
	'Львів', 
	'Запоріжжя'
]

const JUTS_POSTS = {
	"Дніпро": [
		"просп. Слобожанський, 3А",
		"просп. Дмитра Яворницького, 125",
		"Набережна Перемоги, 100 (під’їзд №3)",
		"Набережна Перемоги, 58 (під’їзд №1)",
		"вул. Калинова, 1 (під’їзд №5)",
		"Слобожанський, 8/4 (під’їзд №1)",
		"просп. Олександра Поля, 145",
		"вул. Передова, 511",
		"вул. 20‑річчя Перемоги, 47",
		"вул. Савкіна, 6 (вхід №17)",
		"вул. Юрія Кондратюка, 10 (під’їзд №1)",
		"вул. Криворізька, 12",
		"Донецьке шосе, 123",
		"Донецьке шосе, 131 (вхід №1)",
		"Донецьке шосе, 131 (вхід №3)",
		"вул. Дмитра Кедріна, 36",
		"Шевченківський район (адрес есть, дом уточняется)",
		"вул. Батумська, 11 (частный / банковский терминал NP)",
		"вул. Гагаріна, 104"
	],
	"Київ": [
		"ул. Джона Маккейна, 7",
"ул. Джона Маккейна, 16",
"ул. Саперное Поле, 14/55",
"ул. Василия Тютюнника, 58",
"ул. Дегтярёвская, 62",
"просп. Берестейский, 71А",
"ул. Никольско‑Слободская, 6/2",
"просп. Науки, 50",
"ул. Константиновская, 24",
"ул. Голосеевская, 2",
"ул. Драгомирова, 17",
"ул. Сырецкая, 9",
"просп. Оболонский, 35",
"просп. Бажана, 3",
"ул. Анны Ахматовой, 31",
"ул. Пушкинская, 45/2",
"ул. Здолбуновская, 17",
"ул. Ревуцкого, 26",
"ул. С. Бандеры, 15А",
"ул. Харьковское шоссе, 58",
"ул. Инженерная, 1",
"ул. Амвросия Бучмы, 5",
"ул. Академика Вильямса, 6А",
"просп. Петра Григоренко, 33/44",
"просп. Науки, 94/5",
"ул. Ушинского, 19",
"бул. Леси Украинки, 5",
"ул. Евгения Сверстюка, 11Б",
"ул. Генерала Алмазова, 11",
"просп. Оболонский, 26"
	],
	"other": [
	"просп. Коцюбинського, 78 (біля ТЦ Комфі)",
	"просп. Коцюбинського, 70 (ТЦ ПетроЦентр)",
	"вул. Зодчих, 3 (вхід №3)",
	"вул. Voloshkova, 3‑B",
	"вул. Л. Лук'яненка, 54 (під’їзд №5)",
	"вул. Київська, 29",
	"вул. Київська, 29 (к.11)",
	"вул. Привокзальна, 30",
	"вул. Юності, 11",
	"просп. Юності, 6‑А",
	"просп. Юності, 23",
	"просп. Юності, 25",
	"вул. Василя Порика, 21",
	"вул. Василя Порика, 11",
	"вул. Порика, 31 (під’їзд №3)",
	"вул. Порика, 31 (під’їзд №4)",
	"просп. Юності, 14А",
	"вул. Політехнічна, 2В",
	"просп. Юності, 45Б",
	"просп. Юності, 16Г (під’їзд №1)",
	"вул. 600‑річчя, 1",
	"вул. Келецька, 92 (під’їзд 4)",
	"вул. Кооперативна, 61",
	"вул. Брацлавська, 62",
	"вул. Пирогова, 101",
	"вул. Юності, 27 (Домашній маркет)",
	"вул. Василя Порика, 5а",
	"вул. Чорновола, 29"
]
}

const DELIVERY_METHODS = ["Нова пошта до поштомату", "Нова Пошта до відділення", "Експрес-доставка по Києву", "Нова Пошта кур'єром"];

export function OrderConfirmPage() {
	const {productsFull, productsZipped, totalDiscount, totalFullPrice, setFP, setZP} = useCartContext();
	const [showCartModal, setShowCartModal] = useState(false);
	const FORM_WIDTH = 838; //px
	const SUBFORM_WIDTH = 730;
	const navigate = useNavigate();
	UseLoadPage()
	const {user} = useUserContext()
	const {register, formState, handleSubmit, setError, watch, setValue} = useForm<OrderConfirmFormProps>({
		defaultValues:{
			name: user ? user.name : "",
			surname: user ? user.surname : "",
			patronymic: user ? user.partonymic : "",
			phoneNumber: user ? user.phoneNumber : "",
			email: user ? user.email : ""
		}
	});
	const [activeLockers, setActiveLockers] = useState<string[]>([])
	const [lockType, setLockType] = useState<string>("warehouses")
	const [cityRef, setCityRef] = useState<string>()
	const [creq, {data: cdata, isLoad, error}] = UseFetch<NPCity[]>()
	const [lreq, {data: ldata, isLoad: lisLoad, error: lerror}] = UseFetch<NPPost[]>()
	async function GetCities(cityNameStart: string){
		if (!cityNameStart) return
		await creq(`orders/cities/${encodeURIComponent(cityNameStart)}`, "GET")
	}
	async function GetLockers(cityRefNew?: string){
		await lreq(`orders/places?cityRef=${cityRefNew ? cityRefNew : cityRef}&type=${lockType}`, "GET")
	}
	useEffect(() => {
		const result: {[key: string]: string} = {}
		console.log("21312390", cdata, "l;sdk;laskd")
		if (!cdata) {
			setCitiesToSelect(result)
			return
		}
		for (let d of cdata){
			result[d.Description] = d.Ref
		}
		setCitiesToSelect(result)
	}, [cdata])
	useEffect(() => {
		const result: {[key: string]: string} = {}
		if (!ldata) {
			setLockersToSelect(result)
			return
		}
		for (let d of ldata){
			result[d.Description] = d.Ref
		}
		setLockersToSelect(result)
	}, [ldata])
    const [ORDER_CREATOR] = UseCreateOrder()
	const surnameError = formState.errors.surname?.message;
	const nameError = formState.errors.name?.message;
	const patronymicError = formState.errors.patronymic?.message;
	const phoneNumberError = formState.errors.phoneNumber?.message;
	const emailError = formState.errors.email?.message;
	const commentError = formState.errors.comment?.message;
	const cityError = formState.errors.city?.message;
	const placeError = formState.errors.place?.message;

	const city = watch().city
	const locker = watch().place

	useEffect(() => {
		GetCities(city)
		if (Object.keys(citiesToSelect).includes(city)){
			setCityRef(citiesToSelect[city])
			GetLockers(citiesToSelect[city])
		}
	}, [city])

	useEffect(() => {
		if (!ldata) {
			setActiveLockers([])
			return
		}
		console.log(Object.keys(lockersToSelect))
		const newLockers = Object.keys(lockersToSelect).filter((a) => a.includes(locker)).slice(0, 7)
		console.log("NL", newLockers)
		setActiveLockers(newLockers)
	}, [locker])

	const [citiesToSelect, setCitiesToSelect] = useState<{[key: string]: string}>({})
	const [lockersToSelect, setLockersToSelect] = useState<{[key: string]: string}>({})
	
	function handleSubmitPls(data: OrderConfirmFormProps) {
        const REAL_DATA = {
            customerName: data.name,
            customerSurname: data.surname,
            customerPatronymic: data.patronymic,
            customerEmail: data.email,
            customerPhoneNumber: data.phoneNumber,
            customerComment: data.comment,
            paymentMethod: currentPayment,
            deliveryMethod: currentDelivery,
            location: `${data.city}, ${data.place}`,
            products: {...productsZipped},
            totalDiscount: totalDiscount,
            totalPrice: totalFullPrice}
        console.log("Huh?", REAL_DATA)
        ORDER_CREATOR(REAL_DATA)
        setZP({})
        setFP({})
        navigate("/order_finish")
	}

	const [currentDelivery, setCurrentDelivery] = useState<string>("");
	const [currentPayment, setCurrentPayment] = useState<string>("");
	if (!user) return <div></div>

	return (
		<div className={styles.page}>
			<div className={styles.orderConfirmLeft}>
				<h1 className={styles.ordConfTitle}>Оформити замовлення</h1>
				<form className={styles.ordConfMain} onSubmit={handleSubmit(handleSubmitPls)} id="ABSOLUTELY_NO_PLS">
					<hr />
					<h2>Ваші контактні дані</h2>
					<div className={styles.orderCheckContacts}>
						<Input
							label="Прізвище"
							placeholder="Прізвище"
							width={FORM_WIDTH}
							error={surnameError}
							defaultValue={user.surname}
							registerData={register("surname", {
								required: {
									value: true,
									message: "Прізвище обов'язкове",
								},
								maxLength: {
									value: 255,
									message: "Довжина вашого прізвища повинна бути менше 255 символів.",
								},
								minLength: {
									value: 1,
									message: "Довжина вашого прізвища повинна бути вище 1 символа.",
								}
							})}
						/>
						<Input
							label="Ім'я"
							placeholder="Ім'я"
							width={FORM_WIDTH}
							error={nameError}
							defaultValue={user.name}
							registerData={register("name", {
								required: {
									value: true,
									message: "Ім'я обов'язкове",
								},
								maxLength: {
									value: 255,
									message: "Довжина вашого імені повинна бути менше 255 символів.",
								},
								minLength: {
									value: 1,
									message: "Довжина вашого імені повинна бути вище 1 символа.",
								},
							})}
						/>
						<Input
							label="По батькові"
							placeholder="По батькові"
							width={FORM_WIDTH}
							error={patronymicError}
							defaultValue={user.partonymic}
							registerData={register("patronymic", {
								required: {
									value: true,
									message: "Вказати по батькові обов'язкове",
								},
								maxLength: {
									value: 255,
									message: "Довжина повинна бути менше 255 символів.",
								},
								minLength: {
									value: 1,
									message: "Довжина повинна бути вище 1 символа.",
								},
							})}
						/>
						<Input
							label="Телефон"
							placeholder="+38 0"
							width={FORM_WIDTH}
							type="tel"
							error={phoneNumberError}
							defaultValue={user.phoneNumber}
							registerData={register("phoneNumber", {
								required: {
									value: true,
									message: "Телефон обов'язковий",
								},
								maxLength: {
									value: 15,
									message: "Довжина вашого номеру телефону повинна бути менше 15 символів.",
								},
								minLength: {
									value: 3,
									message: "Довжина вашого номеру телефону повинна бути вище 3 символа.",
								},
								validate: (value) => {
									let newVal = value;
									if (newVal.slice(0, 1) === "+") {
										newVal = newVal.slice(1, newVal.length);
									}
									const newValSS = newVal.split("-");
									let newValFin = [];
									for (let nvss of newValSS) {
										newValFin.push(...nvss.split(" "));
									}
									if (newValFin.includes("")) return "Номер телефону невірний";
									let finalString = newValSS.join("");
									const ALLOWED_SYMBOLS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
									for (let s of ALLOWED_SYMBOLS) {
										finalString = finalString.replaceAll(s, "");
									}
									if (finalString.length > 0) {
										console.log(finalString);
										return `Номер телефону може тільки містити цифри, " " та "-"`;
									}
								},
							})}
						/>
						<Input
							label="E-mail"
							placeholder="E-mail"
							width={FORM_WIDTH}
							type="email"
							error={emailError}
							defaultValue={user.email}
							registerData={register("email", {
								required: {
									value: true,
									message: "Адреса електронної скриньки обов'язкове",
								},
								maxLength: {
									value: 63,
									message: "Довжина вашої електронної скриньки повинна бути менше 63 символів.",
								},
								minLength: {
									value: 3,
									message: "Довжина вашої електронної скриньки повинна бути вище 3 символів.",
								},
								validate: (value) => {
									const checkValue1 = value.split("@");
									if (checkValue1.length != 2) return `У електронній адресі може бути тільки одна "@"`;
									if (!checkValue1[1].includes(".")) return `Електронна адреса повинна бути прив'язана до доменного імені`;
								},
							})}
						/>
						<TextArea
							label="Коментар до замовлення"
							placeholder="Що б ви хотіли уточнити"
							width={FORM_WIDTH}
							error={commentError}
							registerData={register("comment", {
								required: {
									value: true,
									message: "Повідомлення обов'язкове",
								},
								maxLength: {
									value: 2047,
									message: "Довжина вашого повідомлення повинна бути менше 2047 символів.",
								},
								minLength: {
									value: 10,
									message: "Довжина вашого повідомлення повинна бути вище 10 символа.",
								},
							})}
						/>
					</div>
					<hr />
					
										
					<h2>Доставка</h2>
					<div className={styles.orderCheckDelivery}>
						<div className={`${styles.orderCheckInput} ${"Нова пошта до поштомату" === currentDelivery ? styles.orderCheckActive : ""}`}>
							<div className={styles.checkInputHead}>
								<input
									type="radio"
									value="Нова пошта до поштомату"
									name="CurrentDelivery"
									onClick={() => {
										setCurrentDelivery("Нова пошта до поштомату");
										setLockType("lockers")
										setValue("city", "")
										setValue("place", "")
									}}
								/>
								<label>Нова пошта до поштомату</label>
								<VECTORS.NovaPostVector />
							</div>
							{currentDelivery === "Нова пошта до поштомату" && (
								<div className={styles.checkInputBody}>
									<div className={styles.checkBodyCity}>
										<SelectNew options = {Object.keys(citiesToSelect)} label="Місто" placeholder="Ваше місто" error={cityError} registerData={register("city", {required: {value: true, message: "Місто обов'язкове!"}})} width={SUBFORM_WIDTH} />
										<p className={styles.checkBodyCityList}>Вінниця Одеса Харків Дніпро Київ Львів</p>
									</div>
									<SelectNew options={activeLockers} label="Поштомат" placeholder="Поштомат" error={placeError} registerData={register("place", {required: {value: true, message: "Місце обов'язкове!"}})} width={SUBFORM_WIDTH} />
								</div>
							)}
						</div>
						<div className={`${styles.orderCheckInput} ${"Нова Пошта до відділення" === currentDelivery ? styles.orderCheckActive : ""}`}>
							<div className={styles.checkInputHead}>
								<input
									type="radio"
									value="Нова Пошта до відділення"
									name="CurrentDelivery"
									onClick={() => {
										setCurrentDelivery("Нова Пошта до відділення");
										setLockType("warehouses")
										setValue("city", "")
										setValue("place", "")
									}}
								/>
								<label>Нова Пошта до відділення</label>
								<VECTORS.NovaPostVector />
							</div>
							{currentDelivery === "Нова Пошта до відділення" && (
								<div className={styles.checkInputBody}>
									<div className={styles.checkBodyCity}>
										<SelectNew options = {Object.keys(citiesToSelect)} label="Місто" placeholder="Ваше місто" error={cityError} registerData={register("city", {required: {value: true, message: "Місто обов'язкове!"}})} width={SUBFORM_WIDTH} />
										<p className={styles.checkBodyCityList}>Вінниця Одеса Харків Дніпро Київ Львів</p>
									</div>
									<SelectNew options={activeLockers} label="Відділення" placeholder="Відділення" error={placeError} registerData={register("place", {required: {value: true, message: "Місце обов'язкове!"}})} width={SUBFORM_WIDTH} />
								</div>
							)}
						</div>
						<div className={`${styles.orderCheckInput} ${"Експрес-доставка по Києву" === currentDelivery ? styles.orderCheckActive : ""}`}>
							<div className={styles.checkInputHead}>
								<input
									type="radio"
									value="Експрес-доставка по Києву"
									name="CurrentDelivery"
									onClick={() => {
										setCurrentDelivery("Експрес-доставка по Києву");
										setValue("city", "Київ")
										setValue("place", "")
									}}
								/>
								<label>Експрес-доставка по Києву</label>
							</div>
							{currentDelivery === "Експрес-доставка по Києву" && (
								<div className={styles.checkInputBody}>
									<SelectNew options={Object.keys([])} label="Місце" placeholder="Місце" error={placeError} registerData={register("place", {required: {value: true, message: "Місце обов'язкове!"}})} width={SUBFORM_WIDTH} />
								</div>
							)}
						</div>
						<div className={`${styles.orderCheckInput} ${"Нова Пошта кур'єром" === currentDelivery ? styles.orderCheckActive : ""}`}>
							<div className={styles.checkInputHead}>
								<input
									type="radio"
									value="Нова Пошта кур'єром"
									name="CurrentDelivery"
									onClick={() => {
										setCurrentDelivery("Нова Пошта кур'єром");
										setValue("city", "")
										setValue("place", "")
									}}
								/>
								<label>Нова Пошта кур'єром</label>
								<VECTORS.NovaPostVector />
							</div>
							{currentDelivery === "Нова Пошта кур'єром" && (
								<div className={styles.checkInputBody}>
									<div className={styles.checkBodyCity}>
										<SelectNew options = {Object.keys(citiesToSelect)} label="Місто" placeholder="Ваше місто" error={cityError} registerData={register("city", {required: {value: true, message: "Місто обов'язкове!"}})} width={SUBFORM_WIDTH} />
										<p className={styles.checkBodyCityList}>Вінниця Одеса Харків Дніпро Київ Львів</p>
									</div>
									<SelectNew options={Object.keys([])} label="Вулиця та будинок" placeholder="Вулиця та будинок" error={placeError} registerData={register("place", {required: {value: true, message: "Місце обов'язкове!"}})} width={SUBFORM_WIDTH} />
								</div>
							)}
						</div>
					</div>
					<hr />
					<h2>Оплата</h2>
					<div className={styles.orderCheckPayment}>
						<div className={`${styles.orderCheckInput} ${"Оплата при отриманні" === currentPayment ? styles.orderCheckActive : ""}`}>
							<div className={styles.checkInputHead}>
								<input
									type="radio"
									name="CurrentPayment"
									value="Оплата при отриманні"
									onClick={() => {
										setCurrentPayment("Оплата при отриманні");
									}}
								/>
								<label>Оплата при отриманні</label>
							</div>
						</div>
						<div className={`${styles.orderCheckInput} ${("Оплата при отриманні" !== currentPayment && currentPayment != "") ? styles.orderCheckActive : ""}`}>
							<div className={styles.checkInputHead}>
								<input
									type="radio"
									value="Оплатити зараз"
									onClick={() => {
										setCurrentPayment("Оплатити зараз");
									}}
								/>
								<label>Оплатити зараз</label>
								<img src={IMAGES.Methods} />
							</div>
							{(currentPayment !== "Оплата при отриманні" && currentPayment != "") && (
								<div className={styles.checkInputBodyEnd}>
									<label>
										<input
											type="radio"
											name="CurrentPayment"
											value="Карткою онлайн"
											onClick={() => {
												setCurrentPayment("Карткою зараз");
											}}
										/>
										Карткою онлайн
									</label>
									<label>
										<input
											type="radio"
											name="CurrentPayment"
											value="Privat Pay"
											onClick={() => {
												setCurrentPayment("Privat Pay");
											}}
										/>
										Privat Pay
									</label>
									<label>
										<input
											type="radio"
											name="CurrentPayment"
											value="Apple Pay"
											onClick={() => {
												setCurrentPayment("Apple Pay");
											}}
										/>
										Apple Pay
									</label>
									<label>
										<input
											type="radio"
											name="CurrentPayment"
											value="Google pay"
											onClick={() => {
												setCurrentPayment("Google Pay");
											}}
										/>
										Google pay
									</label>
								</div>
							)}
						</div>
					</div>
					<Button
						variant="secondary"
						type="button"
						isArrowShown={false}
						isBgOn={false}
						onClick={() => {
							navigate(-1);
						}}
					>
						ПОВЕРНУТИСЬ
					</Button>
				</form>
			</div>
			<div className ={styles.orderFiller}></div>
			{/* ПРАВАЯ ЧАСТЬ - ПОЛУМОДАЛКА */}
			<div className={styles.orderConfirmRight}>
				<div className={styles.orderConfirmHead}>
					<h3 className={styles.titleCartModal}>Замовлення</h3>
					<VECTORS.PencilVector
						onClick={() => {
							setShowCartModal(true);
						}}
					/>
				</div>
				<div className={styles.orderConfirmBodyM}>
					<div className={styles.productModalContainer}>
						{Object.keys(productsFull).map((id) => {
							const p = productsFull[+id];
							return (
								<div className={styles.productCardCartM} key={id}>
									<img src={p.media} alt="a" className={styles.productImageCartM} />
									<div className={styles.productDescCartM}>
										<div className={styles.productTextsCartM}>
											<h2 className={styles.productTitleCartM}>{p.name}</h2>
											<Price price={p.price} discount={p.discount} />
										</div>
										<span className={styles.productAmountCartM}>{productsZipped[+id]}</span>
									</div>
								</div>
							);
						})}
					</div>
					<hr className={styles.cartModalSplit} />
					<div className={styles.priceBlockModal}>
						{totalDiscount == 0 && (
							<div className={styles.priceBlockPart}>
								<p className={styles.priceBlockName}>Доставка</p>
								<span className={`${styles.priceBlockValue} ${styles.priceBlockFinal}`}>За тарифом перевізника</span>
							</div>
						)}
						<div className={styles.priceBlockPart}>
							<p className={styles.priceBlockName}>Загальна сума</p>
							<span className={`${styles.priceBlockValue} ${totalDiscount ? styles.priceBlockOverline : ""}`}>{totalFullPrice}$</span>
						</div>
						{totalDiscount > 0 && (
							<div className={styles.priceBlockWrap}>
								<div className={styles.priceBlockPart}>
									<p className={styles.priceBlockName}>Заощаджено</p>
									<span className={`${styles.priceBlockValue} ${styles.priceBlockDiscount}`}>{totalDiscount}$</span>
								</div>
								<div className={styles.priceBlockPart}>
									<p className={styles.priceBlockName}>Доставка</p>
									<span className={`${styles.priceBlockValue} ${styles.priceBlockDiscount}`}>За тарифом перевізника</span>
								</div>
								<div className={styles.priceBlockPart}>
									<p className={styles.priceBlockName}>Зі знижкою</p>
									<span className={`${styles.priceBlockValue} ${styles.priceBlockFinal}`}>{totalFullPrice - totalDiscount}$</span>
								</div>
							</div>
						)}
					</div>
					<hr className={styles.cartModalSplit} />
					<div className={styles.buttonBlockModal}>
						<Button
							className={styles.confirmOrderation}
							form="ABSOLUTELY_NO_PLS"
							variant="secondary"
							isArrowShown={false}
							isBgOn={true}
						>
							ПІДТВЕРДИТИ ЗАМОВЛЕННЯ
						</Button>
					</div>
				</div>
			</div>
			<CartEditModal show={showCartModal} setShow={setShowCartModal} />
		</div>
	);
}
