document.getElementById('cadastroForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const usuario = document.getElementById('usuario').value;
    const senha = document.getElementById('senha').value;
    const confirmaSenha = document.getElementById('confirmaSenha').value;
    const mensagemDiv = document.getElementById('mensagem');
    const lista = document.getElementById('listaCadastros');

    mensagemDiv.style.display = 'block';
    mensagemDiv.className = '';

    const validarEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    };

    // Banco de dados local
    if (!window.cadastros) {
        window.cadastros = [];
    }

    // 1. Verificar campos vazios
    if (!nome || !email || !usuario || !senha || !confirmaSenha) {
        mensagemDiv.classList.add('erro');
        mensagemDiv.textContent = 'Erro: Por favor, preencha todos os campos.';
        return;
    }

    // 2. Email válido
    if (!validarEmail(email)) {
        mensagemDiv.classList.add('erro');
        mensagemDiv.textContent = 'Erro: Por favor, insira um endereço de e-mail válido.';
        return;
    }

    // 3. Senha com tamanho mínimo
    if (senha.length < 8) {
        mensagemDiv.classList.add('erro');
        mensagemDiv.textContent = 'Erro: A senha deve ter pelo menos 8 dígitos.';
        return;
    }

    // 4. Senhas iguais
    if (senha !== confirmaSenha) {
        mensagemDiv.classList.add('erro');
        mensagemDiv.textContent = 'Erro: As senhas não coincidem.';
        return;
    }

    // 5. Verificar duplicidade (nome + email)
    const duplicado = window.cadastros.some(c => c.nome === nome && c.email === email);

    if (duplicado) {
        mensagemDiv.classList.add('erro');
        mensagemDiv.textContent = 'Erro: Este cadastro já existe.';
        return;
    }

    // 6. Cadastrar no array
    const novoCadastro = { nome, email, usuario };
    window.cadastros.push(novoCadastro);

    // 7. Exibir na lista
    const li = document.createElement('li');
    li.textContent = `${nome} - ${email} - Usuário: ${usuario}`;
    lista.appendChild(li);

    // 8. Sucesso
    mensagemDiv.classList.add('sucesso');
    mensagemDiv.textContent = 'Cadastro realizado com sucesso!';

    // Limpar inputs
    document.getElementById('cadastroForm').reset();
});

// Botão LIMPAR
document.getElementById('btnLimpar').addEventListener('click', () => {
    window.cadastros = [];
    document.getElementById('listaCadastros').innerHTML = '';
});