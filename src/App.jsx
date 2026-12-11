import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AppNavbar from './components/AppNavbar';
import KatalogPage from './pages/KatalogPage';
import KelolaPage from './pages/KelolaPage';
import FormProdukPage from './pages/FormProdukPage';

function App() {
  return (
    <Router>
      <AppNavbar />
      <Routes>
        <Route path="/" element={<KatalogPage />} />
        <Route path="/kelola" element={<KelolaPage />} />
        <Route path="/tambah" element={<FormProdukPage />} />
        <Route path="/edit/:id" element={<FormProdukPage />} />
      </Routes>
    </Router>
  );
}

export default App;