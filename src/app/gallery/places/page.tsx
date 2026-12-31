import Image from "next/image";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PeopleFlipCard } from "@/components/PeopleFlipCard";

type PlacePhoto = {
    alt: string;
    title: string;
    location: string;
    date: string;
    left: number;
    top: number;
    width: number;
};

const galleryWidth = 1260;
const galleryHeight = 962;
const cardHeight = 203;

const photos: PlacePhoto[] = [
    { alt: "Downtown buildings along the waterfront", title: "Know", location: "Los Angeles, CA", date: "August 2, 2022", left: 1, top: 0, width: 261 },
    { alt: "A sunlit wooden pier", title: "Quitting", location: "Crystal Crove, CA", date: "June 28, 2026", left: 262, top: 0, width: 305 },
    { alt: "Bare branches beside a mountain landscape", title: "Enough", location: "Big Bear, CA", date: "December 20, 2025", left: 567, top: 0, width: 271 },
    { alt: "A dry mountain slope", title: "Encircle", location: "Riverside, CA", date: "July 1, 2025", left: 838, top: 0, width: 152 },
    { alt: "A trail sign surrounded by greenery", title: "Me", location: "Riverside, CA", date: "January 10, 2026", left: 990, top: 0, width: 270 },
    { alt: "A lake and road beneath green hills", title: "News", location: "Lake Elsinore, CA", date: "June 23, 2026", left: 0, top: 253, width: 305 },
    { alt: "Birds crossing a blue sky", title: "Dilated", location: "Riverside, CA", date: "May 26, 2025", left: 305, top: 253, width: 208 },
    { alt: "Palm trees silhouetted at sunset", title: "Attention", location: "Belmont Shore, CA", date: "October 8, 2026", left: 513, top: 253, width: 289 },
    { alt: "A person climbing a tree", title: "Inner", location: "The Bronx, NYC, NY", date: "July 17, 2026", left: 802, top: 253, width: 305 },
    { alt: "A utility pole against a cloudy sky", title: "That", location: "Riverside, CA", date: "May 3, 2026", left: 1107, top: 253, width: 152 },
    { alt: "Clouds over a field and distant hills", title: "Alone", location: "Riverside, CA", date: "April 27, 2025", left: 1, top: 506, width: 271 },
    { alt: "Footprints crossing a sandy beach", title: "Love", location: "Belmont Shore, CA", date: "Sep. 8, 2026", left: 272, top: 506, width: 152 },
    { alt: "Pink blossoms beside an apartment building", title: "Far", location: "Long Beach, California", date: "August 2, 2022", left: 424, top: 506, width: 152 },
    { alt: "A blue building surrounded by plants", title: "Alone", location: "Riverside, CA", date: "May 26, 2025", left: 576, top: 506, width: 262 },
    { alt: "An exterior metal staircase", title: "i", location: "Riverside, CA", date: "Jan. 10, 2026", left: 838, top: 506, width: 152 },
    { alt: "A bird above a sandy coastal bluff", title: "You", location: "Balboa Peninsula, CA", date: "September 8, 2026", left: 990, top: 506, width: 271 },
    { alt: "Rolling hills beneath a pale sky", title: "Alone", location: "Riverside, CA", date: "May 26, 2025", left: 380, top: 759, width: 271 },
    { alt: "A red-roofed house among trees", title: "Too", location: "Los Angeles, CA", date: "Jan. 23, 2026", left: 651, top: 759, width: 152 },
    { alt: "A white curved building against a blue sky", title: "Your", location: "Riverside, CA", date: "Jan. 10, 2026", left: 803, top: 759, width: 152 },
    { alt: "A quiet beach at sunset", title: "Feverish", location: "Belmont Shore, CA", date: "October 8, 2026", left: 955, top: 759, width: 305 },
];

function desktopPosition(photo: PlacePhoto) {
    return {
        left: `${(photo.left / galleryWidth) * 100}%`,
        top: `${(photo.top / galleryHeight) * 100}%`,
        width: `${(photo.width / galleryWidth) * 100}%`,
        height: `${(cardHeight / galleryHeight) * 100}%`,
    };
}

