import Image from "next/image";
import type { CSSProperties } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PeopleFlipCard } from "@/components/PeopleFlipCard";

type ThingPhoto = {
    file: string;
    alt: string;
    title: string;
    description: string;
    date: string;
    column: number;
    row: number;
    copyWidth: number;
    copyTop: number;
    imageStyle: CSSProperties;
};

const photos: ThingPhoto[] = [
    {
        file: "apartment-2.png",
        alt: "Bedroom in an apartment",
        title: "Bed",
        description: "My first night here.",
        date: "September 20, 2024",
        column: 2,
        row: 1,
        copyWidth: 222,
        copyTop: 10,
        imageStyle: {
            height: "101.51%",
            left: "-28.32%",
            objectFit: "fill",
            top: "-1.66%",
            width: "135.35%",
        },
    },
    {
        file: "dsf1709-1.png",
        alt: "A shower and its window",
        title: "Shower",
        description: "The sun sets this way more often than not.",
        date: "October 6, 2026",
        column: 3,
        row: 1,
        copyWidth: 222,
        copyTop: 17,
        imageStyle: {
            height: "100%",
            left: "-28%",
            objectFit: "fill",
            top: "0",
            width: "149.98%",
        },
    },
    {
        file: "dsc07122-1.png",
        alt: "Curtains in a sunlit room",
        title: "Curtains",
        description: "Parts of living alone.",
        date: "August 9, 2026",
        column: 1,
        row: 2,
        copyWidth: 222,
        copyTop: 15,
        imageStyle: {
            height: "100%",
            left: "-5.39%",
            objectFit: "fill",
            top: "0",
            width: "133.33%",
        },
    },
    {
        file: "dsc06842-1.png",
        alt: "A bouquet of flowers",
        title: "Bouquet",
        description: "A cluttered parents’ house.",
        date: "June 27, 2026",
        column: 2,
        row: 2,
        copyWidth: 246,
        copyTop: 15,
        imageStyle: {
            height: "133.33%",
            left: "0.07%",
            objectFit: "fill",
            top: "-15.03%",
            width: "100%",
        },
    },
    {
        file: "8-7.png",
        alt: "A table set with napkins",
        title: "Napkins",
        description: "A messy restaurant booth.",
        date: "December 21, 2024",
        column: 3,
        row: 2,
        copyWidth: 246,
        copyTop: 15,
        imageStyle: {
            height: "100%",
            left: "-14.59%",
            objectFit: "fill",
            top: "-0.18%",
            width: "133.33%",
        },
    },
    {
        file: "dsc06452-1.png",
        alt: "A vase of red-orange tulips",
        title: "Gift",
        description: "Red-orange tulips (somebody’s favorite).",
        date: "May 10, 2026",
        column: 1,
        row: 3,
        copyWidth: 222,
        copyTop: 39,
        imageStyle: {
            height: "100%",
            left: "-27.89%",
            objectFit: "fill",
            top: "-0.22%",
            width: "133.33%",
        },
    },
    {
        file: "dsc03247-1.png",
        alt: "Cookies on a plate",
        title: "Cookies",
        description: "On a plate, my plate.",
        date: "December 21, 2024",
        column: 2,
        row: 3,
        copyWidth: 222,
        copyTop: 15,
        imageStyle: {
            height: "100%",
            left: "-13.22%",
            objectFit: "fill",
            top: "0",
            width: "133.33%",
        },
    },
    {
        file: "windows-1.png",
        alt: "A view through windows",
        title: "View",
        description: "The same for years and years.",
        date: "January 4, 2026",
        column: 3,
        row: 3,
        copyWidth: 273,
        copyTop: 15,
        imageStyle: {
            height: "104.65%",
            left: "-33.86%",
            objectFit: "fill",
            top: "0",
            width: "156.95%",
        },
    },
    {
        file: "dsc03239-1.png",
        alt: "Wrappings left after a celebration",
        title: "Wrappings",
        description: "Post-holiday-cheer.",
        date: "December 21, 2024",
        column: 1,
        row: 4,
        copyWidth: 222,
        copyTop: 15,
        imageStyle: {
            height: "100%",
            left: "-27.51%",
            objectFit: "fill",
            top: "-0.18%",
            width: "133.33%",
        },
    },
    {
        file: "apartment-1.png",
        alt: "A poster on an apartment wall",
        title: "Poster",
        description: "After an awful long while.",
        date: "June 2, 2026",
        column: 2,
        row: 4,
        copyWidth: 278,
        copyTop: 15,
        imageStyle: {
            height: "107.76%",
            left: "-26.49%",
            objectFit: "fill",
            top: "-7.76%",
            width: "143.68%",
        },
    },
    {
        file: "dsc03248-1.png",
        alt: "Plastic decorations",
        title: "Plastic",
        description: "From a box of old decorations.",
        date: "December 21, 2024",
        column: 3,
        row: 4,
        copyWidth: 286,
        copyTop: 15,
        imageStyle: {
            height: "100%",
            left: "-22.97%",
            objectFit: "fill",
            top: "0",
            width: "133.33%",
        },
    },
    {
        file: "15-1.png",
        alt: "A hanger",
        title: "Hanger",
        description: "Everything is different now.",
        date: "June 11, 2026",
        column: 1,
        row: 5,
        copyWidth: 262,
        copyTop: 16,
        imageStyle: {
            height: "133.32%",
            left: "-0.16%",
            objectFit: "fill",
            top: "-6.69%",
            width: "100%",
        },
    },
    {
        file: "dsf1569-1.png",
        alt: "A bunch of wires",
        title: "Wires",
        description: "Amongst nature.",
        date: "August 12, 2026",
        column: 2,
        row: 5,
        copyWidth: 222,
        copyTop: 16,
        imageStyle: {
            height: "100%",
            left: "-40.48%",
            objectFit: "fill",
            top: "-0.3%",
            width: "149.98%",
        },
    },
    {
        file: "dsf1912-1.png",
        alt: "A stool in a room",
        title: "Stool",
        description: "Not empty for long.",
        date: "November 1, 2026",
        column: 3,
        row: 5,
        copyWidth: 222,
        copyTop: 16,
        imageStyle: {
            height: "149.98%",
            left: "0",
            objectFit: "fill",
            top: "-32.08%",
            width: "100%",
        },
    },
    {
        file: "dsf1806-1.png",
        alt: "A fan",
        title: "Fan",
        description: "I’m your biggest.",
        date: "October 17, 2026",
        column: 1,
        row: 6,
        copyWidth: 222,
        copyTop: 16,
        imageStyle: {
            height: "100%",
            left: "-50.07%",
            objectFit: "fill",
            top: "0",
            width: "149.98%",
        },
    },
    {
        file: "dsc05539-1.png",
        alt: "Letters from someone dear",
        title: "Letters",
        description: "They really love me.",
        date: "November 7, 2025",
        column: 2,
        row: 6,
        copyWidth: 222,
        copyTop: 16,
        imageStyle: {
            height: "100%",
            left: "-21.26%",
            objectFit: "fill",
            top: "0.27%",
            width: "133.33%",
        },
    },
    {
        file: "dsc06665-1.png",
        alt: "A ribbon",
        title: "Ribbon",
        description: "Do dried and wilted mean the same thing?",
        date: "June 11, 2026",
        column: 3,
        row: 6,
        copyWidth: 222,
        copyTop: 23,
        imageStyle: {
            height: "133.37%",
            left: "0.12%",
            objectFit: "fill",
            top: "-16.48%",
            width: "100%",
        },
    },
    {
        file: "pomm-1.png",
        alt: "A plate of fruit",
        title: "Plate",
        description: "Fruit on a plate.",
        date: "October 19, 2024",
        column: 1,
        row: 7,
        copyWidth: 222,
        copyTop: 16,
        imageStyle: {
            height: "100%",
            left: "-9.47%",
            objectFit: "fill",
            top: "0.01%",
            width: "133.35%",
        },
    },
    {
        file: "img3696-1.png",
        alt: "A wall in the apartment",
        title: "Wall",
        description: "My last day there.",
        date: "June 13, 2026",
        column: 2,
        row: 7,
        copyWidth: 222,
        copyTop: 16,
        imageStyle: {
            height: "100%",
            left: "-33.22%",
            objectFit: "fill",
            top: "-0.07%",
            width: "133.33%",
        },
    },
];

