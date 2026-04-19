const input = document.getElementById('search');
const results = document.getElementById('results');

input.addEventListener('input', async () => {
  const query = input.value.toLowerCase();

  const response = await fetch('http://localhost:8080/search?query=' + query);
  const data = await response.json();

  results.innerHTML = '';

  data.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    results.appendChild(li);
  });
});