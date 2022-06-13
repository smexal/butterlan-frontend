import { Header } from 'components/header/header';
import { useParams } from 'react-router-dom';

const DynamicPage = () => {
  let { page } = useParams();
  return (
    <div className="home">
      <Header />
      <div className="wrapper">
        <h1>{page}</h1>
      </div>
    </div>
  );
};

export default DynamicPage;
