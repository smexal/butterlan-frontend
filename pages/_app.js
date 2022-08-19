import { ToastContainer } from 'react-toastify';
import { Footer } from 'components/layout/footer';
import { Header } from 'components/layout/header';

import 'react-toastify/dist/ReactToastify.min.css';
import '../theme/components/icon-button.scss';
import '../theme/views/cart.scss';
import '../theme/views/checkout.scss';
import '../theme/reset.scss';
import '../theme/main.scss';
import '../theme/layout/header.scss';
import '../theme/layout/footer.scss';
import '../theme/layout/app.scss';
import '../theme/views/login.scss';
import '../theme/views/dynamic-view.scss';
import '../theme/views/profile.scss';
import '../theme/views/profile.scss';
import '../theme/views/event.scss';
import '../theme/components/indicator.scss';
import '../theme/components/input.scss';
import '../theme/components/price.scss';
import '../theme/components/cards.scss';
import '../theme/components/cards.scss';
import '../theme/layout/sidebar.scss';
import '../theme/views/event.scss';
import '../theme/views/login.scss';
import '../theme/components/input.scss';
import '../theme/components/loader.scss';
import '../theme/components/card-article.scss';
import '../theme/views/dynamic-view.scss';
import '../theme/components/radio.scss';
import '../theme/views/home.scss';

export default function App({ Component, pageProps }) {
  return (
    <>
      <Header />
      <Component {...pageProps} />
      <ToastContainer position="bottom-right" theme="dark" />
      <Footer />
    </>
  );
}
