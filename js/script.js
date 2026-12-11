
const inicio = document.getElementById("inicio");
const interior = document.getElementById("interior");
const cielo = document.getElementById("cieloEstrellado");

const vistas = [
    "vistaLibro",
    "vistaRecuerdos",
    "vistaEstrella",
    "vistaCartas",
    "vistaOtra"
];

// ========================================
// CIELO DE LA PORTADA
// ========================================

function crearEstrellas() {
    if (!cielo) return;

    cielo.innerHTML = "";

    for (let i = 0; i < 140; i++) {
        const estrella = document.createElement("span");
        estrella.className = "estrella-fondo";
        estrella.style.left = Math.random() * 100 + "%";
        estrella.style.top = Math.random() * 100 + "%";
        estrella.style.animationDelay = Math.random() * 4 + "s";

        const tamaño = Math.random() * 2 + 1;
        estrella.style.width = tamaño + "px";
        estrella.style.height = tamaño + "px";

        cielo.appendChild(estrella);
    }
}

crearEstrellas();

// ========================================
// NAVEGACIÓN PRINCIPAL
// ========================================

document.getElementById("entrarUniverso").addEventListener("click", () => {
    inicio.classList.add("oculto");
    interior.classList.remove("oculto");
    window.scrollTo({ top: 0, behavior: "smooth" });
});

document.getElementById("volverInicio").addEventListener("click", (e) => {
    e.preventDefault();
    interior.classList.add("oculto");
    inicio.classList.remove("oculto");
    window.scrollTo({ top: 0, behavior: "smooth" });
});

function ocultarPantallas() {
    interior.classList.add("oculto");

    vistas.forEach(id => {
        document.getElementById(id).classList.add("oculto");
    });
}

function regresarAlMenu() {
    cerrarCarta();
    ocultarPantallas();
    interior.classList.remove("oculto");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-volver]").forEach(boton => {
    boton.addEventListener("click", regresarAlMenu);
});

// ========================================
// MENÚ DE EXPERIENCIAS
// ========================================

document.querySelectorAll("[data-experiencia]").forEach(boton => {
    boton.addEventListener("click", () => {
        abrirExperiencia(boton.dataset.experiencia);
    });
});

