import './theme/reset.scss';
import './theme/main.scss';
import { Routes, Route } from 'react-router-dom';
import Home from './views/home';
import DesignSystem from './views/design-system';

const App = () =>  {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="design-system" element={<DesignSystem />} />
      </Routes>
    </div>
  );
}

export default App;
