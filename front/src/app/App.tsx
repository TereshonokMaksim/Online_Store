import { AppRoutes } from "./AppRoutes"
import { UserContextProvider, CartContextProvider } from "../context"


export function App() {
    return (
        <CartContextProvider>
            <UserContextProvider>
                <AppRoutes/>
            </UserContextProvider>
        </CartContextProvider>
    )
}