export default function Places() {
    return (
        <div className="relative min-h-screen bg-[#FFF1C7]">
            <Header position="top" color="dark" />
            <main className="overflow-hidden bg-[#FFF1C7] text-black">
                <section
                    aria-label="Places collection introduction"
                    className="relative mx-auto max-w-[90rem] px-4 pb-4 pt-[8.1875rem] sm:px-6 lg:px-8 xl:h-[43.1875rem] xl:px-0 xl:pb-0 xl:pt-0"
                >
                    <div className="relative mx-auto aspect-[700/394] w-[min(43.75rem,calc(100vw-2rem),max(20rem,48.611vw))] xl:absolute xl:left-1/2 xl:top-[8.1875rem] xl:w-[min(43.75rem,calc(100%-2rem))] xl:-translate-x-1/2">
                        <Image
                            src="/photos/places/poem-winter.png"
                            alt="The poem 'winter creeps into me: icy' with small photographs from the Places collection."
                            fill
                            priority
                            sizes="(max-width: 732px) calc(100vw - 2rem), 700px"
                            className="object-contain"
                        />
                    </div>
                    <h1 className="sr-only">Places collection</h1>
                    <div className="relative mx-auto mt-4 h-20 w-full max-w-[78.75rem] xl:absolute xl:inset-x-0 xl:top-0 xl:mt-0 xl:h-full xl:max-w-none">
                        <p
                            aria-hidden="true"
                            className="absolute left-0 top-0 font-penman text-[clamp(4rem,10.42vw,9.375rem)] leading-none text-[#69B3E7] xl:left-[5.375rem] xl:top-[29.1875rem]"
                        >
                            places
                        </p>
                        <p
                            aria-hidden="true"
                            className="absolute left-0 top-[clamp(1.5rem,4.375vw,3.9375rem)] font-helonik text-[clamp(2rem,4.445vw,4rem)] font-bold leading-none tracking-[-0.02em] text-[#69B3E7] xl:left-[5.375rem] xl:top-[33.125rem]"
                        >
                            places
                        </p>
                    </div>
                    <p className="places-caption mx-auto mt-0 max-w-[78.75rem] font-sans leading-[1.5] text-[#69B3E7] xl:absolute xl:left-[5.375rem] xl:top-[37.5rem] xl:mt-0">
                        Arranged sunsets, landscapes, skies, and natural worlds.
                    </p>
                </section>

                <section
                    aria-label="Places collection photographs"
                    className="mx-auto mt-9 w-[calc(100%-2rem)] max-w-[90rem] pb-[3.125rem] sm:w-[calc(100%-3rem)] lg:w-[calc(100%-4rem)] xl:mt-[-2rem] xl:w-full"
                >
                    <div className="relative hidden aspect-[1260/962] w-full xl:ml-[5.375rem] xl:block xl:w-[calc(100%-10.75rem)] xl:max-w-[78.75rem]">
                        {photos.map((photo, index) => (
                            <PeopleFlipCard
                                key={index + 1}
                                image={`/photos/places/${index + 1}.png`}
                                alt={photo.alt}
                                title={photo.title}
                                description={photo.location}
                                date={photo.date}
                                className="absolute overflow-hidden"
                                style={desktopPosition(photo)}
                                sizes="(min-width: 1280px) 25vw, 50vw"
                            />
                        ))}
                    </div>
                    <div className="columns-2 gap-3 sm:columns-3 sm:gap-4 xl:hidden">
                        {photos.map((photo, index) => (
                            <PeopleFlipCard
                                key={index + 1}
                                image={`/photos/places/${index + 1}.png`}
                                alt={photo.alt}
                                title={photo.title}
                                description={photo.location}
                                date={photo.date}
                                className="relative mb-3 w-full break-inside-avoid overflow-hidden sm:mb-4"
                                style={{ aspectRatio: `${photo.width} / ${cardHeight}` }}
                                sizes="(max-width: 640px) 50vw, 33vw"
                            />
                        ))}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
