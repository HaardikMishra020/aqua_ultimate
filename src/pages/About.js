import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AboutUs from '../components/AboutUs';

export default function About() {
    return (
        <div className="min-h-screen bg-background">
            <Navbar home={false} />
            <AboutUs/>
            <Footer/>
        </div>
    );
  }
