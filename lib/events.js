export function getTicketAmount(event) {
  if (event.tickets?.data.length > 0) {
    let amount = 0;
    event.tickets.data.forEach((ticket_type) => {
      amount += ticket_type.attributes.stock;
    });
    return amount;
  }
  if (event.participants_manual > 0) {
    return event.participants_manual;
  }
}
