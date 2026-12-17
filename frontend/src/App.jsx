import React from 'react';
import { AppProvider, useApp } from './context';
import { Header, Footer, MiniCartDrawer, ToastContainer } from './components';
import { HomePage, MedicinesPage, DetailsPage, CartPage, ProfilePage } from './pages';

function AppContent() {
  const { activePage } = useApp();

  return (
    <div className="app-container">
      <ToastContainer />
      <Header />
      <MiniCartDrawer />

      <main>
        {activePage === 'home' && <HomePage />}
        {activePage === 'medicines' && <MedicinesPage />}
        {activePage === 'details' && <DetailsPage />}
        {activePage === 'cart' && <CartPage />}
        {activePage === 'profile' && <ProfilePage />}
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
