const toggleButton = document.getElementById('theme-toggle');
const body = document.body;

// Verifica se há um tema salvo
const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
    body.setAttribute('data-theme', currentTheme);
}

toggleButton.addEventListener('click', () => {
    let theme = body.getAttribute('data-theme');
    
    if (theme === 'dark') {
        body.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    } else {
        body.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    }
});
document.getElementById('formContato').addEventListener('submit', function(evento) {
    evento.preventDefault(); // Evita que a página recarregue

    // Esconde o formulário
    this.style.display = 'none';

    // Exibe a mensagem de sucesso
    document.getElementById('mensagemSucesso').removeAttribute('hidden');
});