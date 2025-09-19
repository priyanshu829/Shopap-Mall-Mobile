import ProtectedRoute from "@/components/common/Protected";
import CartScreen from "../protected/cart";
export default function CartTabEntry() {
    return (
        <ProtectedRoute>
            <CartScreen />
        </ProtectedRoute>
    );
}
