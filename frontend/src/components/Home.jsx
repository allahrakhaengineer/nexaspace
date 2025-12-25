import Header from "./layout/Header"
import Hero from "./sections/Hero"
import Communities from "./sections/Communities"
import NeverSettle from "./sections/NeverSettle"
import Properties from "./sections/Properties"
import Footer from "./layout/Footer"

const Home = () => {
  return (
    <>
        <Header />
        <Hero />
        <Communities />
        <NeverSettle />
        <Properties />
        <Footer />
    </>
  )
}

export default Home