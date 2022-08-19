export const subtractWeeks = (numOfWeeks, date = new Date()) => {
  const dateCopy = new Date(date.getTime());
  dateCopy.setDate(dateCopy.getDate() - numOfWeeks * 7);

  return dateCopy;
};

export const formatDate = (date, long = false) => {
  if (typeof date == 'string') {
    date = new Date(date);
  }
  let day = (date.getDay() + 1).toString().padStart(2, '0');
  let month = (date.getMonth() + 1).toString().padStart(2, '0');
  let year = date.getFullYear();
  let min = date.getMinutes().toString().padStart(2, '0');
  let hour = date.getHours().toString().padStart(2, '0');
  if (long) {
    return `${day}.${month}.${year} ${hour}:${min}`;
  } else {
    return `${day}.${month}.${year}`;
  }
};
