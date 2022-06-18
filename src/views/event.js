import { useParams } from 'react-router-dom';

const Event = () => {
  let { eventId } = useParams();

  return (  
  <div className="event">
    <div className="wrapper">
      <h1>{eventId}</h1>
    </div>
  </div>
  )
};

export default Event;
