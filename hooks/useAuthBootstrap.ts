// hooks/useAuthBootstrap.ts
import { refreshAuthTokens } from "@/lib/auth";
import { useEffect } from "react";

export function useAuthBootstrap() {
    useEffect(() => {
        refreshAuthTokens();
    }, []);
}
