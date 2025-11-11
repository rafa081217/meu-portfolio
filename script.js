// ano no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();

// menu: marca link ativo conforme rolagem
const links = document.querySelectorAll('.menu a');
const secoes = [...links].map(a => document.querySelector(a.getAttribute('href')));

function marcarAtivo() {
  const pos = window.scrollY + 95; // compensa topo
  let ativo = links[0];
  secoes.forEach((sec, i) => {
    if (sec.offsetTop <= pos) ativo = links[i];
  });
  links.forEach(a => a.classList.remove('is-active'));
  ativo.classList.add('is-active');
}
window.addEventListener('scroll', marcarAtivo);
marcarAtivo();

// formulário (demonstração)
document.getElementById('formContato').addEventListener('submit', (e) => {
  e.preventDefault();
  const fd = new FormData(e.currentTarget);
  const nome = fd.get('nome')?.trim();
  const email = fd.get('email')?.trim();
  const msg = fd.get('mensagem')?.trim();

  if (!nome || !email || !msg) {
    alert('Preencha todos os campos.');
    return;
  }

  // Exemplo: abre e-mail pronto no cliente do usuário
  const assunto = encodeURIComponent('Contato pelo portfólio');
  const corpo = encodeURIComponent(`Olá Rafael,\n\nMeu nome é ${nome}.\n\n${msg}\n\nEmail para resposta: ${email}`);
  window.location.href = `mailto:rafaelribeiropm74@gmail.com?subject=${assunto}&body=${corpo}`;
});