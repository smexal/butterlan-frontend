import React from 'react';

import './theme/reset.scss';
import 'react-toastify/dist/ReactToastify.min.css';
import './theme/main.scss';
import './theme/layout/header.scss';
import './theme/layout/footer.scss';
import './theme/layout/app.scss';

import { Header } from 'components/layout/header';
import { Footer } from 'components/layout/footer';
import { Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Home from './views/home';
import DesignSystem from './views/design-system';
import DynamicPage from 'views/dynamic-page';
import Login from 'views/login';
import Profile from 'views/profile';
import Event from 'views/event';
import Cart from 'views/cart';
import Checkout from 'views/checkout';

const App = () => {
  return (
    <div className="app">
      <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"></meta>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="c/:page" element={<DynamicPage />} />
          <Route path="event/:slug" element={<Event />} />
          <Route path="login" element={<Login />} />
          <Route path="profile" element={<Profile />} />
          <Route path="profile/orders" element={<Profile />} />
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="design-system" element={<DesignSystem />} />
        </Routes>
        <ToastContainer position="bottom-right" theme="dark" />
      </main>
      <Footer />
    </div>
  );
};

export default App;
