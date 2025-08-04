import HeroSection from "@/components/homePageComponents/HeroSection";
import { getHomePage } from "@/services/fetchHomePage";
import { notFound } from "next/navigation";

const loader = async () => {
  const { data } = await getHomePage();
  if (!data) notFound()
  // console.log(data, "------")
  return data;
}

export default async function Home() {
  const data = await loader();

  // console.log(data, "------")

  return (
    <main>
      <section className="heroSection">
        <HeroSection blocks={data.blocks[0]}/>
      </section>
    </main>
  );
}
