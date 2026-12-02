import Head from "next/head";
import Banner from "./components/Banner";
import Consulting from "./components/Consulting";
import Experience from "./components/Experience";
import Finance from "./components/Finance";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Monitoring from "./components/Monitoring";
import TopSection from "./components/TopSection";
import AboutUs from "./components/AboutUs";

export default function Page() {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Header />
      <TopSection />
      <Consulting />
      <AboutUs />
      <Monitoring />
      <Experience />
      <Banner />
      <Finance />
      <Footer />
    </>
  );
}
