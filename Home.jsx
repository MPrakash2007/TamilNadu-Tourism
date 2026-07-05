import Layout from "../components/Layout/Layout";

import Hero from "../components/Hero/Hero";
import WhyVisit from "../components/WhyVisit/WhyVisit";
import History from "../components/History/History";
import Categories from "../components/Categories/Categories";

function Home() {
  return (
    <Layout>

      <Hero />

      <WhyVisit />

      <History />

      <Categories />

    </Layout>
  );
}

export default Home;