import styles from "./page.module.css";
import Header from "../sections/header/Header";
import List from "../sections/list/List";
import Footer from "../sections/footer/Footer";
import About from "../sections/about/About";
import OfficeLocation from "../sections/place/Place";
import Hero from "../sections/hero/Hero";
import Events from "../sections/events/Events";
import Prices from "../sections/prices/Prices";
import Programming from "../sections/programming/Programming";
import Inquiry from "../sections/inquiry/Inquiry";
import Testimonials from "../sections/testimonials/Testimonials";

export const revalidate = 3600;

export default function Home() {
  return (
    <div className={styles.page}>
      <Header />
      <main id="main" className={styles.main}>
        <Hero />
        <About />
        <List />
        <Inquiry />
        <Testimonials />
        <Prices />
        <Events />
        <Programming />
        <OfficeLocation />
      </main>
      <Footer />
    </div>
  );
}
