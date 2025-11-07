const { createApp } = Vue;

createApp({
  data() {
    return {
      // A página inicial: 'quem-sou-eu'
      paginaAtual: 'quem-sou-eu',
      
      // O conteúdo das secções está todo aqui
      // para separar o HTML e tornar
      // a manutenção do conteúdo mais fácil
      secoes: {
        'quem-sou-eu': {
          titulo: 'Quem Sou Eu?',
          conteudo: `
            <p>Olá! O meu nome é Margarida Oliveira e sou licenciada em Engenharia informática pela Universidade Aberta.
            Desde cedo que me interesso pelo desenvolvimento web e por criar soluções que resolvem problemas reais e melhoram 
            a vida das pessoas. O meu objetivo é continuar a aprender e a evoluir como profissional
            nesta área.</p>
          `
        },
        'o-que-faco': {
          titulo: 'O que faço?',
          conteudo: `
            <p>Sou estudante no mestrado de Engenharia informática da Universidade Aberta.</p>
          `
        },
        'hobbies': {
          titulo: 'Hobbies',
          conteudo: `
            <p>Fora do trabalho, gosto de me dedicar a atividades que estimulam a minha criatividade e bem-estar:</p>
            <ul>
              <li>Fotografia de paisagens</li>
              <li>Legos</li>
              <li>Ler livros de ficção científica</li>
              <li>Fazer caminhadas na natureza</li>
            </ul>
          `
        }
      }
    }
  }
}).mount('#app');