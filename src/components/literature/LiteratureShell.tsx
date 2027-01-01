import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export function LiteratureShell({
    children,
    backgroundColor = "#FFF1C7",
    headerColor = "dark",
}: {
    children: ReactNode;
    backgroundColor?: string;
    headerColor?: "light" | "dark";
}) {
    return (
        <div className="relative min-h-screen" style={{ backgroundColor }}>
            <Header position="top" color={headerColor} />
            {children}
            <Footer backgroundColor={backgroundColor} />
        </div>
    );
}
