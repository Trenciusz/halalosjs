function Felvesz(){
    let sorok_szama = document.getElementById("sorok_szama").value
    let oszlopok_szama = document.getElementById("oszlopok_szama").value
    let cella_ize = document.getElementById("cellak_ize")
    let keret_vastagsag = document.getElementById("keret_vastagsaga").value
    let tabla = document.createElement("table")
    for (let i = 0; i < sorok_szama; i++){
        let sor = document.createElement("tr")
        for (let j = 0; j < oszlopok_szama; j++){
            let cella = document.createElement("td")
            sor.appendChild(cella)
        }
        tabla.appendChild(sor)
    }      
    if (cella_ize.checked){
        tabla.style.borderCollapse = "collapse"
    }
    tabla.style.border = `${keret_vastagsag}px solid black`;

    document.getElementById("container").appendChild(tabla)
}
