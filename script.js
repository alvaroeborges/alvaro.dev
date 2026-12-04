/* Álvaro Borges: alternância de tema e menu do celular */

const raiz = document.documentElement;
const botaoTema = document.getElementById('tema');
const menu = document.getElementById('menu');

botaoTema.setAttribute('aria-pressed', String(raiz.dataset.theme === 'light'));

botaoTema.addEventListener('click', () => {
  const claro = raiz.dataset.theme !== 'light';

  if (claro) raiz.dataset.theme = 'light';
  else delete raiz.dataset.theme;

  botaoTema.setAttribute('aria-pressed', String(claro));

  try {
    localStorage.setItem('tema', claro ? 'light' : 'dark');
  } catch (erro) {
    // Navegação privada: a escolha vale só para esta visita.
  }
});

// Fecha o menu depois que o visitante escolhe uma seção
menu.addEventListener('click', (evento) => {
  if (evento.target.closest('a') && menu.hidePopover) menu.hidePopover();
});
