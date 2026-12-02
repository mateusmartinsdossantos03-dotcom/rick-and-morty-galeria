async function carregarPersonagens() {
    const galeria = document.getElementById('galeria');
  
    try {
      // Chamada para a API do Rick and Morty
      const resposta = await fetch('https://rickandmortyapi.com/api/character');
      const dados = await resposta.json();
  
      galeria.innerHTML = dados.results.map(personagem => `
        <div class="card">
          <img src="${personagem.image}" alt="${personagem.name}">
          <h3>${personagem.name}</h3>
          <p class="${personagem.status === 'Alive' ? 'vivo' : 'morto'}">
            ● ${personagem.status} - ${personagem.species}
          </p>
        </div>
      `).join('');
    } catch (erro) {
      galeria.innerHTML = '<p>Erro ao carregar a API.</p>';
    }
  }
  
  carregarPersonagens();