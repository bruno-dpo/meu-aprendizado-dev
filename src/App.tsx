import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Animals from './pages/Animals';
import Adoption from './pages/Adoption';
import Reunification from './pages/Reunification';
import Shelters from './pages/Shelters';
import Resources from './pages/Resources';

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-slate-50">
        <Sidebar />
        <main className="ml-64 flex-1 p-8 min-h-screen">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/animais" element={<Animals />} />
            <Route path="/adocao" element={<Adoption />} />
            <Route path="/reunificacao" element={<Reunification />} />
            <Route path="/abrigos" element={<Shelters />} />
            <Route path="/recursos" element={<Resources />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
