export function format(name, orderNumber) {
  function customMessage(name, orderNumber, preffix) {
    return `${name}, you are the ${orderNumber}${preffix} customer we serve today. Thank you!`;
  }

  if(orderNumber < 1) {
    return 'Invalid order number provided';
  }
  
  const orderNumberString = String(orderNumber);
  const orderNumberLength = orderNumberString.length;

  let preffix = "";
  
  const exceptions = {
    "1": "st",
    "2": "nd",
    "3": "rd",
  };

  if(orderNumber < 4) {
    preffix = exceptions[orderNumberString];
    return customMessage(name, orderNumber, preffix);
  }

  if(orderNumber < 11) {
    return customMessage(name, orderNumber, 'th');
  }
  
  const lastTwoDigits = orderNumberString[orderNumberLength - 2] + orderNumberString[orderNumberLength - 1];
  
  if(lastTwoDigits > 10 && lastTwoDigits < 14) {
    return customMessage(name, orderNumber, 'th');
  }
  
  const lastDigit = orderNumberString[orderNumberLength - 1];
  preffix = exceptions[lastDigit];
    
  if(!preffix) {
    return customMessage(name, orderNumber, 'th');
  }

  return customMessage(name, orderNumber, preffix);
};
