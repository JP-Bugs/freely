const lista = document.getElementById("lista-vagas");

vagas.forEach(function(vaga) {

    const cartao = document.createElement("div");

    cartao.classList.add("card");

    cartao.innerHTML = `
        <div class="informacoes">
            <h3>${vaga.titulo}</h3>

            <p>${vaga.descricao}</p>

            <p>📍 <strong>Local: </strong>${vaga.local}</p>
            <p>📅 <strong>Data: </strong>${vaga.data}</p>
            <p>🕑 <strong>Período: </strong>${vaga.periodo}</p>
            <p>💰 <strong>Valor: </strong>${vaga.valor}</p>

        </div>

    <div class="contatos">

        <a href="https://wa.me/${vaga.whatsapp}"
           target="_blank"
           class="botao-contato">
            ☘ WhatsApp
        </a>

        <a href="mailto:${vaga.email}"
           class="botao-contato">
            ✉ E-mail
        </a>

        <a href="tel:${vaga.telefone}"
           class="botao-contato">
            ☎ Telefone
        </a>

    </div>
    `;

    lista.appendChild(cartao);

});

const listaVoluntariado = document.getElementById("lista-voluntariado");

voluntariados.forEach(function(atividade) {

    const cartao = document.createElement("div");

    cartao.classList.add("card");

    cartao.innerHTML = `

        <div class="informacoes">

            <h3>${atividade.titulo}</h3>

            <p>🏢 ${atividade.organizacao}</p>

            <p>${atividade.descricao}</p>

            <p>📍 ${atividade.local}</p>

            <p>📅 Período: ${atividade.periodo}</p>

            <p>🕑 Carga horária: ${atividade.cargaHoraria}</p>

        </div>

        <div class="contatos">

            <a href="https://wa.me/${atividade.whatsapp}"
               target="_blank"
               class="botao-contato">
                WhatsApp
            </a>

            <a href="mailto:${atividade.email}"
               class="botao-contato">
                E-mail
            </a>

            <a href="tel:${atividade.telefone}"
               class="botao-contato">
                Telefone
            </a>

        </div>

    `;

    listaVoluntariado.appendChild(cartao);

});