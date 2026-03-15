const btn = document.querySelector("#btn-pesquisar")
const input = document.querySelector("input")
const result = document.querySelector(".resultado")

btn.addEventListener("click", async (event) => {
    if (event) event.preventDefault();
    const valueOne = input.value;

    if (!valueOne || isNaN(valueOne)){
        alert("Por favor, digite um CEP válido.");
        return;
    }



    result.innerHTML = `<p>Buscando informações...</p>`;

    try {
        const response = await axios.get(`http://localhost:3000/cep/${valueOne}`);
        const data = response.data;

        result.innerHTML = `<strong><p>CEP:</strong> ${data.cep}</p>
        <p><strong>Logradouro:</strong> ${data.logradouro} <strong>Bairro:</strong> ${data.bairro}</p>
        <strong>Cidade:</strong> ${data.localidade} <strong>Estado:</strong> ${data.uf}</p>`;

    } catch (error) {
        console.error("Erro ao buscar o CEP:", error);

        if (error.response && error.response.status === 404) {
            result.innerHTML = `<p>CEP não encontrado</p>`;
        } else {
            result.innerHTML = `<p>Ocorreu um erro ao buscar o CEP. Por favor, tente novamente mais tarde.</p>`;
        }
    }
    input.value = "";
});