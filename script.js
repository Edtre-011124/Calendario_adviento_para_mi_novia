// ==========================================
// CONFIGURACIÓN PRINCIPAL
// ==========================================
// Cambia a `false` antes de enviárselo a tu pareja para que respete las fechas reales
const MODO_PRUEBA = false; 
// Si MODO_PRUEBA es true, simula qué día de diciembre es (1 al 25)
const DIA_SIMULADO = 2; 
const ANIO_OBJETIVO = 2026;

// Contenido de los días 1 al 24 + el 25 (sorpresa final)
const contenidoDias = {
  1: {
    titulo: "Apesar de la Distancia ✨",
    html: `<p>Mi querida Flor de Loto 🪷, se que este es nuestro primer diciembre como pareja aunque no estemos presente para pasarlo juntos, quise crear este calendario para evitar que te sientas sola, se que no tendra regalos fisicos pero es para evitar que te sientas sola y que sepas lo mucho que Te Amo, asi que este es el dia 1 sigue viendo que te esperan los dias siguientes.</p>`
  },
  2: {
    titulo: "¡Nuestro primer mes juntos! 💕✨",
    html: `<p>Quien diria que hace un mes que te pedi si me dejabas ser tu novio, que con muchos nervios iba con una flor de loto 🪷 y en su centro la caja con el anillo de promesa para darte a entender que la cosa iba enserio 💍, no sabia lo que dirias por que tambien estaba la posibilidad que me dijeras que no de nuevo aunque iba mas confido por que ya sabia lo que tu sentias 🥹💜, y ahora 2 de diciembre estamos cumpliendo nuestro primer mes de novios y se que no seran meses los qu pasaremos juntos, seran segundos, minutos, horas, días, semenas, meses, años y una vida junto a la mujer que amo, tomados de las manos nosotros 3 Dios, tu y yo ✝️, asi que sin mas que agregar Mi flor de loto🪷, Feliz primer mes Mi Amor🪷❤️</p>
           <p><a href="https://youtu.be/MwrAE1hFNWo?si=4_GHpm8kbq8JcPga" target="_blank" style="color:#ffe08a;">Te la dedico ❤️</a></p>       
           <p><img src="assets/propuesta_novios.jpg" alt="Nosotros"></p>`
  },
  3: {
    titulo: "Una canción que me recuerda a ti 🎶",
    html: `<p>Aun tengo ese mensaje cuando me hablaste de esa canción que dijiste que cuando la escuchas dices whaaaaaa, jsjsjs y para mi siempre que la escuchaba mi primer pensamiento eras tu, asi que escucha esa canción que me hace pensar en ti.</p>
           <p><a href="https://youtu.be/VEfkNHTjgs8?si=qBVkf4LJLhwH_D5f" target="_blank" style="color:#ffe08a;">Escucha 🪷</a></p>`
  },
  4: {
    titulo: "Algo para que no te aburras 📸",
    html: `<p>Tómale foto a algo random que estés viendo ahora mismo o a algo que te haya recordado a mí hoy, y mándamela diciendome porque te acordaste de mi al ver eso. Prometo mandarte la mía también apenas la vea.</p>`
  },
  5: {
    titulo: "Te Acuerda cuando... 💭",
    html: `<p>Te acuerdas del dia que nos dimos nuestro primer beso, fue un martes 10 de marzo te habia acompañado a que almozaras y en so me agarras te desprevenido, pero si de algo estoy seguro es que desde ese dia comenzo lo que nos llevaria hasta este dia y a todos los que nos hacen falta, pues este es de los recuerdos que más aprecio 💜</p>`
  },
  6: {
    titulo: "Una pregunta para romper la distancia 😊",
    html: `<p>Si hoy tuviéramos un pase mágico para vernos solo por un par de horas sin importar dónde estemos, ¿qué plan se te antojaría hacer primero? dime lo que piensas por mensaje 🤭💜</p>`
  },
  7: {
    titulo: "El por que te extraño 🎙️",
    html: `<p>Aunque estemos lejos este mes, leerte o escuchar tu voz sigue siendo de mis momentos favoritos del día. Hoy te debo un audio contándote por qué te extraño tanto, asi que escribeme que el audio ya lo tengo grabado 🥺💜</p>`
  },
  8: {
    titulo: "Preguntas y respuestas 🎟️",
    html: `<p>Este Tiket sirve para hacerme 10 preguntas personales y  yo te respondere con toda la sincerirdad posible, puedes preguntarme lo que seay yo te responder (piensalas bien) mandamelas por mensaje  y yo te las respondere 🥺🤭❤️</p>`
  },
  9: {
    titulo: "Una foto que me encanta 📸",
    html: `<p><img src="assets/foto_favorita.jpeg" alt="Propuesta de novios"></p>`
  },
  10: {
    titulo: "Un Reto: ¿Qué tanto me conoces?🤔",
    html: `<p>Las respuestas me las envias por mensaje.</p>
           <p>1. ¿Que acto de amor me encanta que hagas?</p>
           <p>2. ¿Cual es mi mayor miedo? y ¿Por que crees que es ese?</p>
           <p>3. ¿Cuál es un detalle o manía mía que solo tú notas?</p>`
  },
  11: {
    titulo: "Lo que significas para mí ✨💜",
    html: `<p>5 palabras no son suficientes para explicar lo que significas para mi, pero si solo tuviera que explicarlo en 5 diria: Seguridad 🛡️, felicidad 😊, calma 😌, deseo 😏 y Amor ❤️, creas o no me costo encontrar las palabras adecuadas por que hay muchas cosas que siento por ti</p>`
  },
  12: {
    titulo: "Ganas de lo que viene 🗺️✨",
    html: `<p>Estar separados este primer diciembre como pareja, solo me da más ilusión por todo lo que quiero vivir contigo el próximo año. Una de las cosas que más me emociona hacer juntos es un pequeño gran viaje que estoy planeado y del que te estado hablando, quiero que ese dia solo pensemos en pasarla muy bonito tu y yo.</p>`
  },
  13: {
    titulo: "Hoy me acorde de ti 💜🌙",
    html: `<p>Hoy pasó algo súper sencillo estaba comiendo y vi los frijoles y me acorde como te gusta comerlos 1 por 1 ademas de darme risa me diste ternura por que y enseguida pensé en ti. Me encanta cómo hasta lo más simple de mi día se conecta contigo.</p>`
  },
  14: {
    titulo: "Anhelo de diciembre 🍫✨",
    html: `<p>Si hoy pudieras pedir un antojo dulce o salado para que apareciera mágicamente frente a ti, ¿qué elegirías? Cuéntame y lo anoto para cuando nos veamos.</p>`
  },
  15: {
    titulo: "Gracias por estar ahí 💜🥺",
    html: `<p>Se que te lo he dicho miles de veces y tal vez hasta te aburra escucharlo, pero te lo seguiriria diciendo las veces que sean necesarias para que sepas lo mucho que me importas, Noemi Te amo con locura y me cuesta admitir que me duele la distancia pero, jamas cambiaria por la distancia y aprenderia a superar este primer obstaculo de muchos por que si algo quiero contigo es estar contigo.</p>`
  },
  16: {
    titulo: "Verdad o reto a distancia 😉",
    html: `<p>Hoy te doy a elegir: ¿verdad o reto? Si eliges verdad, te respondo con total sinceridad la pregunta que me hagas hoy; si eliges reto, te mando un audio o foto cumpliendo algo divertido que me pidas. ¡Tú decides!</p>`
  },
  17: {
    titulo: "Repetiría este momento mil veces 🔁💜",
    html: `<p>Hay un instante contigo que volvería a vivir sin pensarlo dos veces: El dia que te traje por primera vez a casa, es jueves 29 de octubre el dia que dimos un paso a estar mas cerca de ser mas que amigos, aunque en dias anteriores pasaron varias cosas (ya sabes a que me refiero) me gusta este por que siento que fue el comienzo a algo de lo cual estoy muy pero muy agradecido que pasara. Guardarlo en la memoria me ayuda mucho en los días en que más te extraño.</p>`
  },
  18: {
    titulo: "Un empujoncito para ti ✨",
    html: `<p>Solo quería pasar por aquí para recordarte lo capaz, valiosa y especial que eres. Si hoy el día está pesado o cansado, respira hondo y recuerda que aquí estoy animándote apesar de la distancia.</p>`
  },
  19: {
    titulo: "Ya falta poquito ✨",
    html: `<p>Cada día que pasa es un día menos en esta cuenta regresiva y un paso más cerca de volver a abrazarnos. Hoy solo quería recordarte que tu sonrisa tiene el poder de cambiarme el ánimo por completo.</p>`
  },
  20: {
    titulo: "Un instante para nosotros 💭💜",
    html: `<p>Si hoy tuvieras que elegir el momento más bonito que hemos compartido hasta ahora, ¿cuál sería? Cuéntame por mensaje</p>`
  },
  21: {
    titulo: "¡Feliz cumpleaños, mi amor! 🎂🎉💜",
    html: `<p>Hace 18 años que llego a la vida una personita que apesar de todo lo que le ha pasado, decidio no quedarse atras y ahora en este bendecido dia esta cumpliendo 18 años y esa persona a la que estoy describiendo eres tu mi amor, se que el año pasado no te pude dar uno, pero ahora si te pude dar y es este, aunque aun falta una sorpresa mas (espero poder vernos y poder darte) muchas felicidades mi vida te amo y recuerda que desde ahora tu cumpleaños no sera un dia cualquiera 🎂💜🎉</p>`
  },
  22: {
    titulo: "Algunas cosas que te tuve que decir💜✨",
    html: `<p>Noemi, soy consiente que me he guardado muchas palabras y que jamas te las podria decir todas, pero si de algo estoy muy seguro que te quiero decir todas esas cosas con mis acciones y una que otras pues hablarlas pero se que iran poco a poco, pero si de algo que te puedo asegurar es que Te amo con locura y que me has dado todas las ganas de amarte hasta con lo maas minimo, Te amo y como siempre te digo, no lo olvides por que te amo como un pato, patoda una vida junto a ti y mucho mas si es esta 🥺💜</p>`
  },
  23: {
    titulo: "Ya casi Nochebuena 💜",
    html: `<p>Mañana es 24 y quería darte las gracias por haber estado presente en mi vida este año. Aunque este diciembre nos toque vivirlo a distancia, me siento muy afortunado de caminar contigo.</p>`
  },
  24: {
    titulo: "Nochebuena juntos 🎄",
    html: `<p>Llegamos al 24. Hoy solo quiero agradecer por cada risa y cada momento compartido este año, asi que te espero cuando falte 1 minuto para las 12:00 am para poder desearte una feliz navidad y tambien. ¡Mañana revisa de nuevo esta página!</p>`
  },
  25: {
    titulo: "Tu regalo de Navidad 🎁❤️",
    html: `<p>¡Feliz Navidad! Aquí va tu sorpresa final:</p>
           <p><strong>Me gustaria poder decirte que te tengo un regalo físico, pero lastimosamente no es asi y aunque si lo tuviese se que no te lo podria dar tan facil, pero lo que si te puedo dar y me gustaria darte es un pequeño adelanto de una actividad que se que nos va a divertir el proximo año (te dare un vale que al canjearlo, hace lo que tu quieras) guardalo y usalo bien, por que el proximo año cada uno tendra 25 cartas con las cuales podremos canjear distintas cosas es lo que te puedo decir hasta ahora, espero que disfrutes de tu VALE My Wife 🪷💜</strong></p>
           <!-- Puedes agregar una foto así: <img src="assets/foto-juntos.jpg" alt="Nosotros"> -->`
  }
};

