import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export function LiteratureShell({
    children,
    backgroundColor = "#FFF1C7",
}: {
    children: ReactNode;
    backgroundColor?: string;
}) {
    return (
        <div className="relative min-h-screen" style={{ backgroundColor }}>
            <Header position="top" color="dark" />
            {children}
            <Footer />
        </div>
    );
}
