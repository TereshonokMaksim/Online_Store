import { OrderServiceContract } from "./order.types";
import { OrderRepository } from "./order.repository";
import { NOVA_POST_API_KEY, NOVA_POST_URL, WAREHOUSE_REF, PARCEL_LOCKER_REF } from "../config/novaPost"


export const OrderService: OrderServiceContract = {
    async getAllOrders(userId) {
        return OrderRepository.getAllOrders(userId)
    },
    async getOrderById(orderId, userId) {
        const order = await OrderRepository.getOrderById(orderId);
        if (!order){
            throw new Error("What are you talking about?", {cause: "NOT_FOUND"})
        };
        if (order.user.id != userId){
            throw new Error("You are not the one you try to pretend.", {cause: "FORBIDDEN"})
        };
        const {user, ...allData} = order;
        return allData
    },
    async deleteOrder(orderId, userId) {
        const order = await OrderRepository.getOrderById(orderId);
        if (order?.user?.id != userId){
            throw new Error("You are not the one you try to pretend.", {cause: "FORBIDDEN"})
        };
        const deletedOrder = await OrderRepository.deleteOrder(orderId);
        if (!deletedOrder){
            throw new Error("What are you talking about?", {cause: "NOT_FOUND"})
        };
        const {user, ...allData} = deletedOrder;
        return allData
    },
    async createOrder(data, userId) {
        const {products, location, ...rData} = data
        const locationActual = await OrderRepository.createOrderLocation(location)
        if (!locationActual) throw new Error("What are you locationing about?", {cause: "IDK"})
        const order = await OrderRepository.createOrder(rData, locationActual.id, userId)
        if (!order) throw new Error("What are you ordering about?", {cause: "IDK"})
        for (let productId of Object.keys(products)){
            const pid = +productId
            const pd = products[pid]
            await OrderRepository.saveOrderProduct(order.id, pid, pd!)
        }
        return order
    },
    async getCities(cityNameStart) {
        console.log("API KEY", NOVA_POST_API_KEY)
        const searchString = decodeURIComponent(cityNameStart)
        console.log("Question string", searchString)
        console.log("OG string", cityNameStart)
        const response = await fetch(NOVA_POST_URL, {
            method: 'POST',
            body: JSON.stringify({
                apiKey: NOVA_POST_API_KEY,
                modelName: 'Address',
                calledMethod: 'getCities',
                methodProperties: { 
                    FindByString: searchString, 
                    Limit: "10" 
                }
            })
        });
        const result = await response.json()
        if (!result.success) throw new Error(result.errors[0])
        return result.data
    },
    async getPosts(cityRef, rtype) {
        const ref = rtype === "warehouses" ? WAREHOUSE_REF : PARCEL_LOCKER_REF
        // console.log("API KEY", NOVA_POST_API_KEY)
        // console.log("WH", findBy)
        console.log(`Reference: ${ref}\nFrom type: ${rtype}`)
        const response = await fetch(NOVA_POST_URL, {
            method: 'POST',
            body: JSON.stringify({
                apiKey: NOVA_POST_API_KEY,
                modelName: 'Address',
                calledMethod: 'getWarehouses',
                methodProperties: { 
                    // FindByString: findBy,
                    CityRef: cityRef, 
                    TypeOfWarehouseRef: ref,
                    Limit: "500" 
                }
            })
        });
        const result = await response.json()
        if (!result.success) throw new Error(result.errors[0])
        return result.data
    },
}