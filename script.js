function mostrar(id){

    let paginas=document.querySelectorAll(".pagina");

    paginas.forEach(function(item){
    item.style.display="none";
    });

    document.getElementById(id).style.display="block";

    }

    mostrar("matematica");
