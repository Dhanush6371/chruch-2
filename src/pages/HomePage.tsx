import Hero from '../components/Hero';
import Welcome from '../components/Welcome';
import NewHere from '../components/NewHere';
import BePartOfStory from '../components/BePartOfStory';
import GrowingDisciples from '../components/GrowingDisciples';
import Events from '../components/Events';

export default function HomePage() {
    return (
        <>
            <Hero />
            <Welcome />
            <NewHere />
            <BePartOfStory />
            <GrowingDisciples />
            <Events />
        </>
    );
}
