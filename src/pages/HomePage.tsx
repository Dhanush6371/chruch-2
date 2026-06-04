import Header from '../components/Header';
import Hero from '../components/Hero';
import Welcome from '../components/Welcome';
import NewHere from '../components/NewHere';
import BePartOfStory from '../components/BePartOfStory';
import GrowingDisciples from '../components/GrowingDisciples';
import Events from '../components/Events';
import Footer from '../components/Footer';

export default function HomePage() {
    return (
        <div className="font-body bg-white min-h-screen">
            <Header />
            <Hero />
            <Welcome />
            <NewHere />
            <BePartOfStory />
            <GrowingDisciples />
            <Events />
            <Footer />
        </div>
    );
}
