const selectServico = document.getElementById('serviço');
const fieldsetEntrega = document.getElementById('fieldset-entrega');
const btnSubmit = document.getElementById('btn-submit');

// Função para esconder todos os campos dinâmicos, botão e remover obrigatoriedade
function resetCampos() {
    document.querySelectorAll('.dynamic-group').forEach(group => {
        group.classList.add('d-none');
    });
    
    document.querySelectorAll('.dynamic-group input').forEach(input => {
        input.required = false;
        input.value = ''; // Limpa o que foi digitado se a pessoa trocar de serviço
    });

    // Garante que o botão suma se a tela for resetada
    btnSubmit.classList.add('d-none');
}

// Lógica de Renderização Condicional
selectServico.addEventListener('change', function(e) {
    resetCampos();
    const servicoEscolhido = e.target.value;
    
    // Mostra o quadro de ENTREGA e o botão
    fieldsetEntrega.classList.remove('d-none');
    btnSubmit.classList.remove('d-none');

    if (servicoEscolhido === 'Delivery') {
        document.getElementById('ret-grupo-delivery').classList.remove('d-none');
        document.getElementById('ent-grupo-delivery').classList.remove('d-none');
        
        // Define os obrigatórios dessa escolha
        document.getElementById('del-loja').required = true;
        document.getElementById('del-coleta').required = true;
        document.getElementById('del-cliente').required = true;
        document.getElementById('del-bairro').required = true;
        document.getElementById('del-rua').required = true;
    } 
    else if (servicoEscolhido === 'Coleta e Entrega') {
        document.getElementById('ret-grupo-coleta').classList.remove('d-none');
        document.getElementById('ent-grupo-coleta').classList.remove('d-none');
        
        document.getElementById('col-cliente').required = true;
        document.getElementById('col-coleta').required = true;
        document.getElementById('col-entrega').required = true;
        document.getElementById('col-obs').required = true;
    } 
    else if (servicoEscolhido === 'Serviço Pessoal') {
        document.getElementById('ret-grupo-pessoal').classList.remove('d-none');
        document.getElementById('ent-grupo-pessoal').classList.remove('d-none');
        
        document.getElementById('pes-cliente').required = true;
        document.getElementById('pes-coleta').required = true;
        document.getElementById('pes-entrega').required = true;
        document.getElementById('pes-obs').required = true;
    }
});

// Lógica de Envio para o WhatsApp
document.getElementById('delivery-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const cidade = document.getElementById('cidade').value;
    const servico = document.getElementById('serviço').value;
    
    // O seu número do WhatsApp: DDI (55) + DDD (35) + Número
    const numeroWhatsApp = "5535991005033"; 

    // Mensagem estruturada com marcadores simples de texto (-)
    let mensagem = `*NOVA SOLICITAÇÃO - CLICKENTREGAS*\n\n`;
    mensagem += `- *Cidade:* ${cidade}\n`;
    mensagem += `- *Serviço:* ${servico}\n\n`;

    // Monta a mensagem de acordo com o serviço escolhido
    if (servico === 'Delivery') {
        mensagem += `*RETIRADA*\n`;
        mensagem += `Loja: ${document.getElementById('del-loja').value}\n`;
        mensagem += `Endereço: ${document.getElementById('del-coleta').value}\n\n`;
        
        mensagem += `*ENTREGA*\n`;
        mensagem += `Cliente: ${document.getElementById('del-cliente').value}\n`;
        mensagem += `Bairro: ${document.getElementById('del-bairro').value}\n`;
        mensagem += `Rua: ${document.getElementById('del-rua').value}\n`;
        if(document.getElementById('del-ref').value) {
            mensagem += `Ref: ${document.getElementById('del-ref').value}\n`;
        }
    } 
    else if (servico === 'Coleta e Entrega') {
        mensagem += `*RETIRADA*\n`;
        mensagem += `Cliente: ${document.getElementById('col-cliente').value}\n`;
        mensagem += `Endereço: ${document.getElementById('col-coleta').value}\n\n`;
        
        mensagem += `*ENTREGA*\n`;
        mensagem += `Endereço: ${document.getElementById('col-entrega').value}\n`;
        mensagem += `Obs: ${document.getElementById('col-obs').value}\n`;
    } 
    else if (servico === 'Serviço Pessoal') {
        mensagem += `*RETIRADA*\n`;
        mensagem += `Cliente: ${document.getElementById('pes-cliente').value}\n`;
        mensagem += `Endereço de Coleta: ${document.getElementById('pes-coleta').value}\n\n`;
        
        mensagem += `*ENTREGA*\n`;
        mensagem += `Endereço de Entrega: ${document.getElementById('pes-entrega').value}\n`;
        mensagem += `Obs: ${document.getElementById('pes-obs').value}\n`;
    }

    const mensagemCodificada = encodeURIComponent(mensagem);
    const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensagemCodificada}`;
    window.open(urlWhatsApp, '_blank');
});