// Relleno automático para los días que aún no personalices
for (let i = 1; i <= 24; i++) {
  if (!contenidoDias[i]) {
    contenidoDias[i] = {
      titulo: `Sorpresa del ${i} de diciembre 🎄`,
      html: `<p>Aquí va tu mensaje, recuerdo, reto o foto especial para el día ${i}.</p>`
    };
  }
}

// ==========================================
// LÓGICA DEL CALENDARIO
// ==========================================
const grid = document.getElementById("calendarGrid");
const christmasSurprise = document.getElementById("christmasSurprise");
const openDay25Btn = document.getElementById("openDay25Btn");
const modalOverlay = document.getElementById("modalOverlay");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalDay = document.getElementById("modalDay");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const celebracionDia21 = document.getElementById("celebracionDia21");
const modalBox = document.querySelector(".modal-content");

// Guardar días ya abiertos en el navegador
let diasAbiertos = JSON.parse(localStorage.getItem("adviento_abiertos")) || [];

function obtenerDiaDisponible() {
  if (MODO_PRUEBA) return DIA_SIMULADO;

  const hoy = new Date();
  const anio = hoy.getFullYear();
  const mes = hoy.getMonth(); // 11 = Diciembre
  const dia = hoy.getDate();

  if (anio > ANIO_OBJETIVO) return 25;
  if (anio === ANIO_OBJETIVO && mes === 11) return dia;
  return 0; // Aún no es diciembre
}

