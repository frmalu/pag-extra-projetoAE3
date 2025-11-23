const listaSelecaoAnimais = document.querySelectorAll(".listagem .animal");
listaSelecaoAnimais.forEach(animal =>{
    animal.addEventListener("click", () => {
        esconderCartaoAnimal();
        const idAnimalSelecionado = mostrarCartaoAnimalSelecionado(animal);
        desativarAnimalNaListagem();
        ativarAnimalSelecionadoNaListagem(idAnimalSelecionado);
    })
})
function ativarAnimalSelecionadoNaListagem(idAnimalSelecionado) {
    const animalSelecionadoNaListagem = document.getElementById(idAnimalSelecionado);
    animalSelecionadoNaListagem.classList.add("ativo");
}
function desativarAnimalNaListagem() {
    const animalAtivoNaListagem = document.querySelector(".ativo");
    animalAtivoNaListagem.classList.remove("ativo");
}
function mostrarCartaoAnimalSelecionado(animal) {
    const idAnimalSelecionado = animal.attributes.id.value;
    const idDoCartaoAnimalParaAbrir = "cartao-" + idAnimalSelecionado;
    const cartaoAnimalParaAbrir = document.getElementById(idDoCartaoAnimalParaAbrir);
    cartaoAnimalParaAbrir.classList.add("aberto");
    return idAnimalSelecionado;
}
function esconderCartaoAnimal() {
    const cartaoAnimalAberto = document.querySelector(".aberto");
    cartaoAnimalAberto.classList.remove("aberto");
}