function abrirExperiencia(tipo) {
    ocultarPantallas();

    switch (tipo) {
        case "libro":
            document.getElementById("vistaLibro").classList.remove("oculto");
            mostrarPagina(0);
            break;

        case "recuerdos":
            document.getElementById("vistaRecuerdos").classList.remove("oculto");
            break;

        case "estrella":
            document.getElementById("vistaEstrella").classList.remove("oculto");
            reiniciarEstrella();
            break;

        case "cartas":
            document.getElementById("vistaCartas").classList.remove("oculto");
            cerrarCarta();
            break;

        case "historia":
        case "mundo":
            abrirOtraExperiencia(tipo);
            break;

        default:
            regresarAlMenu();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// ========================================
// NUESTRO LIBRO
// ========================================

const paginasLibro = [
    {
        titulo: "Donde todo comenzó",
        texto: `Todo comenzó un sábado 10 de octubre de 2026, en la cancha de la universidad.

Yo no imaginaba que aquel día iba a conocer a alguien que terminaría ocupando un lugar tan bonito en mi vida.

Te vi y pensé lo bonita que eras. Después vinieron las conversaciones, las sonrisas, las ganas de coincidir y esa curiosidad tan especial de conocerte un poquito más.

A veces las historias más bonitas comienzan de la manera más sencilla.`
    },
    {
        titulo: "Lo que significas para mí",
        texto: `Me encantan tus ojos cafés. Siempre encuentro una razón para decírtelo, porque de verdad son hermosos.

Me encanta cómo me haces sentir amada y deseada. Me encanta poder ser yo misma contigo, sin tener que esconder lo que siento ni fingir ser alguien diferente.

Llegaste a mi vida y me enseñaste que también puede sentirse bonito ser correspondida, tener a alguien con quien compartir lo que llevamos dentro y saber que hay cariño del otro lado.

Eres una personita muy especial para mí.`
    },
    {
        titulo: "Mis promesas para ti",
        texto: `Quiero hacerte sentir amada cada día.

Quiero que sepas que tienes a alguien a quien acudir cuando el mundo sea cruel contigo. Alguien que pueda escucharte, abrazarte, acompañarte y recordarte lo valiosa que eres.

Quiero que conmigo puedas ser auténtica, reír sin miedo, llorar cuando lo necesites y hablar de cualquier cosa.

No te prometo que todos los días serán perfectos, pero sí quiero construir contigo algo que tenga respeto, confianza, comunicación y mucho amor.`
    },
    {
        titulo: "Todo lo que todavía nos espera",
        texto: `Todavía nos quedan muchos momentos por vivir.

Sueño con que podamos salir sin preocupaciones, conocer lugares bonitos, mirar atardeceres, cumplir nuestras metas y celebrar cada pequeño logro.

Quiero seguir conociéndote, aprender de ti y elegirte incluso en esos días en los que las cosas no sean tan sencillas.

Nuestra historia apenas comienza, mi niña de mis ojos.

Y si algo deseo es que nos queden muchísimas páginas por escribir juntas.`
    }
];

let paginaActual = 0;

function mostrarPagina(indice) {
    paginaActual = indice;

    const pagina = paginasLibro[paginaActual];

    document.getElementById("tituloPagina").textContent = pagina.titulo;
    document.getElementById("textoPagina").textContent = pagina.texto;
    document.getElementById("numeroPagina").textContent =
        `0${paginaActual + 1} / 0${paginasLibro.length}`;

    document.getElementById("paginaAnterior").disabled = paginaActual === 0;

    document.getElementById("paginaSiguiente").textContent =
        paginaActual === paginasLibro.length - 1
            ? "Volver al inicio ↺"
            : "Siguiente →";
}

document.getElementById("paginaAnterior").addEventListener("click", () => {
    if (paginaActual > 0) mostrarPagina(paginaActual - 1);
});

document.getElementById("paginaSiguiente").addEventListener("click", () => {
    if (paginaActual < paginasLibro.length - 1) {
        mostrarPagina(paginaActual + 1);
    } else {
        mostrarPagina(0);
    }
});

// ========================================
// CARRUSEL DE NUESTROS RECUERDOS
// ========================================
const fotosRecuerdos = [
    { src: "assets/img/primer-beso.jpg", alt: "Nuestro primer beso", pie: "Nuestro primer beso · 7 de noviembre de 2026" },
    { src: "assets/img/ojitos-hermosos.jpg", alt: "esos ojitos hermosos", pie: "me enamoré de esos ojitos" },
    { src: "assets/img/otro-encuentro.jpg", alt: "Otro de nuestros encuentros", pie: "Otro pedacito de felicidad" }
];
let fotoActual = 0;
const fotoRecuerdo = document.getElementById("fotoRecuerdo");
const pieFotoRecuerdo = document.getElementById("pieFotoRecuerdo");
const indicadoresRecuerdos = document.querySelectorAll("[data-foto]");
function mostrarFoto(indice) {
    fotoActual = (indice + fotosRecuerdos.length) % fotosRecuerdos.length;
    const foto = fotosRecuerdos[fotoActual];
    fotoRecuerdo.src = foto.src;
    fotoRecuerdo.alt = foto.alt;
    pieFotoRecuerdo.textContent = foto.pie;
    indicadoresRecuerdos.forEach((boton, i) => {
        boton.classList.toggle("activo", i === fotoActual);
        boton.setAttribute("aria-current", i === fotoActual ? "true" : "false");
    });
}
document.getElementById("recuerdoAnterior").addEventListener("click", () => mostrarFoto(fotoActual - 1));
document.getElementById("recuerdoSiguiente").addEventListener("click", () => mostrarFoto(fotoActual + 1));
indicadoresRecuerdos.forEach(boton => boton.addEventListener("click", () => mostrarFoto(Number(boton.dataset.foto))));

// ========================================
// NUESTRA ESTRELLA
// ========================================

const estrellaEspecial = document.getElementById("estrellaEspecial");
const mensajeEstrella = document.getElementById("mensajeEstrella");
const instruccionEstrella = document.getElementById("instruccionEstrella");

estrellaEspecial.addEventListener("click", descubrirEstrella);

function descubrirEstrella() {
    if (!mensajeEstrella.classList.contains("oculto")) return;

    estrellaEspecial.classList.add("descubierta");
    instruccionEstrella.textContent =
        "La encontraste... y ahora tiene algo que decirte. ♡";

    setTimeout(() => {
        mensajeEstrella.classList.remove("oculto");
        mensajeEstrella.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }, 650);

    lanzarNotificacion("Encontraste tu estrella especial. ✨");
}

function reiniciarEstrella() {
    mensajeEstrella.classList.add("oculto");
    estrellaEspecial.classList.remove("descubierta");
    instruccionEstrella.textContent =
        "Toca la estrella que brilla un poquito más. ✨";
}

// ========================================
// CARTAS PARA SARAHI
// ========================================

const cartas = [
    {
        etiqueta: "PARA QUE NUNCA DUDES DE TU LUGAR EN MI VIDA",
        titulo: "Tú eres mi elección bonita",
        parrafos: [
            "Sarahi, no quiero que midas lo que significas para mí por la cantidad de mensajes, por un día ocupado o por las veces que no podamos vernos. Lo que siento por ti no se vuelve pequeño cuando estamos lejos.",
            "Me hace ilusión saber de ti, compartir mis cosas contigo y encontrar un ratito para escucharte. Me gusta construir esto sin tener que fingir, con cariño sincero y con la tranquilidad de poder ser nosotras mismas.",
            "No tienes que ganarte un lugar en mi corazón todos los días. Ya tienes uno muy especial. Quiero seguir cuidándolo con hechos, paciencia y ternura. ♡"
        ]
    },
    {
        etiqueta: "PARA LOS DÍAS EN QUE TODO PESE UN POQUITO MÁS",
        titulo: "Puedes descansar un momento",
        parrafos: [
            "Mi niña, si hoy fue un día de esos que parecen no terminar, respira. No tienes que resolverlo todo ahora ni convertir tu tristeza en una sonrisa para tranquilizar a los demás.",
            "Ojalá pudiera acercarme, tomarte de la mano y darte ese abrazo que no necesita explicaciones. Si quieres contarme qué pasó, te escucharé; si prefieres distraerte o guardar silencio, también quiero respetar lo que necesites.",
            "Recuerda que un mal día no disminuye tu fuerza ni tu valor. Mereces descanso, paciencia y cosas bonitas. Mañana será otra oportunidad, y hoy también mereces tratarte con dulzura. 🌷"
        ]
    },
    {
        etiqueta: "ESAS COSAS TUYAS QUE ME ROBAN SONRISAS",
        titulo: "Tus ojos y tu manera de ser",
        parrafos: [
            "Podría hablarte muchas veces de tus ojos cafés y aun así sentir que no he encontrado la forma exacta de explicar cuánto me gustan. Hay algo en ellos que siempre consigue detener mi mirada.",
            "Pero no son solo tus ojos. Me gusta cómo me haces sentir deseada y querida, cómo una conversación contigo puede cambiarme el ánimo y cómo puedo mostrarte mi lado más auténtico.",
            "Me enamora ir descubriendo quién eres: tus gestos, tus ideas, tus ocurrencias y esa combinación de detalles que no se repite en nadie más. No quiero que dejes de ser tú. 🤎"
        ]
    },
    {
        etiqueta: "UNA PROMESA PARA LOS DÍAS QUE TODAVÍA NO CONOCEMOS",
        titulo: "Quiero ver el mundo contigo",
        parrafos: [
            "Me imagino un día sin prisas, en el que podamos elegir un lugar bonito, salir tranquilas y caminar juntas sin estar pendientes de cuándo toca despedirnos.",
            "Quiero ver atardeceres a tu lado, conocer sitios nuevos, tomar fotografías espontáneas y celebrar tus logros mientras tú también acompañas los míos. Quiero que cada una crezca y que podamos impulsarnos mutuamente.",
            "No necesito adelantar el futuro ni prometer que todo será sencillo. Me basta con que sigamos construyendo algo sano, libre, recíproco y lleno de momentos que ambas queramos recordar. 🌅"
        ]
    }
];

let cartaActual = 0;

const cartaAbierta = document.getElementById("cartaAbierta");
const cartaTitulo = document.getElementById("cartaTitulo");
const cartaEtiqueta = document.getElementById("cartaEtiqueta");
const cartaTexto = document.getElementById("cartaTexto");

document.querySelectorAll("[data-carta]").forEach(sobre => {
    sobre.addEventListener("click", () => {
        abrirCarta(Number(sobre.dataset.carta));
    });
});

function abrirCarta(indice) {
    cartaActual = indice;

    const carta = cartas[cartaActual];

    cartaEtiqueta.textContent = carta.etiqueta;
    cartaTitulo.textContent = carta.titulo;

    cartaTexto.innerHTML = "";

    carta.parrafos.forEach(parrafo => {
        const elemento = document.createElement("p");
        elemento.textContent = parrafo;
        cartaTexto.appendChild(elemento);
    });

    cartaAbierta.classList.remove("oculto");
    document.body.style.overflow = "hidden";

    lanzarNotificacion("Una carta escrita especialmente para ti. 💌");
}

function cerrarCarta() {
    cartaAbierta.classList.add("oculto");
    document.body.style.overflow = "";
}

document.getElementById("cerrarCarta").addEventListener("click", cerrarCarta);

document.getElementById("siguienteCarta").addEventListener("click", () => {
    const siguiente = (cartaActual + 1) % cartas.length;
    abrirCarta(siguiente);
});

// Cerrar al tocar el fondo oscuro
cartaAbierta.addEventListener("click", (evento) => {
    if (evento.target === cartaAbierta) {
        cerrarCarta();
    }
});

// Cerrar con la tecla Escape
document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
        cerrarCarta();
    }
});

