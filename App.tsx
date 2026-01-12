import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Home } from './pages/Home';
import { IdentitySelect } from './pages/IdentitySelect';
import { FormBuilder } from './pages/FormBuilder';
import { CardDisplay } from './pages/CardDisplay';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/identity" element={<IdentitySelect />} />
        <Route path="/form" element={<FormBuilder />} />
        <Route path="/card" element={<CardDisplay />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
};

export default App;