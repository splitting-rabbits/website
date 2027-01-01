import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import {
    getFilmographyArticles,
    getFilmographyEntries,
    getSanityImageUrl,
} from "@/sanity/lib/client";

export default async function Filmography() {
    const [articles, entries] = await Promise.all([
        getFilmographyArticles(),
        getFilmographyEntries(),
    ]);

    return (
        <div className="relative min-h-screen">
            <Header position="top" color="dark" />
            <main className="relative mx-auto min-h-screen max-w-[90rem] bg-[#FFF1C7] px-4 pt-24 pb-48 text-black sm:px-6 sm:pt-32 sm:pb-48 lg:px-8 xl:px-[5.375rem] xl:pt-40">
                <Image
                    src="/elements/Bunny_Dots.svg"
                    alt=""
                    aria-hidden="true"
                    width={575}
                    height={334}
                    className="pointer-events-none absolute right-26 top-24 z-0 hidden h-auto w-[min(36vw,30rem)] opacity-80 lg:block"
                />
                <div className="relative z-10">
                    <h1 className="main-heading lowercase">filmography</h1>
                    <h2 className="sub-heading">narrative and experimental shorts</h2>
                    <p className="base-text mt-4" style={{ maxWidth: "34rem" }}>
                        Inspired by romance and contemporary culture (alongside an alternative soundtrack), the complete filmography of Splitting Rabbits offers a range of aesthetically driven vignettes.
                    </p>
                </div>
                <div className="relative z-10 mx-auto mt-10 grid w-full max-w-6xl grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 sm:gap-8 lg:mt-12 lg:grid-cols-3">
                    {entries.map((entry) => {
                        const thumbnailUrl = getSanityImageUrl(
                            entry.thumbnail,
                            480,
                        );
                        if (!thumbnailUrl) return null;

                        return (
                            <a
                                key={entry._id}
                                className="poster-card"
                                href={entry.youtubeUrl}
                            >
                                <Image
                                    className="poster-card-media"
                                    src={thumbnailUrl}
                                    alt={entry.thumbnail.alt ?? `${entry.title} thumbnail`}
                                    width={375}
                                    height={555}
                                />
                                <h3 className="poster-card-title">{entry.title}</h3>
                                <p className="poster-card-description">{entry.caption}</p>
                            </a>
                        );
                    })}
                </div>
                <section
                    className="relative z-10 mx-auto mt-12 w-full max-w-6xl"
                    aria-labelledby="read-more-heading"
                >
                    <h2 id="read-more-heading" className="main-heading lowercase">
                        read more
                    </h2>
                    <p className="mt-2 font-helonik text-[clamp(1.25rem,2.5vw,2.25rem)] font-bold leading-tight">
                        explore the creative process and alternative posters for
                        select works
                    </p>
                    <div className="mt-6 space-y-3 text-lg leading-relaxed sm:text-xl">
                        {articles.map((article) => (
                            <p key={article._id}>
                                <Link
                                    href={`/filmography/read-more/${article.slug}`}
                                    className="transition-colors hover:text-[#174D79] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174D79]"
                                >
                                    Into <em>{article.title}</em> ⇒
                                </Link>
                            </p>
                        ))}
                    </div>
                </section>
            </main>
            <Footer position="bottom" />
        </div>
    );
}
