const dados = [
  {
    nome: "banana",
    resultados: [
      "Banana prata",
      "Banana nanica",
      "Banana da terra"
    ]
  },
  {
    nome: "carro",
    resultados: [
      "Carro esportivo",
      "Carro elétrico",
      "Carro antigo"
    ]
  },
  {
    nome: "cachorro",
    resultados: [
      "Cachorro pequeno",
      "Cachorro grande",
      "Raças de cachorro"
    ]
  }
];

// pega o que veio da URL
const params = new URLSearchParams(window.location.search);
const busca = params.get("busca");

document.getElementById("titulo").textContent = `Resultados para: ${busca}`;

const lista = document.getElementById("lista");

// encontra no JSON
const item = dados.find(d => d.nome === busca);

if (item) {
  item.resultados.forEach(r => {
    const li = document.createElement("li");
    li.textContent = r;
    lista.appendChild(li);
  });
} else {
  lista.innerHTML = "<li>Nada encontrado</li>";
}