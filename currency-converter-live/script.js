
const fromCurrency = document.getElementById('from-currency');
const toCurrency = document.getElementById('to-currency');
const amountInput = document.getElementById('amount');
const resultDiv = document.getElementById('result');
const convertBtn = document.getElementById('convert-btn');

const currencies = ['USD', 'EUR', 'GBP', 'NGN', 'JPY', 'CAD', 'AUD', 'INR'];

currencies.forEach(currency => {
  const option1 = document.createElement('option');
  option1.value = currency;
  option1.text = currency;
  fromCurrency.add(option1);
  const option2 = document.createElement('option');
  option2.value = currency;
  option2.text = currency;
  toCurrency.add(option2);
});

fromCurrency.value = 'USD';
toCurrency.value = 'NGN';

convertBtn.addEventListener('click', () => {
  const amount = parseFloat(amountInput.value);
  const from = fromCurrency.value;
  const to = toCurrency.value;

  if (isNaN(amount) || amount <= 0) {
    resultDiv.innerText = 'Please enter a valid amount.';
    return;
  }

  fetch(`https://api.exchangerate-api.com/v4/latest/${from}`)
    .then(response => response.json())
    .then(data => {
      const rate = data.rates[to];
      if (rate) {
        const converted = (amount * rate).toFixed(2);
        resultDiv.innerText = `${amount} ${from} = ${converted} ${to}`;
      } else {
        resultDiv.innerText = 'Conversion rate not available.';
      }
    })
    .catch(() => {
      resultDiv.innerText = 'Failed to fetch exchange rates. Please try again.';
    });
});
