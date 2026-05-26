import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AnalyzerPage from './pages/AnalyzerPage';
import SummaryPage from './pages/SummaryPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<AnalyzerPage />} />
      <Route path="/summary" element={<SummaryPage />} />
      <Route path="*" element={<AnalyzerPage />} />
    </Routes>
  );
}
