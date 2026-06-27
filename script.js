// Menu Mobile
const menuBotao = document.querySelector('.menu-mobile');
const navegacao = document.querySelector('.navegacao');

menuBotao.addEventListener('click', () => {
    navegacao.classList.toggle('ativo');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.navegacao a').forEach(link => {
    link.addEventListener('click', () => {
        navegacao.classList.remove('ativo');
    });
});

// Rolagem suave para links internos
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const alvo = document.querySelector(this.getAttribute('href'));
        if (alvo) {
            alvo.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Validação e envio do formulário
const formulario = document.getElementById('formulario-contato');
const mensagemSucesso = document.getElementById('mensagem-sucesso');

formulario.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Capturar valores
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    // Validação simples
    if (nome && email && mensagem) {
        // Simulação de envio
        mensagemSucesso.style.display = 'block';
        formulario.reset();

        // Ocultar mensagem após 5 segundos
        setTimeout(() => {
            mensagemSucesso.style.display = 'none';
        }, 5000);
    }
});

// Efeito de destaque na rolagem
window.addEventListener('scroll', () => {
    const cabecalho = document.querySelector('.cabecalho');
    if (window.scrollY > 50) {
        cabecalho.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        cabecalho.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
        cabecalho.style.backgroundColor = '#fff';
        cabecalho.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
    }
});