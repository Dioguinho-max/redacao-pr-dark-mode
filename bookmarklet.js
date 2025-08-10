(function(){
  // Força o modo escuro no atributo do site
  document.documentElement.setAttribute('data-toolpad-color-scheme','dark');
  document.documentElement.classList.remove('light');
  document.documentElement.classList.add('dark');

  // Define fundo e texto padrão
  document.body.style.backgroundColor = '#1a1a1a';
  document.body.style.color = '#ffffff';

  // Ajusta todos os elementos na página
  document.querySelectorAll('*').forEach(function(el){
    let bg = getComputedStyle(el).backgroundColor;
    let color = getComputedStyle(el).color;

    // Escurece fundos claros
    if (/rgb\(25[0-5], 25[0-5], 25[0-5]\)/.test(bg) || bg === 'rgb(255, 255, 255)' || bg === 'rgb(250, 250, 250)') {
      el.style.backgroundColor = '#2a2a2a';
    }

    // Clareia textos escuros
    if (color === 'rgb(0, 0, 0)' || color === 'rgb(33, 37, 41)' || color === 'rgb(55, 55, 55)') {
      el.style.color = '#ffffff';
    }

    // Destaca títulos
    if (/H[1-6]/.test(el.tagName)) {
      el.style.color = '#ffcc00';
      el.style.fontWeight = 'bold';
    }

    // Links em azul
    if (el.tagName === 'A') {
      el.style.color = '#4da6ff';
      el.style.textDecoration = 'underline';
    }
  });

  console.log("Modo escuro otimizado para leitura ativado!");
})();