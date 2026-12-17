"use client";

import { useLayoutEffect, useRef, useState } from "react";

const baseFontSize = 20;

export function ResponsivePoemText({
    text,
    textAlign,
    className = "",
}: {
    text: string;
    textAlign: "left" | "center" | "right" | "justify";
    className?: string;
}) {
    const textRef = useRef<HTMLParagraphElement>(null);
    const [fontSize, setFontSize] = useState(baseFontSize);

    useLayoutEffect(() => {
        const element = textRef.current;
        if (!element) return;

        const resizeObserver = new ResizeObserver(() => {
            const style = window.getComputedStyle(element);
            const canvas = document.createElement("canvas");
            const context = canvas.getContext("2d");
            if (!context) return;

            context.font = `${style.fontStyle} ${style.fontWeight} ${baseFontSize}px ${style.fontFamily}`;
            const letterSpacing = Number.parseFloat(style.letterSpacing) || 0;
            const widestLine = text.split(/\r?\n/).reduce((widest, line) => {
                const width =
                    context.measureText(line).width +
                    Math.max(0, line.length - 1) * letterSpacing;
                return Math.max(widest, width);
            }, 0);

            if (widestLine > 0) {
                setFontSize(
                    Math.min(
                        baseFontSize,
                        (baseFontSize * element.clientWidth * 0.98) / widestLine,
                    ),
                );
            }
        });

        resizeObserver.observe(element);
        return () => resizeObserver.disconnect();
    }, [text]);

    return (
        <p
            ref={textRef}
            className={className}
            style={{ fontSize, textAlign }}
        >
            {text}
        </p>
    );
}
