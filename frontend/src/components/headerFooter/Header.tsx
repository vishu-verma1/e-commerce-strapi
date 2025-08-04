"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { StrapiImage } from "../StrapiImage";

interface NavigationItem {
    id: number;
    cta: string;
    href: string;
    isExternal: boolean | null;
}

interface HeaderBlock {
    __component: string;
    id: number;
    title: string;
    navigation: NavigationItem[];
    logo?: {
        logo?: {
            url?: string;
            alternativeText?: string;
        };
    };
}

export default function Header({ blocks }: { blocks: HeaderBlock[] }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [navigation, setNavigation] = useState<NavigationItem[]>([]);
    const [logo, setLogo] = useState<{ url: string; alternativeText: string } | null>(null);

    useEffect(() => {
        const auth = localStorage.getItem("auth");
        setIsAuthenticated(!!auth);

        // Choose the appropriate header block based on auth status
        const navBlock = blocks.find((block) =>
            isAuthenticated ? block.title === "authNavigationLink" : block.title === "guestLink"
        );

        if (navBlock) {
            setNavigation(navBlock.navigation || []);
            if (navBlock.logo?.logo) {
                setLogo({
                    url: navBlock.logo.logo.url || "",
                    alternativeText: navBlock.logo.logo.alternativeText || "Logo",
                });
            }
        }
    }, [blocks, isAuthenticated]);

    return (
        <header className="absolute w-full z-30">
            <nav className="flex justify-between items-center p-5 px-8">
                {logo && (
                    <div className="logo">
                        <StrapiImage
                            src={logo.url}
                            alt={logo.alternativeText}
                            className="h-12 w-32"
                            width={1000}
                            height={1000}
                        />
                    </div>
                )}
                <div className="gap-10 flex text-2xl font-semibold">
                    {navigation.length > 0 ? (
                        navigation.map((item) => (
                            <Link key={item.id} href={item.href} >
                                <button className="cursor-pointer bg-[#ffffff73] py-1 px-3 rounded-md shadow-lg" >{item.cta}</button>

                            </Link>
                        ))
                    ) : (
                        <p></p>
                    )}
                </div>
            </nav>
        </header>
    );
}