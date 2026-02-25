import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { Properties } from './pages/Properties';
import { PropertyDetail } from './pages/PropertyDetail';
import { Profile } from './pages/Profile';
import { Valuation } from './pages/Valuation';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="properties" element={<Properties />} />
          <Route path="property/:id" element={<PropertyDetail />} />
          <Route path="profile" element={<Profile />} />
          <Route path="valuation" element={<Valuation />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
