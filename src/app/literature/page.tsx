import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { LiteratureShell } from "@/components/literature/LiteratureShell";
import { getLiteraturePieces } from "@/sanity/lib/client";

function SectionHeading({ children }: { children: ReactNode }) {
    return (
        <h2 className="font-penman text-[clamp(4.5rem,10.42vw,9.375rem)] leading-[0.95] tracking-[-0.02em] text-[#69B3E7]">
            {children}
        </h2>
    );
}

function ArrowIcon() {
    return (
        <span aria-hidden="true" className="ml-1">
            ⇒
        </span>
    );
}

export default async function Literature() {
    const pieces = await getLiteraturePieces();
    const poems = pieces.filter((piece) => piece.category === "poetry");
    const articles = pieces.filter((piece) => piece.category === "articles");

    return (
        <LiteratureShell>
            <main className="bg-[#FFF1C7] text-black">
                <section
                    aria-labelledby="literature-heading"
                    className="relative h-[clamp(24rem,42.57vw,38.3125rem)] overflow-hidden"
                >
                    <Image
                        src="/photos/literature-ocean-hero.png"
                        alt=""
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover"
                    />
                    <div className="absolute inset-x-0 top-24 z-10 mx-auto w-full max-w-[90rem] px-4 sm:top-32 sm:px-6 lg:px-8 xl:top-40 xl:px-[5.375rem]">
                        <h1 id="literature-heading" className="main-heading lowercase">
                            literature
                        </h1>
                    </div>
                </section>

                <section
                    aria-label="Literature collections"
                    className="mx-auto grid w-full max-w-[90rem] grid-cols-1 gap-y-14 px-6 pb-16 pt-12 sm:px-10 md:grid-cols-2 md:gap-x-0 md:px-0 md:pb-20"
                >
                    <section className="min-w-0 md:pl-[calc(16.67%+4.125rem)]">
                        <SectionHeading>Poetry</SectionHeading>
                        <ul className="mt-6 flex flex-col gap-6 text-base leading-[1.5] md:text-[20px]">
                            {poems.map((poem) => (
                                <li key={poem._id}>
                                    <Link
                                        href={`/literature/poetry/${poem.slug}`}
                                        className="italic transition-colors hover:text-[#174D79] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174D79]"
                                    >
                                        {poem.title}
                                        <ArrowIcon />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <div className="min-w-0 md:-ml-[5px]">
                        <section aria-labelledby="articles-heading">
                            <SectionHeading>
                                <span id="articles-heading">Articles</span>
                            </SectionHeading>
                            <ul className="mt-6 flex flex-col gap-6 text-base leading-[1.5] md:text-[20px]">
                                {articles.map((article) => (
                                    <li key={article._id}>
                                        <Link
                                            href={`/literature/articles/${article.slug}`}
                                            className="transition-colors hover:text-[#174D79] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174D79]"
                                        >
                                            Into <em>{article.title}</em>
                                            <ArrowIcon />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <section aria-labelledby="magazines-heading" className="mt-20">
                            <SectionHeading>
                                <span id="magazines-heading">Magazines</span>
                            </SectionHeading>
                            <p className="mt-6 text-base leading-[1.5] md:text-[20px]">
                                <a
                                    href="https://www.instagram.com/p/Dg9EkVAB94G/?dmpr=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA=="
                                    target="_blank"
                                    rel="noreferrer"
                                    className="transition-colors hover:text-[#174D79] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174D79]"
                                >
                                    Applications for Issue One are Open! 
                                    Learn more here <ArrowIcon />
                                </a>
                            </p>
                        </section>

                        <section aria-labelledby="elsewhere-heading" className="mt-28">
                            <SectionHeading>
                                <span id="elsewhere-heading">Elsewhere</span>
                            </SectionHeading>
                            <p className="mt-6 text-base leading-[1.5] md:text-[20px]">
                                <a
                                    href="https://www.calameo.com/read/007184920516f47aef844"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="transition-colors hover:text-[#174D79] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174D79]"
                                >
                                    <em>The Kettle</em> (Matchbox Magazine)
                                    <ArrowIcon />
                                </a>
                            </p>
                        </section>
                    </div>
                </section>

                <section
                    aria-label="A note about writing poetry"
                    className="mx-auto grid w-full max-w-[90rem] grid-cols-1 justify-items-center gap-4 px-6 pb-12 sm:px-10 md:grid-cols-2 md:gap-8 md:pb-16"
                >
                    <div className="relative aspect-square w-[min(70vw,19.4375rem)] overflow-hidden md:col-span-2">
                        <Image
                            src="/photos/literature-branch-easter-egg.png"
                            alt=""
                            width={311}
                            height={311}
                            sizes="(max-width: 640px) 70vw, 311px"
                            className="absolute left-[-34.67%] top-[0.04%] h-full w-[134.6%] max-w-none object-fill"
                        />
                    </div>
                    <p className="max-w-[19.4375rem] text-base leading-[1.75] md:col-span-2 md:justify-start md:text-[20px]">
                        <span className="text-[#69B3E7]">Write</span> your most perfect piece of
                        poetry in a drawling theater history class, at the perfect, distressing
                        moment where if I do not regurgitate these words immediately, I would{" "}
                        <span className="text-[#69B3E7]">alternatively</span> puke on my lap desk,
                        collapse, and fade into obscurity forever.
                    </p>
                </section>
            </main>
        </LiteratureShell>
    );
}
