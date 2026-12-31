"use client";

import { useLayoutEffect, useRef, useState } from "react";

const baseFontSize = 20;

export function ResponsivePoemText({
    text,
    textAlign,
    className = "",
    fitToParentHeight = false,
    outlined = false,
}: {
    text: string;
    textAlign: "left" | "center" | "right" | "justify";
    className?: string;
    fitToParentHeight?: boolean;
    outlined?: boolean;
}) {
    const textRef = useRef<HTMLParagraphElement>(null);
    const [fontSize, setFontSize] = useState(baseFontSize);

    useLayoutEffect(() => {
        const element = textRef.current;
        if (!element) return;
        const parent = element.parentElement;

        const resizeText = () => {
            if (fitToParentHeight && parent) {
                const parentStyle = window.getComputedStyle(parent);
                const availableHeight =
                    parent.clientHeight -
                    (Number.parseFloat(parentStyle.paddingTop) || 0) -
                    (Number.parseFloat(parentStyle.paddingBottom) || 0);
                const originalFontSize = element.style.fontSize;
                let fittingFontSize = 6;
                let maxFontSize = baseFontSize;

                for (let index = 0; index < 12; index += 1) {
                    const candidate = (fittingFontSize + maxFontSize) / 2;
                    element.style.fontSize = `${candidate}px`;

                    if (element.scrollHeight <= availableHeight) {
                        fittingFontSize = candidate;
                    } else {
                        maxFontSize = candidate;
                    }
                }

                element.style.fontSize = originalFontSize;
                setFontSize((currentFontSize) =>
                    Math.abs(currentFontSize - fittingFontSize) < 0.05
                        ? currentFontSize
                        : fittingFontSize,
                );
                return;
            }

            const style = window.getComputedStyle(element);
            const canvas = document.createElement("canvas");
            const context = canvas.getContext("2d");
            if (!context) {
                return;
            }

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
        };

        const resizeObserver = new ResizeObserver(resizeText);
        resizeObserver.observe(fitToParentHeight && parent ? parent : element);
        window.addEventListener("resize", resizeText);
        resizeText();
        return () => {
            resizeObserver.disconnect();
            window.removeEventListener("resize", resizeText);
        };
    }, [fitToParentHeight, text]);

    return (
        <p
            ref={textRef}
            className={className}
            style={{
                fontSize,
                textAlign,
                ...(outlined
                    ? {
                          WebkitTextStroke: "1px #010100",
                          paintOrder: "stroke fill",
                      }
                    : {}),
            }}
        >
            {text}
        </p>
    );
}
