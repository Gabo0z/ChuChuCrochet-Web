const buscador = document.getElementById("busqueda");
const resultados = document.getElementById("resultados");
const productos = document.querySelectorAll(".card");

buscador.addEventListener("input", () => {

    const texto = buscador.value.toLowerCase();
    resultados.innerHTML = "";

    if(texto === ""){
        resultados.style.display = "none";
        return;
    }

    productos.forEach(producto=>{

        const nombre = producto.querySelector("h3").textContent;
        const imagen = producto.querySelector(".producto-img").src;

        if(nombre.toLowerCase().includes(texto)){

            const item = document.createElement("div");
            item.classList.add("resultado");
            item.innerHTML = `
    <img src="${imagen}" class="mini-producto">

    <div class="info-busqueda">
        <span class="nombre-producto">${nombre}</span>
    </div>
`;

            item.onclick = ()=>{

                buscador.value = nombre;
                resultados.style.display="none";

            }

            resultados.appendChild(item);

        }

    });

    resultados.style.display =
        resultados.children.length ? "block" : "none";

});