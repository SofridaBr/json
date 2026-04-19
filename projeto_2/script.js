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

function buscar() {
  const input = document.getElementById("search").value.toLowerCase();
  const lista = document.getElementById("resultados");

  lista.innerHTML = "";

  if (input === "") return;

  const filtrados = dados.filter(item =>
    item.nome.toLowerCase().startsWith(input)
  );

  filtrados.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item.nome;

    // 👉 AQUI acontece o redirecionamento
    li.onclick = () => {
      window.location.href = `resultado.html?busca=${item.nome}`;
    };

    lista.appendChild(li);
  });
}