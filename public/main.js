

let gehitutakoMisioakLista=[]
let misioLista= document.getElementById("misioakLista")
function gertaerak(){
    gehitutakoMisioakLista= JSON.parse(localStorage.getItem('misioak'))||[];
    erakutsiMisioak();
    const form= document.getElementById("formularioa")
    form.addEventListener("submit", function (event){
        event.preventDefault();
        const botoia = event.submitter.value
        if (botoia === "Gehitu Misioa") {
            gehituMisioa();
        } else if (botoia === "Ezabatu Dena") {
            ezabatuDenak();
        } else if (botoia === "Igo Zerbitzarira") {
            igoZerbitzarira();
        } else if (botoia === "Jaitsi Zerbitzaritik") {
           jaitsiZerbitzaritik();
        }
    })

}
window.onload=gertaerak

function gehituMisioa(){
    const izenaf = document.getElementById("mIzena").value;
    const zailtasunaf = document.getElementById("mZailtasuna").value;
    const sariaf = document.getElementById("mSaria").value;
    const pertsonaKopf = document.getElementById("mPertsonaKop").value;

    if (!izenaf || !zailtasunaf || !sariaf || !pertsonaKopf) {
        alert("Ez dituzu eremu guztiak bete");
        return false;
    }

    let misioBerri={
        izena: izenaf,
        zailtasuna:zailtasunaf,
        saria:sariaf,
        pertsonaKop:pertsonaKopf
    }
    gordeMisioak(misioBerri);
    
}
function ezabatuDenak(){
    localStorage.removeItem("misioak")
    gehitutakoMisioakLista=[];
    misioLista.innerHTML=""
}

function erakutsiMisioak(){
    let i=1;

    gehitutakoMisioakLista.forEach(function(misio){
        const misioDiv = document.createElement("div");
        misioDiv.style.marginBottom = "10px"; 
        misioDiv.style.whiteSpace = "pre-line";
        misioDiv.textContent=`${i}-Misio izena:${misio.izena}
         Misio Zailtasuna:${misio.zailtasuna}
         Misio Saria:${misio.saria}
         Pertsona Kop:${misio.pertsonaKop}`
        i=i+1;
        misioLista.append(misioDiv)
    })
}

function igoZerbitzarira(){
    fetch('http://localhost:14000/misioak',{method:'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(gehitutakoMisioakLista)}).then(
        alert("Dena ondo joan da")
    ).catch(()=>{alert('Errorea misioak igotzean')})

}
function  jaitsiZerbitzaritik(){
    fetch('http://localhost:14000/misioak').then(r=>r.json()).then(emaitza=>{
        emaitza.forEach(elementu=>{
            gordeMisioak(elementu);
        })
    }).catch(()=>{alert('Errorea zerbitzaritik irakurtzean')});
}




function gordeMisioak(misioBerri){
    gehitutakoMisioakLista.push(misioBerri)
    localStorage.setItem("misioak", JSON.stringify(gehitutakoMisioakLista))
    erakutsiMisioak()
}



