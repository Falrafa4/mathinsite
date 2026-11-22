import PageLayout from "../components/layout/PageLayout";
import Features from "../components/home/Features";
import Roadmap from "../components/home/Roadmap";
import Quote from "../components/home/Quote";
import Articles from "../components/home/Articles";
import CtaProfile from "../components/home/CtaProfile";

export default function Home() {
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
