import { useLayoutEffect } from "react";
import { useNavigationType } from "react-router";
import PageLayout from "../components/layout/PageLayout";
import Features from "../components/home/Features";
import Roadmap from "../components/home/Roadmap";
import Quote from "../components/home/Quote";
import Articles from "../components/home/Articles";
import CtaProfile from "../components/home/CtaProfile";

export default function Home() {
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: "instant" });
    } else if (navigationType !== "POP") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [navigationType]);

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
