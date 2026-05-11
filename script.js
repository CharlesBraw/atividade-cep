const campoBusca = document.getElementById('campoBusca');
const btnBuscar = document.getElementById('btnBuscar');
const resultado = document.getElementById('resultado'); 
const msgErro = document.getElementById('msgErro');

async function buscarCep() {
    
    const cep = campoBusca.value.replace(/\D/g, '');

    if (cep.length !== 8) {
        alert('Digite um CEP!');
        return;
    }

    try {
        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const dados = await resposta.json();

        if (dados.erro) throw new Error('CEP inexistente');

        document.getElementById('cepcep').textContent = dados.cep;
        document.getElementById('ceplogradouro').textContent = dados.logradouro;
        document.getElementById('cepBairro').textContent = dados.bairro;
        document.getElementById('cepCidade').textContent = dados.localidade;
        document.getElementById('cepEstado').textContent = dados.uf;

        resultado.classList.remove('escondido');
        msgErro.classList.add('escondido');

    } catch (erro) {
        resultado.classList.add('escondido');
        msgErro.classList.remove('escondido');
    }
}

btnBuscar.addEventListener('click', buscarCep);
campoBusca.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') buscarCep();
});
