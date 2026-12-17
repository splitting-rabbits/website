import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PeopleFlipCard } from "@/components/PeopleFlipCard";

type GalleryPhoto = {
    src: string;
    alt: string;
    title: string;
    description: string;
    date: string;
    left: number;
    top: number;
    width: number;
    height: number;
};

const galleryWidth = 1248;
const galleryHeight = 2884;

const photos: GalleryPhoto[] = [
    { src: "18-1.png", alt: "A person walking through a green-lit space", title: "Motorway One", description: "Something feels uneasy on the motorway (see Honey Give Me One More Chance).", date: "September 12, 2025", left: 0, top: 0, width: 475, height: 317 },
    { src: "people-13-2.jpeg", alt: "A person reflected in a car mirror", title: "Passenger Side", description: "Reflections, windows, and everyday obstacles.", date: "October 19, 2025", left: 582, top: 0, width: 327, height: 436 },
    { src: "10-1.png", alt: "The interior of a bus", title: "Rich People Call Me Dirty", description: "But if I'm lucky, you just might take me for a ride (in desperation).", date: "November 8, 2024", left: 904, top: 0, width: 334, height: 250 },
    { src: "people-18-1.jpeg", alt: "People gathered around a bonfire", title: "Bonfire (Of Course)", description: "Where have your worst memories taken place? Can you prove it?", date: "April 18, 2025", left: 909, top: 250, width: 333, height: 444 },
    { src: "11-1.png", alt: "A flowering tree in spring", title: "Children Plucking Leaves", description: "Purple flowers against a pitch black night, out of reach.", date: "October 16, 2024", left: 0, top: 317, width: 582, height: 437 },
    { src: "2-1.png", alt: "A blurred portrait", title: "Spotlight", description: "Silver moonlight, black lipstick, and lilac accents: self-portrait.", date: "October 27, 2024", left: 582, top: 436, width: 327, height: 400 },
    { src: "3-740.png", alt: "A boardwalk leading toward the water", title: "Boardwalk With High Winds", description: "A fisherman overlooks the ocean; his fish bleed out in a bucket.", date: "September 8, 2026", left: 0, top: 754, width: 351, height: 468 },
    { src: "15-2.png", alt: "A chair beside a view", title: "Curbside", description: "Taken waiting for a taxi after abandoning a terrible party.", date: "October 18, 2025", left: 909, top: 750, width: 334, height: 445 },
    {
        src: "8-8.png",
        alt: "A person relaxing on a lawn with a view of the mountains",
        title: "Lake Birthday",
        description: "Brokenhearted and disaffected young minds lie in a field.",
        date: "March 1, 2026",
        left: 351,
        top: 836,
        width: 558,
        height: 419,
    },
    { src: "6-9.png", alt: "A foggy landscape", title: "Hike The See", description: "A couple argues while three friends observe the world's end.", date: "May 3, 2026", left: 0, top: 1255, width: 588, height: 441 },
    { src: "19-1.png", alt: "A green light glowing in the dark", title: "Dissolution", description: "Some things seem to be fading into oblivion here.", date: "September 12, 2025", left: 584, top: 1255, width: 662, height: 441 },
    { src: "12-1.png", alt: "A row of doors", title: "Your Last Night", description: "How will I know that the world still exists when I leave it behind?", date: "June 12, 2026", left: 0, top: 1696, width: 467, height: 383 },
    { src: "13-2.png", alt: "A street at night", title: "Last Christmas", description: "Offspring of a holiday: slick roads, bare trees, and evening drinking.", date: "January 2, 2026", left: 468, top: 1696, width: 420, height: 560 },
    { src: "17-1.png", alt: "Lights stretching across a highway at night", title: "Silverlake", description: "Sailing away from a crewless, sinking, thoughtless ship.", date: "September 12, 2025", left: 888, top: 1696, width: 359, height: 239 },
    { src: "people-9-1.jpeg", alt: "A person sitting in a car", title: "Yellowshirts", description: "Thank god for the backseats of cars; the possibilities are endless.", date: "June 28, 2026", left: 888, top: 1934, width: 359, height: 240 },
    { src: "14-1.png", alt: "A red house surrounded by trees", title: "Red House", description: "Blue, yellow, and red intertwine upon a suburbanite's home.", date: "January 2, 2026", left: 0, top: 2112, width: 467, height: 350 },
    { src: "7-2.png", alt: "A tent on the beach", title: "Beach Tent Interactive Art Piece", description: "Perfect: dogs soaring, birds playing, and children barking.", date: "April 18, 2026", left: 888, top: 2174, width: 359, height: 269 },
    { src: "people-17-1.jpeg", alt: "A hand reaching into the frame", title: "Pink Week", description: "Say goodbye, but only if you really mean it!", date: "June 11, 2026", left: 538, top: 2256, width: 250, height: 187 },
    { src: "surfers-1.png", alt: "Surfers in the ocean", title: "Surfers", description: "A pair of surfers at a San Diego shoreline, expansive ocean.", date: "November 11, 2025", left: 1, top: 2494, width: 585, height: 390 },
    { src: "20-1.png", alt: "Red lights streaking through the dark", title: "Fire Down Below", description: "Circumstances growing scrambled. Where were you?", date: "January 24, 2026", left: 586, top: 2443, width: 661, height: 441 },
];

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
                        <PeopleFlipCard
                            image="/photos/people/1-6.png"
                            alt="Portrait from the People collection"
                            title="Flip me over."
                            className="relative aspect-[117/169] w-full overflow-hidden"
                            sizes="(max-width: 640px) 60vw, 234px"
                        />
                    </div>
                    <div className="relative h-[4.6875rem] overflow-hidden">
                        <p className="absolute left-1/2 top-0 w-max -translate-x-1/2 whitespace-nowrap font-helonik font-bold leading-[1.17] text-[#69B3E7] text-[clamp(2rem,4.445vw,4rem)]">
                            people&nbsp;&nbsp;people&nbsp;&nbsp;people&nbsp;&nbsp;people&nbsp;&nbsp;people&nbsp;&nbsp;people&nbsp;&nbsp;people
                        </p>
                    </div>
                    <p className="mx-auto mt-8 min-h-[1.875rem] max-w-[37.4375rem] px-4 text-center font-sans text-[clamp(0.875rem,1.389vw,1.25rem)] leading-[1.5] text-[#69B3E7]">
                        Signs and symbols of the fact that I lived alongside many others.
                    </p>
                </section>

                <section
                    aria-label="People collection photographs"
                    className="mx-auto mt-9 w-[calc(100%-2rem)] max-w-[78rem] pb-20 sm:w-[calc(100%-3rem)] sm:pb-24 xl:pb-20"
                >
                    <div className="relative hidden w-full aspect-[78/180.25] xl:block">
                        {photos.map((photo) => (
                            <PeopleFlipCard
                                key={photo.src}
                                image={`/photos/people/${photo.src}`}
                                alt={photo.alt}
                                title={photo.title}
                                description={photo.description}
                                date={photo.date}
                                className="absolute overflow-hidden"
                                style={desktopPosition(photo)}
                            />
                        ))}
                    </div>
                    <div className="columns-2 gap-3 sm:columns-3 sm:gap-4 xl:hidden">
                        {photos.map((photo) => (
                            <PeopleFlipCard
                                key={photo.src}
                                image={`/photos/people/${photo.src}`}
                                alt={photo.alt}
                                title={photo.title}
                                description={photo.description}
                                date={photo.date}
                                className="relative mb-3 w-full break-inside-avoid overflow-hidden sm:mb-4"
                                style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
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
