
import { HashRouter, Routes, Route } from 'react-router-dom';

import Welcome from './pages/welcome';
import Men from './pages/men';
import Women from './pages/women';
import Kids from './pages/kids';
import Activities from './pages/activities';

export default function App() {
    return (
        <HashRouter>
            <Routes>
                <Route path="/" element={<Welcome />} />
                <Route path="/men" element={<Men />} />
                <Route path="/women" element={<Women />} />
                <Route path="/kids" element={<Kids />} />
                <Route path="/activities" element={<Activities />} />
            </Routes>
        </HashRouter>
    );
}

