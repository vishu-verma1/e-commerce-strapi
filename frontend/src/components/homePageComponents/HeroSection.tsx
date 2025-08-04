import { Banner } from "@/app/types/types";
import React from "react";
import { StrapiImage } from "../StrapiImage";
import Link from "next/link";

type HeroSectionProps = {
    blocks: Banner;
};

const HeroSection: React.FC<HeroSectionProps> = ({ blocks }) => {
    return (
        <div className="relative h-screen">
            <div>
                <StrapiImage
                    src={blocks.bgImage.url}
                    alt={blocks.bgImage.alternativeText || "Background"}
                    className="h-full absolute -z-10"
                    width={1920}
                    height={1080}
                />
                <div className="h-[100vh] flex w-full items-center justify-center relative">
                    <div className="flex justify-around px-36 ">
                        <div className="max-w-[50%]">
                            <h1 className="text-5xl mb-8 font-bold">{blocks.heading}</h1>
                            <p className="text-gray-400 mb-5 ">{blocks.content}</p>

                            <Link href={blocks.cta.href}><button className="p-2 px-3 bg-orange-400 hover:bg-orange-300 cursor-pointer">{blocks.cta.cta}</button></Link>
                        </div>
                        <StrapiImage
                            src={blocks.product.url}
                            alt={blocks.product.alternativeText || "product"}
                            className="h-[50vh] w-[50vw]"
                            width={1000}
                            height={1000}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;