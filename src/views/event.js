import { Article } from 'components/cards/article';
import { IconButton } from 'components/forms/icon-button';
import { useSingleEvent } from 'hooks/useSingleEvent';
import { useParams } from 'react-router-dom';

import '../theme/views/event.scss';

const Event = () => {
  let { slug } = useParams();
  const { event } = useSingleEvent({slug: slug});

  console.log(event);

  return ( event ? 
    <div className="event">
      <div className="wrapper">
        <h1>{event.title} <span className="highlight">{event.motto}</span></h1>
        <div className="tickets">
        {"data" in event.tickets ? event.tickets.data.map(buyable_ticket => {
          return (<Article data={buyable_ticket} />)
        }) : <></>}
        </div>
        <IconButton icon="arrow-right" label="hallo efoo" />
      </div>
    </div> 
  : <></>
  )
};

export default Event;
