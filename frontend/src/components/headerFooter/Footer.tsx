import React from "react";

interface FooterBlock {
    headline: string;
    Content: string;
    copy: string;
    title: string;
}

const Footer = ({ block }: { block: FooterBlock }) => {
    if (!block) return null;

    return (
        <footer className="p-5 px-8 bg-gray-800 text-white flex justify-between items-center">
            <div className="w-[30vw] ">
                <h2 className="text-xl font-bold ">{block.headline}</h2>
                <p className="mt-2 text-gray-300">{block.Content}</p>
            </div>

            <small className="block mt-4">{block.copy}</small>
        </footer>
    );
};

export default Footer;