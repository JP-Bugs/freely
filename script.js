// Acessar o iframe dos filtros

const iframe = document.getElementById("area-filtros");

// Função para exibir as vagas

function mostrarVagas(lista) {

    const listaVagas = document.getElementById("lista-vagas");

    listaVagas.innerHTML = "";

    if (lista.length === 0) {
        listaVagas.innerHTML = "<p>Nenhuma vaga encontrada.</p>";
        return;
    }

    lista.forEach(function(vaga) {

        const cartao = document.createElement("div");

        cartao.classList.add("card");

        cartao.innerHTML = `
            <div class="informacoes">
                <h3>${vaga.titulo}</h3>

                <p>${vaga.descricao}</p>

                <p>📍 <strong>Local: </strong>${vaga.local}</p>
                <p>📅 <strong>Data: </strong>${formatarData(vaga.data)}</p>
                <p>🕑 <strong>Período: </strong>${vaga.periodo}</p>
                <p>💰 <strong>Valor: </strong>${vaga.valor}</p>

            </div>

            <div class="contatos">

                <a href="https://wa.me/${vaga.whatsapp}"
                target="_blank"
                class="botao-contato">
                ☘ WhatsApp
                </a>

                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(vaga.email)}"
                target="_blank"
                class="botao-contato">
                ✉ E-mail
                </a>

                <a href="tel:${vaga.telefone}"
                target="_blank"
                class="botao-contato">
                ☎ Telefone
                </a>

            </div>
        `;

        listaVagas.appendChild(cartao);

    });

}

// Função para verificar o horário da vaga

function correspondeHorario(periodo, horarioSelecionado) {

    // Se nenhum horário foi selecionado
    if (horarioSelecionado === "") {
        return true;
    }

    // Vagas com horário flexível
    if (periodo.toLowerCase() === "a combinar") {
        return true;
    }

    // Encontrar os horários no texto
    const horarios = periodo.match(/\d{1,2}:\d{2}/g);

    // Se não encontrar horários, não considera a vaga
    if (!horarios || horarios.length < 2) {
        return false;
    }

    // Converter horários em minutos
    function converterMinutos(hora) {

        const partes = hora.split(":");

        return Number(partes[0]) * 60 + Number(partes[1]);

    }

    const inicio = converterMinutos(horarios[0]);
    const fim = converterMinutos(horarios[1]);

    // Definir os intervalos de cada período
    let inicioFiltro;
    let fimFiltro;

    if (horarioSelecionado === "manha") {
        inicioFiltro = 5 * 60;
        fimFiltro = 12 * 60;
    }

    else if (horarioSelecionado === "tarde") {
        inicioFiltro = 12 * 60;
        fimFiltro = 18 * 60;
    }

    else {
        inicioFiltro = 18 * 60;
        fimFiltro = 24 * 60;
    }

    // Verificar se os horários se cruzam
    return inicio < fimFiltro && fim > inicioFiltro;

}

// Converter datas para o formato aaaa-mm-dd
function normalizarData(data) {

    // Se estiver no formato dd/mm/aaaa
    if (data.includes("/")) {

        const partes = data.split("/");

        return partes[2] + "-" + partes[1] + "-" + partes[0];

    }

    // Se já estiver no formato aaaa-mm-dd
    return data;

}

function formatarData(data) {
    const [ano, mes, dia] = data.split("-");
    return `${dia}/${mes}/${ano}`;
}

// Função para filtrar as vagas

function filtrarVagas() {

    const documento = iframe.contentWindow.document;

    const local = documento.getElementById("local").value;
    const data = documento.getElementById("data").value;
    const horario = documento.getElementById("horario").value;

    const vagasFiltradas = vagas.filter(function(vaga) {

        // Comparar localidade
        const correspondeLocal =
            local === "" || vaga.local === local;

        // Comparar data
        const correspondeData =
            data === "" || normalizarData(vaga.data) === data;

        // Comparar horário
        const correspondePeriodo =
            correspondeHorario(vaga.periodo, horario);


        return correspondeLocal &&
               correspondeData &&
               correspondePeriodo;

    });

    mostrarVagas(vagasFiltradas);

}

// Mostrar todas as vagas imediatamente
mostrarVagas(vagas);

// Aguardar o carregamento do iframe
iframe.addEventListener("load", function() {

    const documento = iframe.contentWindow.document;

    const botaoBuscar = documento.getElementById("buscar");
    const botaoLimpar = documento.getElementById("limpar");

    // Botão buscar
    botaoBuscar.addEventListener("click", filtrarVagas);

    // Botão limpar
    botaoLimpar.addEventListener("click", function() {

        documento.getElementById("local").value = "";
        documento.getElementById("data").value = "";
        documento.getElementById("horario").value = "";

        mostrarVagas(vagas);

    });

});

// Exibição do voluntariado (mantida como estava)

const listaVoluntariado = document.getElementById("lista-voluntariado");

voluntariados.forEach(function(atividade) {

    const cartao = document.createElement("div");

    cartao.classList.add("card");

    cartao.innerHTML = `

        <div class="informacoes">

            <h3>${atividade.titulo}</h3>

            <p>🏢 ${atividade.organizacao}</p>

            <p>${atividade.descricao}</p>

            <p>📍 <strong>Local: </strong>${atividade.local}</p>

            <p>📅 <strong>Período: </strong>${atividade.periodo}</p>

            <p>🕑 <strong>Carga horária: </strong>${atividade.cargaHoraria}</p>

            <p>👤 <strong>Voluntários necessários: </strong>${atividade.quantidadeVoluntarios}</p>

            <p>📃 <strong>Emitirá Certificado: </strong>${atividade.certificado}</p>

        </div>

        <div class="contatos">

            <a href="https://wa.me/${atividade.whatsapp}"
            target="_blank"
            class="botao-contato">
            ☘ WhatsApp
            </a>

            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(atividade.email)}"
            target="_blank"
            class="botao-contato">
            ✉ E-mail
            </a>

            <a href="tel:${atividade.telefone}"
            target="_blank"
            class="botao-contato">
            ☎ Telefone
            </a>

        </div>

    `;

    listaVoluntariado.appendChild(cartao);

});