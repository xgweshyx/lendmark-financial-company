const countryStateData = {
  "USA": ['Alabama','Alaska','American Samoa','Arizona','Arkansas','California','Colorado','Connecticut','Delaware','District of Columbia','Federated States of Micronesia','Florida','Georgia','Guam','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana','Maine','Marshall Islands','Maryland','Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada','New Hampshire','New Jersey','New Mexico','New York','North Carolina','North Dakota','Northern Mariana Islands','Ohio','Oklahoma','Oregon','Palau','Pennsylvania','Puerto Rico','Rhode Island','South Carolina','South Dakota','Tennessee','Texas','Utah','Vermont','Virgin Island','Virginia','Washington','West Virginia','Wisconsin','Wyoming'],
  "Canada": [
    "Alberta",
    "British Columbia",
    "Manitoba",
    "New Brunswick",
    "Newfoundland and Labrador",
    "Nova Scotia",
    "Ontario",
    "Prince Edward Island",
    "Quebec",
    "Saskatchewan",
    "Northwest Territories",
    "Nunavut",
    "Yukon"
],
  "UK": [
  "England",
  "Scotland",
  "Wales",
  "Northern Ireland"
]
  // Add more countries and their states
};
const countrySelect = document.getElementById('country');
const stateSelect = document.getElementById('state');

// Populate country dropdown
for (const country in countryStateData) {
  const option = document.createElement('option');
  option.value = country;
  option.textContent = country;
  countrySelect.appendChild(option);
}
countrySelect.addEventListener('change', () => {
  const selectedCountry = countrySelect.value;
  stateSelect.innerHTML = '<option value="" disabled selected>Select a state</option>'; // Clear previous states

  if (selectedCountry && countryStateData[selectedCountry]) {
    const states = countryStateData[selectedCountry];
    states.forEach(state => {
      const option = document.createElement('option');
      option.value = state;
      option.textContent = state;
      stateSelect.appendChild(option);
    });
  }
});

    window.onload = function() {
        var loader = document.getElementById('page-loader');
        if (loader) {
            loader.style.display = 'none'; // Hide the loader
        }
    };