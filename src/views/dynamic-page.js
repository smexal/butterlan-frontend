import { Header } from 'components/header/header';
import { useDynamicPage } from 'hooks/useDynamicPage';
import { useParams } from 'react-router-dom';

const DynamicPage = () => {
  let { page } = useParams();
  const { content } = useDynamicPage(page);

  return ( 
    content ? 
    <div className="home">
      <Header />
      <div className="wrapper">
        <h1>{content.attributes.title}</h1>
      </div>
    </div> 
    : <></>
  );
};

export default DynamicPage;