// ========================================
// NUESTRA HISTORIA: LÍNEA DEL TIEMPO
// ========================================

const experiencias = {
    historia: {
        etiqueta: "NUESTRO COMIENZO",
        titulo: "Nuestra historia",
        subtitulo: "Cuatro momentos que nos trajeron hasta aquí y una historia que sigue creciendo.",
        icono: "✨",
        contenido: `
            <div class="introduccion-timeline">
                <h3>De una coincidencia a nuestro 11/11</h3>
                <p>Lo que empezó con una mirada en la cancha se convirtió, poco a poco, en una de las coincidencias más bonitas de mi vida.</p>
            </div>
            <div class="linea-tiempo" aria-label="Línea del tiempo de nuestra historia">
                <article class="evento-tiempo">
                    <span class="fecha-tiempo">10 OCTUBRE 2026</span>
                    <button class="momento-timeline" type="button" data-momento="0" aria-expanded="false">
                        <span class="icono-momento">🌷</span><span class="texto-momento"><strong>El día que te vi</strong><small>Una coincidencia en la cancha de la universidad</small></span><span class="flecha-momento">＋</span>
                    </button>
                    <div class="detalle-momento oculto" id="detalleMomento0"><p>Aquel sábado terminé en la cancha porque Yara me invitó a quedarme un rato. Normalmente me iba a casa después de clases, pero ese día decidí acompañarla. Entonces te vi y pensé: «qué bonita».</p><p>No tenía idea de que aquella tarde tan sencilla sería el inicio de algo que hoy significa tanto para mí.</p></div>
                </article>
                <article class="evento-tiempo">
                    <span class="fecha-tiempo">7 NOVIEMBRE 2026</span>
                    <button class="momento-timeline" type="button" data-momento="1" aria-expanded="false">
                        <span class="icono-momento">💗</span><span class="texto-momento"><strong>Nuestro primer beso</strong><small>Un recuerdo que siempre tendrá su propio lugar</small></span><span class="flecha-momento">＋</span>
                    </button>
                    <div class="detalle-momento oculto" id="detalleMomento1"><p>Después de las primeras veces que coincidimos y de empezar a conocernos por mensajes, llegó nuestro primer beso. Fue un momento pequeño en apariencia, pero enorme por todo lo que significaba para mí.</p><p>Desde entonces, ese día tiene un espacio especial entre mis recuerdos favoritos.</p></div>
                </article>
                <article class="evento-tiempo">
                    <span class="fecha-tiempo">11 NOVIEMBRE 2026</span>
                    <button class="momento-timeline" type="button" data-momento="2" aria-expanded="false">
                        <span class="icono-momento">💞</span><span class="texto-momento"><strong>Nuestro 11/11</strong><small>El comienzo oficial de nuestra relación</small></span><span class="flecha-momento">＋</span>
                    </button>
                    <div class="detalle-momento oculto" id="detalleMomento2"><p>Ese día me preguntaste por chat si quería ser tu novia. Querías que nuestra fecha fuera el 11/11, y desde entonces ese número dejó de ser una fecha cualquiera para convertirse en algo nuestro.</p><p>Mi respuesta fue sí, con toda la ilusión de comenzar esta historia contigo.</p></div>
                </article>
                <article class="evento-tiempo">
                    <span class="fecha-tiempo">14 NOVIEMBRE 2026</span>
                    <button class="momento-timeline" type="button" data-momento="3" aria-expanded="false">
                        <span class="icono-momento">🌹</span><span class="texto-momento"><strong>Una rosa para ti</strong><small>Una carta, una rosa roja y un momento frente a frente</small></span><span class="flecha-momento">＋</span>
                    </button>
                    <div class="detalle-momento oculto" id="detalleMomento3"><p>Fui a verte con una rosa roja y una carta escrita a mano. Quería pedirte en persona que fueras mi novia, aunque ya habíamos elegido el 11/11 como nuestra fecha.</p><p>Ese día también me diste una cadena y varias cartas. Me llevé mucho más que regalos: detalles tuyos que guardo con muchísimo cariño.</p></div>
                </article>
            </div>
        `
    },
    mundo: {
        etiqueta: "",
        titulo: "",
        subtitulo: "",
        icono: "",
        contenido: `
            <section class="contador-amor" aria-label="Tiempo que llevamos juntas">
                <p class="frase-contador-inicio">Cada segundo contigo cuenta. <span>♡</span></p>
                <p class="frase-contador-contexto">Desde el 11 de noviembre de 2026, nuestro tiempo sigue escribiendo una historia.</p>
                <div class="contador-grid">
                    <div class="contador-unidad"><span id="contadorDias">0</span><small>Días</small></div>
                    <div class="contador-unidad"><span id="contadorHoras">00</span><small>Horas</small></div>
                    <div class="contador-unidad"><span id="contadorMinutos">00</span><small>Minutos</small></div>
                    <div class="contador-unidad"><span id="contadorSegundos">00</span><small>Segundos</small></div>
                </div>
                <p class="frase-contador-cierre">Y qué bonito es saber que todavía nos quedan tantos momentos por vivir juntas. <span>♡</span></p>
            </section>
        `
    }
};

