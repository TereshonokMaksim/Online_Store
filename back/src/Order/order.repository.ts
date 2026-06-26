import { client } from "../client/prismaClient";
import { OrderRepositoryContract } from "./order.types";
import { PrismaErrorCheck } from "../generic";


export const OrderRepository: OrderRepositoryContract = {
    async getAllOrders(userId) {
        try{
            return await client.order.findMany({
                where: {
                    userId: userId
                },
                include: {
                    location: true, 
                    productForOrders: {
                        include: {
                            product: {
                                omit: {
                                    createdAt: true,
                                    count: true,
                                    categoryId: true,
                                    description: true
                                }
                            }
                        }
                    },
                }
            }) 
        }
        catch(error){
            PrismaErrorCheck(error, "getAllOrders");
            throw error
        }
    },
    async getOrderById(orderId) {
        try{
            return client.order.findUnique({where: {id: orderId}, include: {location: true, productForOrders: true, user: true}})
        }
        catch(error){
            PrismaErrorCheck(error, "getOrderById");
            throw error
        }
    },
    async deleteOrder(orderId) {
        try{
            return client.order.delete({where: {id: orderId}, include: {location: true, productForOrders: true, user: true}})
        }
        catch(error){
            PrismaErrorCheck(error, "deleteOrder");
            throw error
        }
    },
    async createOrder(data, locationId, userId) {
        try{
            return await client.order.create({data: {
                customerName: data.customerName,
                customerSurname: data.customerSurname,
                customerPatronymic: data.customerPatronymic,
                customerPhoneNumber: data.customerPhoneNumber,
                customerEmail: data.customerEmail,
                customerComment: data.customerComment,
                deliveryMethod: data.deliveryMethod,
                paymentMethod: data.paymentMethod,
                totalPrice: data.totalPrice,
                totalDiscount: data.totalDiscount,
                userId: userId,
                locationId
            }})
        }
        catch(error){
            PrismaErrorCheck(error, "createOrder", data);
            throw error
        }
    },
    async createOrderLocation(location) {
        try{
            return await client.location.create({data: {
                city: location,
                street: "",
                flatNum: 0,
                active: true,
                houseNum: 0,
                entranceNum: 0
            }})
        }
        catch(error){
            PrismaErrorCheck(error, "createOrderLocation", {location});
            throw error
        }
    },
    async saveOrderProduct(orderId, productId, productCount) {
        try{
            return await client.productForOrder.create({data: {
                orderId: orderId,
                productId: productId,
                count: productCount,
                discount: 0
            }})
        }
        catch(error){
            PrismaErrorCheck(error, "saveOrderProduct", {orderId, productId, productCount});
            throw error
        }
    },
}