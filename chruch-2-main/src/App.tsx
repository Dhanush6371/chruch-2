import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import ImNewHerePage from './pages/ImNewHerePage';
import WhoIsJesusPage from './pages/WhoIsJesusPage';
import PlanningYourVisitPage from './pages/PlanningYourVisitPage';
import VisionAndValuesPage from './pages/VisionAndValuesPage';
import WhatWeBelievePage from './pages/WhatWeBelievePage';
import GlobalPicturePage from './pages/GlobalPicturePage';
import LifeOfLibertyPage from './pages/LifeOfLibertyPage';
import LibertyGroupsPage from './pages/LibertyGroupsPage';
import LibertyKidsPage from './pages/LibertyKidsPage';
import YouthPage from './pages/YouthPage';
import YoungAdultsPage from './pages/YoungAdultsPage';
import RefreshWomenPage from './pages/RefreshWomenPage';
import RealMenPage from './pages/RealMenPage';
import CoffeeHousePage from './pages/CoffeeHousePage';
import PrayerTeachingPage from './pages/PrayerTeachingPage';
import SundayGatheringsPage from './pages/SundayGatheringsPage';
import PlacesOfLibertyPage from './pages/PlacesOfLibertyPage';
import NewportLocationPage from './pages/NewportLocationPage';
import RiscaLocationPage from './pages/RiscaLocationPage';
import MediaPage from './pages/MediaPage';
import ListenAgainPage from './pages/ListenAgainPage';
import VideoSessionsPage from './pages/VideoSessionsPage';
import MoreResourcesPage from './pages/MoreResourcesPage';
import ExploringFaithPage from './pages/ExploringFaithPage';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="font-body bg-white min-h-screen">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/im-new-here" element={<ImNewHerePage />} />
          <Route path="/im-new-here/who-is-jesus" element={<WhoIsJesusPage />} />
          <Route path="/im-new-here/planning-your-visit" element={<PlanningYourVisitPage />} />
          <Route path="/im-new-here/vision-and-values" element={<VisionAndValuesPage />} />
          <Route path="/im-new-here/what-we-believe" element={<WhatWeBelievePage />} />
          <Route path="/im-new-here/global-picture" element={<GlobalPicturePage />} />
          <Route path="/life-of-liberty" element={<LifeOfLibertyPage />} />
          <Route path="/life-of-liberty/liberty-groups" element={<LibertyGroupsPage />} />
          <Route path="/life-of-liberty/liberty-kids" element={<LibertyKidsPage />} />
          <Route path="/life-of-liberty/youth" element={<YouthPage />} />
          <Route path="/life-of-liberty/young-adults" element={<YoungAdultsPage />} />
          <Route path="/life-of-liberty/refresh-women" element={<RefreshWomenPage />} />
          <Route path="/life-of-liberty/real-men" element={<RealMenPage />} />
          <Route path="/life-of-liberty/coffee-house" element={<CoffeeHousePage />} />
          <Route path="/life-of-liberty/prayer-teaching" element={<PrayerTeachingPage />} />
          <Route path="/sunday-gatherings" element={<SundayGatheringsPage />} />
          <Route path="/sunday-gatherings/places-of-liberty" element={<PlacesOfLibertyPage />} />
          <Route path="/sunday-gatherings/newport" element={<NewportLocationPage />} />
          <Route path="/sunday-gatherings/risca" element={<RiscaLocationPage />} />
          <Route path="/media" element={<MediaPage />} />
          <Route path="/media/listen-again" element={<ListenAgainPage />} />
          <Route path="/media/video-sessions" element={<VideoSessionsPage />} />
          <Route path="/media/more-resources" element={<MoreResourcesPage />} />
          <Route path="/exploring-faith" element={<ExploringFaithPage />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