function abrirOtraExperiencia(nombre) {
    const experiencia = experiencias[nombre];
    if (!experiencia) return;

    const vista = document.getElementById("vistaOtra");
    const contenido = document.getElementById("otraContenido");
    const esSoloContador = nombre === "mundo";

    vista.classList.toggle("vista-solo-contador", esSoloContador);
    document.getElementById("otraEtiqueta").textContent = experiencia.etiqueta;
    document.getElementById("otraTitulo").textContent = experiencia.titulo;
    document.getElementById("otraSubtitulo").textContent = experiencia.subtitulo;
    contenido.innerHTML = esSoloContador
        ? experiencia.contenido
        : `<span class="decoracion-otra">${experiencia.icono}</span>${experiencia.contenido}`;

    vista.classList.remove("oculto");
    if (nombre === "mundo") iniciarContador();
}

// Un único listener delegado evita registrar eventos repetidos al abrir la historia.
document.getElementById("otraContenido").addEventListener("click", (evento) => {
    const boton = evento.target.closest("button[data-momento]");
    if (!boton) return;

    const indice = boton.dataset.momento;
    const detalle = document.getElementById(`detalleMomento${indice}`);
    if (!detalle) return;

    const estabaAbierto = boton.getAttribute("aria-expanded") === "true";
    boton.setAttribute("aria-expanded", String(!estabaAbierto));
    detalle.classList.toggle("oculto", estabaAbierto);
    const flecha = boton.querySelector(".flecha-momento");
    if (flecha) flecha.textContent = estabaAbierto ? "＋" : "−";
    if (!estabaAbierto) detalle.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

// ========================================
// CONTADOR DEL TIEMPO JUNTAS
// ========================================
let intervaloContador = null;
function iniciarContador() {
    const inicioRelacion = new Date(2026, 10, 11, 0, 0, 0).getTime();
    const actualizar = () => {
        const diferencia = Math.max(0, Date.now() - inicioRelacion);
        const totalSegundos = Math.floor(diferencia / 1000);
        const dias = Math.floor(totalSegundos / 86400);
        const horas = Math.floor((totalSegundos % 86400) / 3600);
        const minutos = Math.floor((totalSegundos % 3600) / 60);
        const segundos = totalSegundos % 60;
        const asignar = (id, valor) => {
            const elemento = document.getElementById(id);
            if (elemento) elemento.textContent = String(valor).padStart(id === "contadorDias" ? 1 : 2, "0");
        };
        asignar("contadorDias", dias);
        asignar("contadorHoras", horas);
        asignar("contadorMinutos", minutos);
        asignar("contadorSegundos", segundos);
    };
    if (intervaloContador) clearInterval(intervaloContador);
    actualizar();
    intervaloContador = setInterval(actualizar, 1000);
}

// ========================================
// NOTIFICACIONES
// ========================================

let temporizadorNotificacion;

function lanzarNotificacion(mensaje) {
    const notificacion = document.getElementById("notificacion");

    notificacion.textContent = mensaje;
    notificacion.classList.add("visible");

    clearTimeout(temporizadorNotificacion);

    temporizadorNotificacion = setTimeout(() => {
        notificacion.classList.remove("visible");
    }, 3000);
}
