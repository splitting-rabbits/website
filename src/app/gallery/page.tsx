import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";

export default function Gallery() {
    return (
        <div className="relative min-h-screen bg-[#FFF1C7]">
            <Header position="top" color="dark" />
            <Image
                src="/elements/Gallery_Dot_Art.svg"
                alt=""
                width={632}
                height={1030}
                aria-hidden="true"
                className="pointer-events-none absolute right-[5rem] top-[5rem] z-0 hidden h-auto w-[min(40vw,39.5rem)] opacity-60 sm:block"
            />
            <main className="relative mx-auto w-full max-w-[90rem] px-4 pb-12 pt-24 text-black sm:px-6 sm:pb-16 sm:pt-32 lg:px-8 lg:pb-24 xl:px-[5.375rem] xl:pt-40">
                <section className="relative xl:h-[min(48rem,calc(61.39vw-7.25rem))]">
                    <h1 className="main-heading lowercase xl:absolute xl:left-0 xl:top-0 xl:z-10">
                        gallery
                    </h1>
                    <Image
                        src="/photos/gallery_page_collage.png"
                        alt="collage of awesome and eclectic photos"
                        width={1326}
                        height={884}
                        className="h-auto w-full -mt-8 md:mt-[-6rem] sm:mt-4 xl:absolute xl:left-1/2 xl:top-[-7.25rem] xl:mt-0 xl:w-[calc(100%+5rem)] xl:max-w-[85rem] xl:-translate-x-1/2"
                    />
                </section>
                <section
                    className="relative z-10  xl:mt-0"
                    aria-labelledby="collections-heading"
                >
                    <h2
                        id="collections-heading"
                        className="main-heading mb-6 lowercase"
                    >
                        collections
                    </h2>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                        <Link
                            href="/gallery/people"
                            className="group min-w-0"
                        >
                            <div className="relative aspect-[4/3] overflow-hidden">
                                <Image
                                    src="/photos/collections/people-1.png"
                                    alt="Portrait from the People collection"
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    className="object-cover transition-transform group-hover:scale-[1.02]"
                                />
                                <Image
                                    src="/photos/collections/people-2.png"
                                    alt="Second image from the People collection"
                                    width={260}
                                    height={203}
                                    className="absolute right-0 top-[15%] h-auto w-[70%] object-cover transition-transform group-hover:scale-[1.02]"
                                />
                            </div>
                            <CollectionCopy
                                title="People"
                                caption="Signs and symbols of the fact that I lived alongside many others."
                            />
                        </Link>

                        <CollectionItem
                            image="/photos/collections/places.png"
                            alt="Interior from the Places collection"
                            title="Places"
                            caption="Arranged sunsets, landscapes, skies, and natural worlds."
                        />
                        <CollectionItem
                            image="/photos/collections/things.png"
                            alt="Breakfast from the Things collection"
                            title="Things"
                            caption="A glimpse into a series of everyday objects assembled into home."
                        />
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}

function CollectionCopy({
    title,
    caption,
}: {
    title: string;
    caption: string;
}) {
    return (
        <div className="pt-3 text-[20px] italic leading-relaxed md:text-lg">
            <p className="font-normal">{title}</p>
            <p className="max-w-[20rem] font-normal not-italic text-[#69B3E7]">
                {caption}
            </p>
        </div>
    );
}

function CollectionItem({
    image,
    alt,
    title,
    caption,
}: {
    image: string;
    alt: string;
    title: string;
    caption: string;
}) {
    return (
        <Link
            href={`/gallery/${title.toLowerCase()}`}
            className="group min-w-0"
        >
            <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform group-hover:scale-[1.02]"
                />
            </div>
            <CollectionCopy title={title} caption={caption} />
        </Link>
    );
}
