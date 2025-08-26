import { BrowserRouter, Routes, Route } from 'react-router-dom';
import DaftarBarang from './components/daftarBarang';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DaftarBarang />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
