const abrir = document.getElementById("abrirLibro");
const libro = document.getElementById("libro");

const titulo = document.getElementById("titulo");
const contenido = document.getElementById("contenido");
const imagen = document.getElementById("imagenPagina");

const siguiente = document.getElementById("siguiente");
const anterior = document.getElementById("anterior");

abrir.addEventListener("click", () => {
    libro.classList.toggle("abierto");
});

let paginaActual = 0;

const paginas = [

{
titulo:"Toyota Supra MK4",
imagen:"imagenes/carros/supra.jpg",
texto:"Eres como un Toyota Supra MK4. Tu presencia es imposible de ignorar. Tienes una esencia única y una fuerza interior que inspira a quienes te conocen."
},

{
titulo:"Nissan Skyline GT-R R34",
imagen:"imagenes/carros/skyline.jpg",
texto:"Eres como un Skyline GT-R. Clásico, confiable y admirado. Tu valor no depende de la opinión de los demás, sino de quién eres realmente."
},

{
titulo:"Nissan GT-R R35",
imagen:"imagenes/carros/gtr.jpg",
texto:"Eres como un GT-R. Siempre encuentras la manera de seguir adelante. Combinas inteligencia, disciplina y determinación."
},

{
titulo:"Ford Mustang GT",
imagen:"imagenes/carros/mustang.jpg",
texto:"Eres como un Mustang. Libre, fuerte y con una personalidad que deja huella donde quiera que va."
},

{
titulo:"Ferrari LaFerrari",
imagen:"imagenes/carros/ferrari.jpg",
texto:"Eres como un Ferrari. Elegante, apasionado y con un brillo especial que pocas personas poseen."
},

{
titulo:"Mercedes-Benz",
imagen:"imagenes/carros/mercedes.jpg",
texto:"Eres como un Mercedes. Transmites seguridad, elegancia y tranquilidad. Siempre haces sentir confianza a quienes están contigo."
},

{
titulo:"McLaren P1",
imagen:"imagenes/carros/mclaren.jpg",
texto:"Eres como un McLaren. Innovador, diferente y con una energía que impulsa a quienes te rodean."
},

{
titulo:"Porsche 911 Turbo S",
imagen:"imagenes/carros/porsche911.jpg",
texto:"Eres como un Porsche 911. Atemporal, constante y capaz de superar cualquier reto sin perder tu esencia."
},

{
titulo:"Bugatti Chiron",
imagen:"imagenes/carros/bugatti.jpg",
texto:"Eres como un Bugatti. Extraordinario y difícil de comparar. No necesitas competir con nadie porque ya eres único."
},

{
titulo:"Lamborghini Aventador",
imagen:"imagenes/carros/aventador.jpg",
texto:"Eres como un Aventador. Intenso, decidido y lleno de carácter. Cuando te propones algo, lo consigues."
},

{
titulo:"Para Ángel ❤️",
imagen:"",
texto:"Entre estas páginas no solo hay carros, también hay un recuerdo hecho con cariño y dedicación.<br><br>Quiero que recuerdes que eres alguien especial, con una esencia única y una historia llena de capítulos por escribir.<br><br>Así como cada carro tiene algo que lo hace diferente, tú también tienes cualidades que te hacen único.<br><br>Nunca dejes de creer en ti, seguir tus sueños y avanzar incluso en los días difíciles.<br><br>Gracias por inspirar este pequeño libro. Espero que cuando lo veas recuerdes que alguien creó esto pensando en ti.<br><br>Sigue brillando, Ángel. ✨"
}

];

mostrarPagina();

function mostrarPagina() {

    titulo.textContent = paginas[paginaActual].titulo;

    contenido.innerHTML = paginas[paginaActual].texto;

    if (paginas[paginaActual].imagen === "") {

        imagen.style.display = "none";

    } else {

        imagen.style.display = "block";
        imagen.src = paginas[paginaActual].imagen;

    }

    anterior.disabled = paginaActual === 0;
    siguiente.disabled = paginaActual === paginas.length - 1;

}


siguiente.addEventListener("click", () => {

    if (paginaActual < paginas.length - 1) {

        paginaActual++;
        mostrarPagina();

    }

});


anterior.addEventListener("click", () => {

    if (paginaActual > 0) {

        paginaActual--;
        mostrarPagina();

    }

});