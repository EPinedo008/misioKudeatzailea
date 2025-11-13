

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
        } else if (botoia === "Zerbitzaritik Jaitsi") {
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
    let existitzen=gordeMisioak(misioBerri);
    if (existitzen) {
        alert("Misio hori jadanik existitzen da");
        return false;
    }
    erakutsiMisioak()
    document.getElementById("formularioa").reset();
}
function ezabatuDenak(){
    localStorage.removeItem("misioak")
    gehitutakoMisioakLista=[];
    misioLista.innerHTML=""
}

function erakutsiMisioak(){
    let i=1;
    misioLista.innerHTML=""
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

async function igoZerbitzarira(){
    alert('Misioak zerbitzarira igotzen ari dira. Misioa errepikatuak ez dira gordeko bi aldiz')
    let zerbitzarikoak=[]
    await fetch('http://localhost:14000/misioak').then(r=>r.json()).catch(()=>{alert('Errorea zerbitzaritik irakurtzean')}).then(emaitza=>{
        emaitza.forEach(elementu=>{
            zerbitzarikoak.push(elementu.izena);
        }  ) 
        
    });
    let igotzekoMisioak = []
    gehitutakoMisioakLista.forEach(gordetakoa=>{
        let dago=false;
        zerbitzarikoak.forEach(zerbitzariko=>{
            
            if (gordetakoa.izena.toLowerCase() === zerbitzariko.toLowerCase()) {
               dago=true;
            }
           
        })
        if(!dago) igotzekoMisioak.push(gordetakoa);
            
    });
    
    fetch('http://localhost:14000/misioak',{method:'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(igotzekoMisioak)}).then(
        alert('Misioak ondo igota zerbitzarira')
    ).catch(()=>{alert('Errorea misioak igotzean')})

}
function  jaitsiZerbitzaritik(){
    alert('Misioak zerbitzaritik jaisteko prozesua hasi da.')
    fetch('http://localhost:14000/misioak').then(r=>r.json()).then(emaitza=>{
        emaitza.forEach(elementu=>{
            gordeMisioak(elementu);
        })
        alert('Misioak ondo jaitsi dira zerbitzaritik')
        erakutsiMisioak()
    }).catch(()=>{alert('Errorea zerbitzaritik irakurtzean')});
    
}

function gordeMisioak(misioBerri){
    
    let existitzen = gehitutakoMisioakLista.reduce((acc, misioa) => {
        if (misioa.izena.toLowerCase() === misioBerri.izena.toLowerCase()) {
            return acc + 1;
        }
        return acc;
    }, 0);
    if (existitzen>0) {
        return true;
    }
    gehitutakoMisioakLista.push(misioBerri)
    localStorage.setItem("misioak", JSON.stringify(gehitutakoMisioakLista))
    return false;
}



