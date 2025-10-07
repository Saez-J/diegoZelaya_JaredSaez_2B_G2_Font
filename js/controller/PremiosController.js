import{
    getPremio,
    createPremio,
    updatePremio,
    getPelicula,
    deletePremio
} from "../services/PremiosService.js"

document.addEventListener("DOMContentLoaded", ()=>{
    const tabla = document.getElementById("Tabla");
    const tableBody = document.getElementById("tbody");
    const btnGuardarModal = document.getElementById("btnGuardarModal");
    const btnCerrarModal = document.getElementById("btnCerrarModal");
    const btnAbrirModal = document.getElementById("AbrirModal");
    const form = document.getElementById("premioForm");
    const modal = document.getElementById("modalPremios");
    const lblModal = document.getElementById("lblModal");


    document.addEventListener("DOMContentLoaded", ()=>{
        CargarPremios();
    });

    async function CargarPremios(){
        try{
            const premios = await getPremio();
            const items = data.content || [];

            tableBody.innerHTML= " ";

            if(!premios || premios.length == 0){
                tableBody.innerHTML = ' <td colspan="5">Actualmente no hay registros</td>' ;
                return; //Evitamos que se ejecute el resto del codigo
            }

            items.forEach ((item) => {
                const tr = document.createElement("tr");
                //Pelicula
                const pelicula = document.createElement("td");
                pelicula.textContent = item.ID_PELICULA;
                tr.appendChild(premio);
                //Premio
                const premio = document.createElement("td");
                premio.textContent = item.NOMBRE_PREMIO;
                tr.appendChild(premio);
                //Categoria
                const categoria = document.createElement("td");
                categoria.textContent = item.CATEGORIA;
                tr.appendChild(categoria);
                //Año
                const anio = document.createElement("td");
                anio.textContent = Number(item.ANO_PREMIO);
                tr.appendChild(anio);
                //Resultado
                const resultado = document.createElement("td");
                resultado.textContent = item.RESULTADO;
                tr.appendChild(resultado);
                //Fecha
                const fecha = document.createElement("td");
                fecha.textContent = item.FECHA_REGISTRO;
                tr.appendChild(fecha);
            });
        } 
        catch (err){
            console.error("Error cargando Premios", err)
        }
    }


    
    btnAbrirModal.addEventListener("click", ()=>{
        form.reset();
        form.premioId.value = ""; 
        lblModal.textContent = "Agregar Premio";
        modal.show();
    });
 
    form.addEventListener("submit", async (e)=>{
        e.preventDefault(); 
        const id = form.premioId.value; 
        const data = {
            idPremio: form.idPremio.value.trim(),
            idPelicula:form.pelicula.value.trim(),
            nombrePremio: form.premio.value.tim(),
            categoria: form.categoria.value.trim(),
            anoPremio: form.anio.value.trim(),
            resultado: form.resultado.value.trim(),
            fechaRegistro: form.fecha.value.trim()
        };
 
        try{
            if(id){
                await updatePremio(id, data);
            }
 
            else{
                await createPremio(data);
            }
 
            modal.hide(); 
            await CargarPremios(); 
        }
        catch(err){
            console.error("Error: ", err);
        }
    });
});