function renderizarCalendario() {
  const diaActual = obtenerDiaDisponible();
  grid.innerHTML = "";

  for (let dia = 1; dia <= 24; dia++) {
    const card = document.createElement("div");
    const desbloqueado = dia <= diaActual;
    const abierto = diasAbiertos.includes(dia);

    card.className = `day-card ${desbloqueado ? "unlocked" : "locked"} ${abierto ? "opened" : ""}`;
    if (dia === 2) {
      card.classList.add("dia-2-especial");
    }
    if (dia === 21) {
      card.classList.add("dia-21-especial");
    }

    card.innerHTML = `
      <span class="day-number">${dia}</span>
      <span class="day-status">${!desbloqueado ? "🔒 Bloqueado" : abierto ? "✨ Abierto" : "🎁 Abrir"}</span>
    `;

    card.addEventListener("click", () => {
      if (!desbloqueado) {
        alert(`¡Tranquila! El día ${dia} se desbloquea el ${dia} de diciembre ❤️`);
        return;
      }
      abrirDia(dia);
    });

    grid.appendChild(card);
  }

  // Mostrar la sorpresa secreta solo si ya es 25 de diciembre (o más)
  if (diaActual >= 25) {
    christmasSurprise.classList.remove("hidden");
  }
}

function lanzarCorazonesMes2() {
  if (!celebracionDia21) return;

  celebracionDia21.innerHTML = "";
  celebracionDia21.classList.remove("hidden");

  const simbolos = ["💕", "💗", "✨", "🤍"];

  for (let i = 0; i < 22; i++) {
    const corazon = document.createElement("span");
    corazon.className = "corazon-pieza";
    corazon.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
    corazon.style.left = `${8 + Math.random() * 84}%`;
    corazon.style.setProperty("--tamano", `${18 + Math.random() * 14}px`);
    corazon.style.setProperty("--duracion", `${3.2 + Math.random() * 1.8}s`);
    corazon.style.animationDelay = `${Math.random() * 0.9}s`;
    celebracionDia21.appendChild(corazon);
  }

  setTimeout(() => {
    celebracionDia21.classList.add("hidden");
    celebracionDia21.innerHTML = "";
  }, 5400);
}

