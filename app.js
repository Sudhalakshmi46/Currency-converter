let select = document.querySelectorAll('.currency');
let button = document.getElementById('button');
let swapBtn = document.getElementById('swap');
let input = document.getElementById('input');
let resultBox = document.getElementById('result');

// Fetch currencies
fetch('https://api.frankfurter.app/currencies')
  .then(res => res.json())
  .then(res => displayDropDown(res));

function displayDropDown(res) {
  let curr = Object.entries(res);
  for (let i = 0; i < curr.length; i++) {
    let opt = `<option value="${curr[i][0]}">${curr[i][0]} - ${curr[i][1]}</option>`;
    select[0].innerHTML += opt;
    select[1].innerHTML += opt;
  }
}

// Convert button
button.addEventListener('click', () => {
  let curr1 = select[0].value;
  let curr2 = select[1].value;
  let inputVal = input.value;

  if (!inputVal) {
    alert("Please enter an amount to convert.");
    return;
  }

  if (curr1 === curr2) {
    alert("Choose different currencies");
  } else {
    convert(curr1, curr2, inputVal);
  }
});

// Swap button
swapBtn.addEventListener('click', () => {
  let temp = select[0].value;
  select[0].value = select[1].value;
  select[1].value = temp;

  // Swap values too (optional)
  let tempVal = input.value;
  input.value = resultBox.value.replace(/[^0-9.]/g, ""); // strip currency code
  resultBox.value = tempVal;
});

function convert(curr1, curr2, inputVal) {
  const host = 'api.frankfurter.app';
  fetch(`https://${host}/latest?amount=${inputVal}&from=${curr1}&to=${curr2}`)
    .then(resp => resp.json())
    .then((data) => {
      let result = Object.values(data.rates)[0];
      resultBox.value = `${result.toFixed(2)} ${curr2}`;
    })
    .catch(() => {
      alert("Error fetching conversion. Please try again.");
    });
}
