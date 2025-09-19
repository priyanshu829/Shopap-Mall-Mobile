import ProtectedRoute from "@/components/common/Protected";
import OrdersScreen from "../protected/orders";
export default function OrdersTabEntry() {
    return (
        <ProtectedRoute>
            <OrdersScreen />
        </ProtectedRoute>
    );
}
