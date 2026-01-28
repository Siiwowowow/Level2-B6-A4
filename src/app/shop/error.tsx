"use client"

import { Button } from "@/components/ui/button";
import { useEffect } from "react";


    export default function ShopError({ error ,reset}: { error: Error & { digest?: string } ,reset: () => void | Promise<void> }) {
    useEffect(() => {
        console.error(error);
    }, [error]);
    return (
        <div>
            <h2>Shop Error</h2>
            <p>{error.message}</p>
            <Button onClick={() => reset()} variant="outline">Reset</Button>
        </div>
    )
}