export default function Things() {
    return (
        <div className="relative min-h-screen bg-[#FFF1C7]">
            <Header position="top" color="dark" />
            <main className="overflow-hidden bg-[#FFF1C7] text-black">
                <section
                    aria-label="Things collection"
                    className="relative mx-auto max-w-[90rem] overflow-hidden px-4 pb-12 pt-[8.1875rem] sm:px-6 lg:px-8 xl:px-0 xl:pb-12 xl:pt-0"
                >
                    <h1 className="relative z-20 font-helonik text-[clamp(2rem,4.445vw,4rem)] font-bold leading-none tracking-[-0.02em] text-[#69B3E7] xl:absolute xl:left-[5.375rem] xl:top-[12rem]">
                        things
                    </h1>
                    <p className="things-caption relative z-20 mt-1 max-w-[39rem] font-sans leading-[1.5] text-[#69B3E7] xl:absolute xl:left-[5.375rem] xl:top-[17rem] xl:mt-0 xl:text-[20px]">
                        A glimpse into a home and the objects that it comprises of.
                    </p>

                    <Image
                        src="/elements/things_dot_art.svg"
                        alt=""
                        width={1073}
                        height={1456}
                        aria-hidden="true"
                        sizes="(min-width: 1280px) 1073px, 100vw"
                        className="pointer-events-none absolute left-0 top-[clamp(17rem,22.22vw,20rem)] z-0 h-auto w-[min(100%,67.0625rem)] max-lg:hidden"
                    />

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute right-[-1.5rem] top-[4.5rem] z-[1] h-auto aspect-[448/1245] w-[6.5rem] overflow-hidden sm:right-[-2rem] sm:w-40 xl:left-[calc(66.67%+19px)] xl:right-auto xl:top-[159px] xl:h-[1245px] xl:w-[448px]"
                    >
                        <Image
                            src="/photos/things/flowers-dried.png"
                            alt=""
                            width={2560}
                            height={1440}
                            sizes="(min-width: 1280px) 2440px, (min-width: 640px) 872px, 566px"
                            className="absolute max-w-none"
                            style={{
                                height: "110.18%",
                                left: "-188.72%",
                                objectFit: "fill",
                                position: "absolute",
                                top: "-5.97%",
                                width: "544.68%",
                            }}
                        />
                    </div>
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute left-[-1.5rem] top-[19rem] z-[1] h-auto aspect-[303/1323] w-[6rem] overflow-hidden sm:left-4 sm:top-[22rem] sm:w-32 xl:left-[calc(8.33%+115px)] xl:top-[550px] xl:h-[1323px] xl:w-[303px]"
                    >
                        <Image
                            src="/photos/things/flowers-dried.png"
                            alt=""
                            width={2560}
                            height={1440}
                            sizes="(min-width: 1280px) 2560px, (min-width: 640px) 1082px, 811px"
                            className="absolute max-w-none"
                            style={{
                                height: "108.84%",
                                left: "-567%",
                                objectFit: "fill",
                                position: "absolute",
                                top: "-6.8%",
                                width: "844.88%",
                            }}
                        />
                    </div>

                    <div className="relative z-10 mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:hidden">
                        {photos.map((photo) => (
                            <PeopleFlipCard
                                key={photo.file}
                                image={`/photos/things/${photo.file}`}
                                alt={photo.alt}
                                title={photo.title}
                                description={photo.description}
                                date={photo.date}
                                className="relative aspect-square min-w-0 overflow-hidden"
                                imageStyle={photo.imageStyle}
                                backContentClassName="things-card-copy"
                                backContentStyle={{
                                    height: "146px",
                                    marginTop: "0.5rem",
                                    width: `min(100%, ${photo.copyWidth}px)`,
                                }}
                                sizes="(max-width: 640px) 50vw, (max-width: 1279px) 33vw, 311px"
                            />
                        ))}
                    </div>

                    <div className="relative z-10 mt-[clamp(36rem,48vw,44rem)] hidden w-full grid-cols-3 gap-x-6 gap-y-8 lg:grid xl:mx-auto xl:max-w-[62.3125rem] xl:gap-x-8">
                        {photos.map((photo) => (
                            <PeopleFlipCard
                                key={photo.file}
                                image={`/photos/things/${photo.file}`}
                                alt={photo.alt}
                                title={photo.title}
                                description={photo.description}
                                date={photo.date}
                                className="relative aspect-square min-w-0 overflow-hidden"
                                style={{
                                    gridColumn: photo.column,
                                    gridRow: photo.row,
                                }}
                                imageStyle={photo.imageStyle}
                                backContentClassName="things-card-copy"
                                backContentStyle={{
                                    height: "146px",
                                    marginTop: `${photo.copyTop}px`,
                                    width: `min(100%, ${photo.copyWidth}px)`,
                                }}
                                sizes="311px"
                            />
                        ))}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
