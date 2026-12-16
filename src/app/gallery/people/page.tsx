import Image from "next/image";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

type GalleryPhoto = {
    src: string;
    alt: string;
    left: number;
    top: number;
    width: number;
    height: number;
    caption?: string;
};

const galleryWidth = 1248;
const galleryHeight = 2884;

const photos: GalleryPhoto[] = [
    { src: "18-1.png", alt: "A person walking through a green-lit space", left: 0, top: 0, width: 475, height: 317 },
    { src: "people-13-2.jpeg", alt: "A person reflected in a car mirror", left: 582, top: 0, width: 327, height: 436 },
    { src: "10-1.png", alt: "The interior of a bus", left: 904, top: 0, width: 334, height: 250 },
    { src: "people-18-1.jpeg", alt: "People gathered around a bonfire", left: 909, top: 250, width: 333, height: 444 },
    { src: "11-1.png", alt: "A flowering tree in spring", left: 0, top: 317, width: 582, height: 437 },
    { src: "2-1.png", alt: "A blurred portrait", left: 582, top: 436, width: 327, height: 400 },
    { src: "3-740.png", alt: "A boardwalk leading toward the water", left: 0, top: 754, width: 351, height: 468 },
    { src: "15-2.png", alt: "A chair beside a view", left: 909, top: 750, width: 334, height: 445 },
    {
        src: "8-8.png",
        alt: "A person relaxing on a lawn with a view of the mountains",
        left: 351,
        top: 836,
        width: 558,
        height: 419,
        caption: "Sana, Clark’s End, New York",
    },
    { src: "6-9.png", alt: "A foggy landscape", left: 0, top: 1255, width: 588, height: 441 },
    { src: "19-1.png", alt: "A green light glowing in the dark", left: 584, top: 1255, width: 662, height: 441 },
    { src: "12-1.png", alt: "A row of doors", left: 0, top: 1696, width: 467, height: 383 },
    { src: "13-2.png", alt: "A street at night", left: 468, top: 1696, width: 420, height: 560 },
    { src: "17-1.png", alt: "Lights stretching across a highway at night", left: 888, top: 1696, width: 359, height: 239 },
    { src: "people-9-1.jpeg", alt: "A person sitting in a car", left: 888, top: 1934, width: 359, height: 240 },
    { src: "14-1.png", alt: "A red house surrounded by trees", left: 0, top: 2112, width: 467, height: 350 },
    { src: "7-2.png", alt: "A tent on the beach", left: 888, top: 2174, width: 359, height: 269 },
    { src: "people-17-1.jpeg", alt: "A hand reaching into the frame", left: 538, top: 2256, width: 250, height: 187 },
    { src: "surfers-1.png", alt: "Surfers in the ocean", left: 1, top: 2494, width: 585, height: 390 },
    { src: "20-1.png", alt: "Red lights streaking through the dark", left: 586, top: 2443, width: 661, height: 441 },
];

function PhotoContents({ photo }: { photo: GalleryPhoto }) {
    return (
        <>
            <Image
                src={`/photos/people/${photo.src}`}
                alt={photo.alt}
                fill
                sizes="(min-width: 1280px) 50vw, 50vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            {photo.caption && (
                <figcaption className="absolute inset-x-0 bottom-0 bg-black/55 px-3 py-2 text-center font-sans text-xs text-white sm:text-sm">
                    {photo.caption}
                </figcaption>
            )}
        </>
    );
}

function desktopPosition(photo: GalleryPhoto) {
    return {
        left: `${(photo.left / galleryWidth) * 100}%`,
        top: `${(photo.top / galleryHeight) * 100}%`,
        width: `${(photo.width / galleryWidth) * 100}%`,
        height: `${(photo.height / galleryHeight) * 100}%`,
    };
}

export default function People() {
    return (
        <div className="relative min-h-screen bg-[#010100]">
            <Header position="top" color="dark" />
            <main className="overflow-hidden bg-[#010100] text-white">
                <h1 className="sr-only">People collection</h1>
                <section className="pt-[clamp(7rem,8.96vw,8.0625rem)]">
                    <div className="mx-auto w-[min(14.625rem,60vw)]">
                        <div className="relative aspect-[117/169] overflow-hidden">
                            <Image
                                src="/photos/people/1-6.png"
                                alt="Portrait from the People collection"
                                fill
                                priority
                                sizes="(max-width: 640px) 60vw, 234px"
                                className="object-cover"
                            />
                        </div>
                    </div>
                    <div className="relative h-[4.6875rem] overflow-hidden">
                        <p className="absolute left-1/2 top-0 w-max -translate-x-1/2 whitespace-nowrap font-helonik font-bold leading-[1.17] text-[#69B3E7] text-[clamp(2rem,4.445vw,4rem)]">
                            people&nbsp;&nbsp;people&nbsp;&nbsp;people&nbsp;&nbsp;people&nbsp;&nbsp;people&nbsp;&nbsp;people&nbsp;&nbsp;people
                        </p>
                    </div>
                    <p className="mx-auto mt-8 min-h-[1.875rem] max-w-[37.4375rem] px-4 text-center font-sans text-[clamp(0.875rem,1.389vw,1.25rem)] leading-[1.5] text-[#69B3E7]">
                        Whole years refuse to stay where we told them to (bad dog). August 2, 2022
                    </p>
                </section>

                <section
                    aria-label="People collection photographs"
                    className="mx-auto mt-9 w-[calc(100%-2rem)] max-w-[78rem] pb-10 sm:w-[calc(100%-3rem)] xl:pb-0"
                >
                    <div className="relative hidden w-full aspect-[78/180.25] xl:block">
                        {photos.map((photo) => (
                            <figure
                                key={photo.src}
                                className="group absolute overflow-hidden"
                                style={desktopPosition(photo)}
                            >
                                <PhotoContents photo={photo} />
                            </figure>
                        ))}
                    </div>
                    <div className="columns-2 gap-3 sm:columns-3 sm:gap-4 xl:hidden">
                        {photos.map((photo) => (
                            <figure
                                key={photo.src}
                                className="group relative mb-3 w-full break-inside-avoid overflow-hidden sm:mb-4"
                                style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                            >
                                <PhotoContents photo={photo} />
                            </figure>
                        ))}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
