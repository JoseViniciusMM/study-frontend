import { receitas } from "./main.ts";

const url = new URLSearchParams(window.location.search);
const idReceita = url.get("id");

const receitaA = receitas.find(receita => receita.id === Number(idReceita));

function exibirReceita(receita: any) {
    if (receita) {
        const img = document.getElementById("receita-imagem") as HTMLImageElement;
        img.src = receita.imagem;

        document.getElementById("receita-titulo")!.textContent = receita.titulo;
        document.getElementById("receita-tempo")!.textContent = receita.tempo;
        document.getElementById("receita-porcoes")!.textContent = receita.porcoes;
        document.getElementById("receita-preparo")!.textContent = receita.preparo;

        const ingredientesLista = document.getElementById("receita-ingredientes") as HTMLUListElement;

        ingredientesLista.innerHTML = receita.ingredientes.map((ingrediente: string) => `<li>${ingrediente}</li>`).join("");

        document.getElementById("receita-fonte")!.textContent = receita.fonte;
        const linkFonte = document.getElementById("receita-link-fonte") as HTMLAnchorElement;
        linkFonte.href = receita.link;
    } else {
        window.location.href = "/src/pages/erro404.html";
    }
}

exibirReceita(receitaA);
