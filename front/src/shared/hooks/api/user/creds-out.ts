export interface AuthErrorResponse {
    message: string
}

export interface JWTResponse {
    token: string
}

export type GenericCredentialsOutput<CredentialsType> = [
    (credentials: CredentialsType) => Promise<AuthErrorResponse | JWTResponse>,
    {
        isLoading: boolean,
        error: string | null
    }
]

export interface UseMeOut {
    name: string;
    id: number;
    surname?: string;
    partonymic?: string;
    email: string;
    birthday?: string;
    phoneNumber?: string;
    isAdmin: boolean;
}

export type AddressesOut = {
    id: number,
    active: boolean,
    city: string,
    street: string,
    houseNum: number,
    flatNum: number,
    entranceNum: number,
    userId?: number,
}

export type OrdersOut = {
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
    customerPatronymic: string;
    customerPhoneNumber: string;
    customerSurname: string;
    customerEmail: string;
    customerComment: string;
    deliveryMethod: string;
    paymentMethod: string;
    totalPrice: number;
    totalDiscount: number;
    userId: number;
    locationId: number;
}[]