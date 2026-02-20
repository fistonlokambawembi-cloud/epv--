function generateID(event){
    event.preventDefault();

    let randomID = "EPV-" + Math.floor(Math.random()*100000);
    document.getElementById("result").innerHTML =
    "Votre numéro d'identification est : " + randomID;
}
