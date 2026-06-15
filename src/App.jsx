import './app.css';
import Banner from './components/Banner';
import Footer from './components/Footer';
import Header from './components/Header';
import NewCollections from './components/NewCollections';
import OurTeams from './components/OurTeams';
import Products from './components/Products';

export default function App() {
  return (
    <div>
        <Header />
        <Banner />
        <Products />
        <NewCollections />
        <OurTeams />
        <Footer />
    </div>
  )
}
