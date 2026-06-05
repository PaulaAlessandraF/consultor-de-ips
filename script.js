// buscar os itens de html 
const botao = document.getElementById('btnConsultar');
const input = document.getElementById('ipInput');
const DivResultado = document.getElementById ('resultado');
const botaolimpar = document.getElementById('btnlimpar');
botao.addEventListener('click', buscarIP);  // quando o botao for clicado executar a função

async function buscarIP() {
    
    const ip = input.value;

    if (ip === ""){
        DivResultado.innerText = "Por favor, digite um IP primeiro.";
        return;
    }
    DivResultado.innerText = "Buscando informações...";
    try{
        // O 'fetch' vai lá na API buscar o dado
        // O 'await' faz o código esperar a resposta chegar antes de continuar
        const resposta = await fetch(`http://ip-api.com/json/${ip}`);
        const dados = await resposta.json(); // transformar a resposta bruta em obj que conseguimos ler
        
        if (dados.status === 'success'){
            DivResultado.innerHTML = `
            <p><strong>País:</strong> ${dados.country}</p>
            <p><strong>Cidade:</strong> ${dados.city}</p>
            <p><strong>Provedor:</strong> ${dados.isp}</p>
            `;
        } else {
            DivResultado.innerText = "IP não encontrado.";
        }
        
    } catch (erro) {
        // se a internet falhar ou o servidor da api cair
        DivResultado.innerText = "Erro ao conectar. Verifique sua conexão.";
        }    
    
    
    botaolimpar.addEventListener('click', function() {
            DivResultado.innerHTML = "";
            input.value = "";
        });
}