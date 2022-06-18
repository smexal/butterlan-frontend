import { useSingleEvent } from 'hooks/useSingleEvent';
import { useParams } from 'react-router-dom';

import '../theme/views/event.scss';

const Event = () => {
  let { slug } = useParams();
  const { event } = useSingleEvent({slug: slug});

  console.log(event);

  return (  
  <div className="event">
    <div className="wrapper">
      <h1>{event.title} <span className="highlight">{event.motto}</span></h1>
    </div>
  </div>
  )
};

export default Event;
