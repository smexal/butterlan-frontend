import './theme/reset.scss';
import './theme/main.scss';
import './theme/header.scss';
import { Routes, Route } from 'react-router-dom';
import Home from './views/home';
import DesignSystem from './views/design-system';
import DynamicPage from 'views/dynamic-page';
import { Header } from 'components/header/header';

const App = () =>  {
  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="c/:page" element={<DynamicPage />} />
        <Route path="design-system" element={<DesignSystem />} />
      </Routes>
    </div>
  );
}

export default App;