function lanzarGlobosYConfeti() {
  if (!celebracionDia21) return;

  celebracionDia21.innerHTML = "";
  celebracionDia21.classList.remove("hidden");

  const coloresConfeti = ["#e0aaff", "#c77dff", "#ffd166", "#ff8fab", "#ffffff", "#b5179e"];
  const coloresGlobos = ["#9d4edd", "#c77dff", "#7b2cbf", "#e0aaff", "#f72585"];

  for (let i = 0; i < 45; i++) {
    const confeti = document.createElement("span");
    confeti.className = "confeti-pieza";
    confeti.style.left = `${Math.random() * 100}%`;
    confeti.style.backgroundColor = coloresConfeti[Math.floor(Math.random() * coloresConfeti.length)];
    confeti.style.setProperty("--duracion", `${2.4 + Math.random() * 2}s`);
    confeti.style.animationDelay = `${Math.random() * 0.7}s`;
    celebracionDia21.appendChild(confeti);
  }

  for (let i = 0; i < 14; i++) {
    const globo = document.createElement("span");
    globo.className = "globo-pieza";
    globo.style.left = `${5 + Math.random() * 90}%`;
    globo.style.backgroundColor = coloresGlobos[Math.floor(Math.random() * coloresGlobos.length)];
    globo.style.setProperty("--duracion", `${3.5 + Math.random() * 2.2}s`);
    globo.style.animationDelay = `${Math.random() * 0.9}s`;
    celebracionDia21.appendChild(globo);
  }

  setTimeout(() => {
    celebracionDia21.classList.add("hidden");
    celebracionDia21.innerHTML = "";
  }, 5800);
}

function abrirDia(dia) {
  const data = contenidoDias[dia];
  modalDay.textContent = dia === 25 ? "25 de Diciembre • Especial" : `Día ${dia} de Diciembre`;
  modalTitle.textContent = data.titulo;
  modalBody.innerHTML = data.html;
  modalOverlay.classList.remove("hidden");

  if (dia <= 24 && !diasAbiertos.includes(dia)) {
    diasAbiertos.push(dia);
    localStorage.setItem("adviento_abiertos", JSON.stringify(diasAbiertos));
    renderizarCalendario();
  }

  modalBox.classList.remove("tema-morado-21", "tema-mes-2");

  if (dia === 2) {
    modalBox.classList.add("tema-mes-2");
    lanzarCorazonesMes2();
  } else if (dia === 21) {
    modalBox.classList.add("tema-morado-21");
    lanzarGlobosYConfeti();
  }
}

openDay25Btn.addEventListener("click", () => abrirDia(25));
closeModalBtn.addEventListener("click", () => modalOverlay.classList.add("hidden"));
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) modalOverlay.classList.add("hidden");
});

renderizarCalendario();
