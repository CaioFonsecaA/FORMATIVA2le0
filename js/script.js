
console.log("Script carregado com sucesso!");

const cepInput = document.getElementById("cep");
const logradouro = document.getElementById("logradouro");
const bairro = document.getElementById("bairro");
const cidade = document.getElementById("cidade");
const uf = document.getElementById("uf");
const erroMsg = document.getElementById("erro");

cepInput.addEventListener("blur", consultarCEP);

function consultarCEP() {
    const cep = cepInput.value.trim();

    erroMsg.textContent = "";
    logradouro.value = "";
    bairro.value = "";
    cidade.value = "";
    uf.value = "";

    if (cep.length !== 8 || isNaN(cep)) {
        erroMsg.textContent = "CEP inválido. Digite apenas 8 números.";
        return;
    }

    const url = `https://viacep.com.br/ws/${cep}/json/`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.erro) {
                erroMsg.textContent = "CEP não encontrado!";
                return;
            }

            logradouro.value = data.logradouro;
            bairro.value = data.bairro;
            cidade.value = data.localidade;
            uf.value = data.uf;
        })
        .catch(() => {
            erroMsg.textContent = "Erro ao consultar o CEP.";
        });
}
