import { Request, Response } from "express";
import { Prisma } from "../generated/prisma";
import type { ErrorMessage } from "../generic";
import { AuthMiddlewareLocals } from "../middlewares";


export type Order = Prisma.OrderGetPayload<{}>;
export type OrderFull = Prisma.OrderGetPayload<{
    include: {
        productForOrders: true,
        location: true,
        user: true
    }
}>;
export type SemiOrderFull = Prisma.OrderGetPayload<{
    include: {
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
        location: true
    }
}>;
export type OrderSafe = Prisma.OrderGetPayload<{
    include: {
        productForOrders: true,
        location: true
    }
}>;

export type OrderCreateStart = Prisma.OrderGetPayload<{
    include: {
        productForOrders: true,
        location: true
    }
}>;
type OrderHST = {products: {[key: number]: number}}
export type OrderC = Omit<Order, "id" | "locationId" | "userId">;
export type OrderCreate = OrderC & OrderHST & {location: string}
export type ProductForOrder = Prisma.ProductForOrderGetPayload<{}>
export type Location = Prisma.LocationGetPayload<{}>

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

export interface OrderControllerContract {
    getAllOrders(request: Request<object, ErrorMessage | SemiOrderFull[], object, object, AuthMiddlewareLocals>, response: Response<ErrorMessage | SemiOrderFull[], AuthMiddlewareLocals>): Promise<void>,
    getOrderById(request: Request<{id: string}, ErrorMessage | OrderSafe, object, object, AuthMiddlewareLocals>, response: Response<ErrorMessage | OrderSafe, AuthMiddlewareLocals>): Promise<void>,
    deleteOrder(request: Request<{id: string}, ErrorMessage | OrderSafe, object, object, AuthMiddlewareLocals>, response: Response<ErrorMessage | OrderSafe, AuthMiddlewareLocals>): Promise<void>
    createOrder(request: Request<object, ErrorMessage | Order, OrderCreate, object, AuthMiddlewareLocals>, response: Response<ErrorMessage | Order, AuthMiddlewareLocals>): Promise<void>
    getCities(request: Request<{cityNameStart: string}, ErrorMessage | NPCity[]>, response: Response<ErrorMessage | NPCity[]>): Promise<void>
    getPlaces(request: Request<object, ErrorMessage | NPPost[], object, { cityRef: string, type: "warehouses" | "lockers" }>, response: Response<ErrorMessage | NPPost[]>): Promise<void>
};

export interface OrderServiceContract {
    getAllOrders(userId: number): Promise<SemiOrderFull[]>,
    getOrderById(orderId: number, userId: number): Promise<OrderSafe>,
    deleteOrder(orderId: number, userId: number): Promise<OrderSafe>,
    createOrder(data: OrderCreate, userId: number): Promise<Order>,
    getCities(cityNameStart: string): Promise<NPCity[]>
    getPosts(cityRef: string, type: "warehouses" | "lockers"): Promise<NPPost[]>
};

export interface OrderRepositoryContract {
    getAllOrders(userId: number): Promise<SemiOrderFull[]>,
    getOrderById(orderId: number): Promise<OrderFull | null>,
    deleteOrder(orderId: number): Promise<OrderFull | null>,
    createOrderLocation(location: string): Promise<Location | null>
    createOrder(data: OrderC, locationId: number, userId: number): Promise<Order | null>
    saveOrderProduct(orderId: number, productId: number, productCount: number): Promise<ProductForOrder | null>
}