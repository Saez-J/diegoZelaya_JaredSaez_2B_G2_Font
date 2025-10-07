const API_URL="http:/10.10.0.145:8080/api"
const API_PELICULA="http:/localhost:8080/api/Peliculas"

export async function getPelicula(){
    const res = await fetch(`${API_PELICULA}/getAll`);
    return res.json();
}

export async function getPremio(){
    const res = await fetch(`${API_URL}/getAll`);
    return res.json();
}
 
export async function createPremio(data) {
    await fetch(`${API_URL}/newCategory`, {
        method: "POST",
        headers: {"Content-Type": "application/json" },
        body: JSON.stringify(data)
    });
}
 
export async function updatePremio(id, data) {
    await fetch(`${API_URL}/updateCategory/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    });
}
 
export async function deletePremio(id) {
    await fetch(`${API_URL}/deleteCategory/${id}`, {
        method: "DELETE"
    });
}