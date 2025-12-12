import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './layouts/Layout';
import Home from './pages/Home';
import DocumentList from './pages/DocumentList';
import DocumentForm from './pages/DocumentForm';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="documents" element={<DocumentList />} />
          <Route path="documents/:id" element={<DocumentForm />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
