import {createContext, PropsWithChildren, useContext, useEffect, useEffectEvent, useState} from "react";
import {Product} from "../shared/types";
import {UseGetProduct} from "../shared/hooks/api/products";

/*
	NOTE: if removeProduct gets count of -1, it will delete
	product from hashtable COMPLETELY
*/

type ProductTableZipped = {
	[key: number]: number;
};

type ProductTableFull = {
	[key: number]: Product;
};

interface CartContextContract {
	productsZipped: ProductTableZipped;
	productsFull: ProductTableFull;
	addProduct: (id: number, count?: number) => void;
	removeProduct: (id: number, count?: number) => void;
	totalFullPrice: number;
	totalDiscount: number;
	setZP: (newZP: ProductTableZipped) => void;
	setFP: (newFP: ProductTableFull) => void;
	length: number;
	calcLength: () => void;
}

const CartContext = createContext<CartContextContract | null>(null);

export function CartContextProvider({children}: PropsWithChildren) {
	const [productsZipped, setProductZipped] = useState<ProductTableZipped>({});
	const [productsFull, setProductsFull] = useState<ProductTableFull>({});
	const {update: getProduct} = UseGetProduct(0, true);
	const [length, setLength] = useState(0);
	const [totalDiscount, setTotalDiscount] = useState(0);
	const [totalFullPrice, setTotalFullPrice] = useState(0);

	async function addFullProduct(id: number, autoSave: boolean = true) {
		if (id in productsFull) return;
		const product = await getProduct(String(id));
		if (!product) return;
		if (autoSave) {
			const newFP = {...productsFull};
			newFP[id] = product;
			setProductsFull(newFP);
			setTotalFullPrice(getFullPrice());
			setTotalDiscount(getFullDiscount());
			console.log(id, "was fully added", newFP);
		}
		return product;
	}
	function addProduct(id: number, count?: number) {
		addFullProduct(id);
		if (!count) count = 1;
		const newPZ = {...productsZipped};
		if (id in newPZ) {
			newPZ[id] += count;
		} else newPZ[id] = count;
		setLength(length + count);
		setProductZipped(newPZ);
	}
	function removeProduct(id: number, count?: number) {
		if (!count) count = 1;
		const newPZ = {...productsZipped};
		if (id in newPZ) newPZ[id] -= count;
		if (newPZ[id] <= 0 || count === -1) {
			const newFP = {...productsFull};
			delete newFP[id];
			setProductsFull(newFP);
			delete newPZ[id];
			setLength(length - productsZipped[id]);
		} else setLength(length - count);
		setProductZipped(newPZ);
	}
	function getFullPrice() {
		let end = 0;
		// console.log("CART PRICE COUNT START")
		for (let id of Object.keys(productsFull)) {
			const a = productsFull[+id];
			if (!a) {
				console.log(a, productsFull, +id, productsZipped);
				return end;
			}
			end += a.price * productsZipped[+id];
			// console.log("PROCESSED", a.price, "|||", productsFull[+id], "|||", id)
		}
		// console.log("CART PRICE COUNT END, RESULT", end)
		return end;
	}
	function getFullDiscount() {
		let end = 0;
		for (let id of Object.keys(productsZipped)) {
			const a = productsFull[+id];
			if (!a) return 0;
			console.log(productsFull[+id], "asd", id, productsFull);
			end += a.discount * productsZipped[+id];
		}
		return end;
	}
	function calcLength(){
		const inspecting = Object.values(productsZipped)
		if (inspecting.length === 0) {setLength(0); return}
		const newLen = inspecting.reduce((oldVal, newVal) => oldVal + newVal)
		setLength(newLen)
	}
	function setZP(newZP: ProductTableZipped) {
		setProductZipped(newZP);
		saveToLocal();
		calcLength()
	}
	function setFP(newFP: ProductTableFull) {
		setProductsFull(newFP);
	}
	function saveToLocal() {
		console.log(JSON.stringify(productsZipped));
		localStorage.setItem("zippedProducts", JSON.stringify(productsZipped));
	}
	useEffect(() => {
		async function loadALL() {
			const nAttempt = localStorage.getItem("zippedProducts");
			if (!nAttempt || nAttempt == "{}") return;
			const ZP = JSON.parse(nAttempt);
			setProductZipped(ZP);
			let sum = 0;
			const data: ProductTableFull = {};
			for (let a of Object.keys(ZP)) {
				sum += +(ZP[a] as string);
				const d = await addFullProduct(+a);
				if (d) data[+a] = d;
			}
			setFP(data);
			setLength(sum);
		}
		loadALL();
	}, []);
	useEffect(() => {
		saveToLocal();
	}, [productsZipped]);
	useEffect(() => {
		setTotalFullPrice(getFullPrice());
		setTotalDiscount(getFullDiscount());
	}, [productsFull, productsZipped])
	return (
		<CartContext
			value={{
				productsZipped,
				addProduct,
				removeProduct,
				length,
				productsFull,
				totalFullPrice,
				totalDiscount,
				setFP,
				setZP,
				calcLength
			}}
		>
			{children}
		</CartContext>
	);
}

export function useCartContext(): CartContextContract {
	const newContext = useContext(CartContext);
	if (!newContext) throw new Error("NO CART???");
	return newContext;
}
