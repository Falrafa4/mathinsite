import { useLayoutEffect } from "react";
import PageLayout from "../components/layout/PageLayout";
import Features from "../components/home/Features";
import Roadmap from "../components/home/Roadmap";
import Quote from "../components/home/Quote";
import Articles from "../components/home/Articles";
import CtaProfile from "../components/home/CtaProfile";

export default function Home() {
  useLayoutEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <PageLayout withHero={true}>
      <Features />
      <Roadmap />
      <Quote />
      <Articles />
      <CtaProfile />
    </PageLayout>
  );
}
