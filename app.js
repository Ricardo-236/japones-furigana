const leccionActual = {
  titulo: "０から始[はじ]める日[に]本[ほん]語[ご]会[かい]話[わ]",
  oraciones: [
    {
      jp: "宮[みや]崎[ざき]さんはどこに住[す]んでいますか",
      es: "¿Dónde vive el Sr./la Sra. Miyazaki?"
    },
    {
      jp: "私[わたし]は東[とう]京[きょう]に住[す]んでいます",
      es: "Yo vivo en Tokio."
    },
     {
      jp: "東[とう]京[きょう]なんですね",
      es: "Ah, es Tokio, ¿verdad?"
    },
    {
      jp: "はい 鳥[とり]山[やま]さんはどこに住[す]んでますか",
      es: "Sí. ¿Dónde vive el Sr. Toriyama?"
    },
    {
      jp: "僕[ぼく]は大[おお]阪[さか]に住[す]んでます",
      es: "Yo vivo en Osaka."
    },
    {
      jp: "大[おお]阪[さか]に住[す]んでるんですか?",
      es: "¿Vive en Osaka? Oh, ya veo."
    },
    {
      jp: "東[とう]京[きょう]には何[なに]がありますか",
      es: "¿Qué hay en Tokio?"
    },
    {
      jp: "東[とう]京[きょう]にはたくさんの楽[たの]しい場[ば]所[しょ]があります",
      es: "En Tokio hay muchos lugares divertidos."
    },
    {
      jp: "たくさんの楽[たの]しい場[ば]所[しょ]があるんですか",
      es: "¿Hay muchos lugares divertidos?"
    },
    {
      jp: "有[ゆう]名[めい]なのはスカイツリーがあります",
      es: "Como algo famoso está el Skytree."
    },
    {
      jp: "スカイツリーが有[ゆう]名[めい]なんですね",
      es: "El Skytree es famoso, ¿verdad?"
    },
    {
      jp: "スカイツリーは有[ゆう]名[めい]ですよ",
      es: "El Skytree es famoso, sí."
    },
    {
      jp: "知[し]ってますか",
      es: "¿Lo conoces?"
    },
    {
      jp: "スカイツリー知[し]ってますよ",
      es: "Sí, conozco el Skytree."
    },
    {
      jp: "スカイツリーに行[い]ったことはありますか?",
      es: "¿Has ido alguna vez al Skytree?"
    },
    {
      jp: "スカイツリーはまだ行[い]ったことがないんです",
      es: "Al Skytree aún no he ido."
    },
    {
      jp: "行[い]くべきですよ",
      es: "Deberías ir."
    },
    {
      jp: "東[とう]京[きょう]タワーは行[い]ったことありますか?",
      es: "¿Has ido a la Torre de Tokio?"
    },
    {
      jp: "もちろん何[なん]回[かい]も行[い]ったことあります",
      es: "Claro, he ido muchas veces."
    },
    {
      jp: "私[わたし] も 東[とう] 京[きょう] タワー は 行[い]っ た こと あり ます",
      es: "Yo también he ido a la Torre de Tokio."
    }
  ]
};

const listaOraciones = document.getElementById("listaOraciones");
const btnFurigana = document.getElementById("btnFurigana");
const btnTraduccion = document.getElementById("btnTraduccion");
const btnTamano = document.getElementById("btnTamano");
const hoja = document.querySelector(".hoja");

const nivelesTamano = [
  { clase: null, etiqueta: "Tamaño: Normal", presionado: "false", esOff: true },
  { clase: "tamano-grande", etiqueta: "Tamaño: Grande", presionado: "true", esOff: false }
];

let indiceTamano = 0;

function formatearFurigana(texto) {
  return texto.replace(
    /([\u4e00-\u9faf\u3400-\u4dbf])\[([^\]]+)\]/g,
    "<ruby>$1<rt>$2</rt></ruby>"
  );
}

function renderizarLeccion(datos) {
  document.querySelector(".titulo-principal").innerHTML = formatearFurigana(datos.titulo);
  listaOraciones.innerHTML = "";

  datos.oraciones.forEach(({ jp, es }) => {
    const p = document.createElement("p");
    p.className = "linea-japones";
    p.innerHTML = `<span class="texto-jp">${formatearFurigana(jp)}</span><span class="traduccion">${es}</span>`;
    listaOraciones.appendChild(p);
  });
}

renderizarLeccion(leccionActual);

btnFurigana.addEventListener("click", () => {
  const oculto = hoja.classList.toggle("sin-furigana");
  const estaActivo = !oculto;

  btnFurigana.textContent = estaActivo ? "Furigana: ON" : "Furigana: OFF";
  btnFurigana.classList.toggle("off", !estaActivo);
  btnFurigana.setAttribute("aria-pressed", String(estaActivo));
});

btnTraduccion.addEventListener("click", () => {
  const oculta = hoja.classList.toggle("sin-traduccion");
  const estaActiva = !oculta;

  btnTraduccion.textContent = estaActiva ? "Traducción: ON" : "Traducción: OFF";
  btnTraduccion.classList.toggle("off", !estaActiva);
  btnTraduccion.setAttribute("aria-pressed", String(estaActiva));
});

btnTamano.addEventListener("click", () => {
  if (nivelesTamano[indiceTamano].clase) {
    hoja.classList.remove(nivelesTamano[indiceTamano].clase);
  }

  indiceTamano = (indiceTamano + 1) % nivelesTamano.length;
  const actual = nivelesTamano[indiceTamano];

  if (actual.clase) {
    hoja.classList.add(actual.clase);
  }

  btnTamano.textContent = actual.etiqueta;
  btnTamano.classList.toggle("off", actual.esOff);
  btnTamano.setAttribute("aria-pressed", actual.presionado);
});