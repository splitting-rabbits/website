"use client";

import Image from "next/image";
import { useState, type CSSProperties, type PointerEvent } from "react";

type PeopleFlipCardProps = {
    image: string;
    alt: string;
    title: string;
    description?: string;
    date?: string;
    className: string;
    style?: CSSProperties;
    imageStyle?: CSSProperties;
    backContentClassName?: string;
    backContentStyle?: CSSProperties;
    sizes?: string;
};

export function PeopleFlipCard({
    image,
    alt,
    title,
    description,
    date,
    className,
    style,
    imageStyle,
    backContentClassName = "",
    backContentStyle,
    sizes = "(min-width: 1280px) 50vw, 50vw",
}: PeopleFlipCardProps) {
    const [isHovered, setIsHovered] = useState(false);
    const [isToggled, setIsToggled] = useState(false);
    const isFlipped = isHovered || isToggled;

    function handlePointerEnter(event: PointerEvent<HTMLButtonElement>) {
        if (event.pointerType === "mouse") setIsHovered(true);
    }

    function handlePointerLeave(event: PointerEvent<HTMLButtonElement>) {
        if (event.pointerType === "mouse") setIsHovered(false);
    }

    function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
        if (event.pointerType !== "mouse") {
            setIsToggled((flipped) => !flipped);
        }
    }

    const imageAspectRatio = imageStyle
        ? Number.parseFloat(String(imageStyle.width)) /
          Number.parseFloat(String(imageStyle.height))
        : 1;

    return (
        <button
            type="button"
            className={`group block [perspective:1000px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${className}`}
            style={style}
            onPointerEnter={handlePointerEnter}
            onPointerLeave={handlePointerLeave}
            onPointerDown={handlePointerDown}
            onClick={(event) => {
                if (event.detail === 0) setIsToggled((flipped) => !flipped);
            }}
        >
            <span
                aria-hidden={isFlipped}
                className={`absolute inset-0 block overflow-hidden [backface-visibility:hidden] transition-transform duration-500 motion-reduce:transition-none ${
                    isFlipped
                        ? "[transform:rotateY(180deg)]"
                        : "[transform:rotateY(0deg)]"
                }`}
            >
                {imageStyle ? (
                    <Image
                        src={image}
                        alt={alt}
                        width={Math.round(imageAspectRatio * 1000)}
                        height={1000}
                        sizes={sizes}
                        className="absolute max-w-none object-cover"
                        style={{ position: "absolute", ...imageStyle }}
                    />
                ) : (
                    <Image
                        src={image}
                        alt={alt}
                        fill
                        sizes={sizes}
                        className="object-cover"
                    />
                )}
            </span>
            <span
                aria-hidden={!isFlipped}
                className={`absolute inset-0 block overflow-hidden bg-[#69B3E7] text-black [backface-visibility:hidden] transition-transform duration-500 motion-reduce:transition-none ${
                    isFlipped
                        ? "[transform:rotateY(0deg)]"
                        : "[transform:rotateY(180deg)]"
                }`}
            >
                <span
                    className={`flex h-full flex-col gap-[0.3em] overflow-hidden p-[clamp(0.375rem,0.9vw,0.875rem)] text-left font-sans text-[clamp(0.75rem,1.25vw,1.125rem)] leading-[1.4] ${backContentClassName}`}
                    style={backContentStyle}
                >
                    {description ? (
                        <>
                            <span className="italic">{title}</span>
                            <span>{description}</span>
                            {date ? <span>{date}</span> : null}
                        </>
                    ) : (
                        <span>{title}</span>
                    )}
                </span>
            </span>
        </button>
    );
}
