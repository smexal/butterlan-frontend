export function validateAddress(address) {
  const fields = ['street_no', 'zip', 'city', 'country'];
  let hasError = false;

  fields.forEach((key) => {
    if (!address[key]) {
      hasError = true;
      return;
    }
    if (address[key].length <= 3) {
      hasError = true;
      return;
    }
  });

  if (hasError) {
    return false;
  }
  return true;
}
