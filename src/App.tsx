import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ExploringFaith from './pages/ExploringFaith';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/exploring-faith" element={<ExploringFaith />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
