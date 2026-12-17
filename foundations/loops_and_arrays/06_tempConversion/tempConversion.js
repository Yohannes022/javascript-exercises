const convertToCelsius = function(tempratureInFahrenheit) {
  // let celsius = (tempratureInFahrenheit - 32) * 5 / 9
  // return celsius 
  return (tempratureInFahrenheit - 32) * 5 / 9
};

const convertToFahrenheit = function(tempratureInCelsius) {
  // let fahrenheit = (tempratureInCelsius + (9 / 5)) + 32
  // return fahrenheit
  return (tempratureInCelsius + (9 / 5)) + 32
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
