import Header from "./Components/Header.jsx";
import Footer from "./Components/Footer.jsx";
import Food from "./Components/Food.jsx";
import AboutMeCard from "./Components/AboutMeCard.jsx";
import InterestCard from "./Components/InterestCard.jsx";
import "./App.css";

function App() {
  return (
    <div>
      <Header />
      <main>
        <h2>Welcome to my website!</h2>
        <Food />
        <AboutMeCard />
        <InterestCard />
      </main>
      <Footer />
    </div>
  );
}
export default App;