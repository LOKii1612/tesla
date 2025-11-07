import './App.css';
import Header from './components/header/Header'; // Import the Header component
import Banner from './components/banner/Banner'
import Carousel from './components/carousel/Carousel';
import PromoGrid from './components/promogrid/PromoGrid';
import FeaturesShowcase from './components/features/FeaturesShowcase';
import FindChargeBanner from './components/map/FindChargeBanner';
import EnergyCarousel from './components/carousel/EnergyCarousel';
import FooterSection from './components/footer/FooterSection';
import QuickActionsFooter from './components/footer/QuickActionsFooter';
import ChargerMap from './components/map/ChargerMap';
import UserForm from './components/UserForm';


function App() {
  return (
    <div className="App">
      <nav>
        <Header />
      </nav>
      <main>
          <Banner />
          
          <Carousel />
          <PromoGrid />
          
          <FeaturesShowcase />
          <ChargerMap />
          <FindChargeBanner />
          <EnergyCarousel />
          <UserForm />
         
          
          
          
      </main>
      <footer>
         <FooterSection />
        <QuickActionsFooter />

      </footer>
    </div>
  );
}

export default App;