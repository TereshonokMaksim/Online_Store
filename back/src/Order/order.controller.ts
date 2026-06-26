import { OrderControllerContract } from "./order.types";
import { OrderService } from "./order.service";


export const OrderController: OrderControllerContract = {
    async getAllOrders(request, response){
        try {
            const userId = response.locals.userId;
            response.status(200).json(await OrderService.getAllOrders(userId))
        }
        catch(error){
            console.log(`What happened? getAllOrders Controller crashed!\nError: \n\n${error}`);
            response.status(500).json({message: "Internal Server Error"})
        }
    },
    async getOrderById(request, response) {
        try {
            const userId = response.locals.userId;
            const orderId = request.params.id;
            if (!orderId){
                response.status(400).json({message: "ID is required."});
                return
            };
            if (isNaN(+orderId)){
                response.status(422).json({message: "Invalid order ID."});
                return
            };
            const order = await OrderService.getOrderById(+orderId, userId);
            response.status(200).json(order)
        }
        catch(error){
            if (error instanceof Error){
                if (error.cause == "NOT_FOUND"){
                    response.status(404).json({message: "Order is not found!"});
                    return
                };
                if (error.cause == "FORBIDDEN"){
                    response.status(403).json({message: "Its not your Order!"});
                    return
                }
            };
            console.log(`What happened? getOrderById Controller crashed!\nError: \n\n${error}`);
            response.status(500).json({message: "Internal Server Error"})
        }
    },
    async deleteOrder(request, response) {
        try {
            const userId = response.locals.userId;
            const orderId = request.params.id;
            if (!orderId){
                response.status(400).json({message: "ID is required."});
                return
            };
            if (isNaN(+orderId)){
                response.status(422).json({message: "Invalid order ID."});
                return
            };
            const order = await OrderService.deleteOrder(+orderId, userId);
            response.status(200).json(order)
        }
        catch(error){
            if (error instanceof Error){
                if (error.cause == "NOT_FOUND"){
                    response.status(404).json({message: "Order is not found!"});
                    return
                };
                if (error.cause == "FORBIDDEN"){
                    response.status(403).json({message: "Its not your Order!"});
                    return
                };
                if (error.cause == "BAD_QUERY"){
                    response.status(422).json({"message": "Wrong body data"});
                    return
                }
            };
            console.log(`What happened? getOrderById Controller crashed!\nError: \n\n${error}`);
            response.status(500).json({message: "Internal Server Error"})
        }   
    },
    async createOrder(request, response) {
        try {
            const userId = response.locals.userId;
            const data = request.body
            console.log("DATA: ", data)
            if (!data) {
                response.status(422).json({message: "Invalid body data."});
                return
            }
            const order = await OrderService.createOrder(data, userId);
            response.status(200).json(order)
        }
        catch(error){
            if (error instanceof Error){
                if (error.cause == "NOT_FOUND"){
                    response.status(404).json({message: "Order is not found!"});
                    return
                };
                if (error.cause == "FORBIDDEN"){
                    response.status(403).json({message: "Its not your Order!"});
                    return
                };
                if (error.cause == "BAD_QUERY"){
                    response.status(422).json({"message": "Wrong body data"});
                    return
                }
            };
            console.log(`What happened? getOrderById Controller crashed!\nError: \n\n${error}`);
            response.status(500).json({message: "Internal Server Error"})
        }   
    },
    async getCities(request, response) {
        try{
            const cityNameStart = String(request.params.cityNameStart)
            if (!cityNameStart) {
                response.status(200).json([])
                return
            }
            if (cityNameStart.length < 2) {
                response.status(200).json([]);
                return;
            }
            response.status(200).json(await OrderService.getCities(cityNameStart))
            
        }
        catch (error) {
            console.log(`I just made it, dang it! getCities Controller has died!\nError: \n\n${error}`);
            response.status(500).json({message: "Internal Server Error"})
        }
    },
    async getPlaces(request, response) {
        try{
            const cityRef = String(request.query.cityRef)
            const postType = String(request.query.type)
            // const findBy = String(request.query.findBy)
            if (!cityRef || (postType !== "warehouses" && postType !== "lockers")) {
                response.status(200).json([])
                return
            }
            if (cityRef.length < 4) {
                response.status(200).json([]);
                return;
            }
            response.status(200).json(await OrderService.getPosts(cityRef, postType))
            
        }
        catch (error) {
            console.log(`I just created it and it already broke! getPlaces Controller has died!\nError: \n\n${error}`);
            response.status(500).json({message: "Internal Server Error"})
        }
    },
}