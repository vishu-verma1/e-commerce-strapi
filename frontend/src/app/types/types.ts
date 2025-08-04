export type Block = {
  id: number;
  documentId: string;
  url: string;
  alternativeText: string | null;
  __component?: string; // Optional if present in some blocks
};

export type HomePageData = {
  id: number;
  documentId: string;
  headline: string;
  Description: string;
  blocks: Banner[];
};

export  type BannerBlock = {
  id: number;
  documentId: string;
  url: string;
  alternativeText: string | null;
};

type cta ={
  cta:string;
  href:string;
  isExternal:boolean;
}

export type Banner = {
  id: number;
  heading: string;
  content: string;
  Prev: BannerBlock;
  bgImage: BannerBlock;
  next: BannerBlock;
  product: BannerBlock;
  __component: string; // e.g., "blocks.banner"
  cta:cta;
};
