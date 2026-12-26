// Dibuja la clase vista desde el fondo (chicos y chicas en sus pupitres, la profe junto a la pizarra) y los adornos de los lados.
// La profe se parece a Luiza. La buena es profe.png, hecha con IA (Higgsfield) a partir de su foto y con su permiso;
// profe() es el dibujo de reserva: pelo largo oscuro y ondulado, cejas marcadas, ojos verdeazulados, sonrisa suave.
// Uso: node dibujos.cjs web/imagenes
const fs = require("fs");
// Las letras de los dibujos van como trazos (las hace letras-a-trazos.py): un SVG usado como imagen no puede cargar
// las letras de la web, y cada aparato ponía la suya. La pizarra usa Dancing Script, la que se veía en el móvil.
const LETRAS = require("./dibujos-letras.json");
const dir = process.argv[2];
const n = (v) => Math.round(v * 10) / 10;

const PIEL = ["#F2C9A0", "#D9A07A", "#A86E4B", "#C68B5E", "#7A4C33", "#5A3825"];
const PELO = ["#3B2A22", "#2E2433", "#E2B866", "#B5582E", "#7A4E2D", "#523A2C"];
const ROPA = ["#F4A0A0", "#9FD3C7", "#8DB6E6", "#B48FE0", "#FDBB86", "#FBE38C", "#6C8FD6"];
const TINTA = "#36264D";

// Cabeza vista desde atrás. Chicos: corto, rizos, pincho. Chicas: coleta, larga, mono, trenzas.
function cabeza(x, y, r, piel, pelo, estilo) {
  const p = [];
  for (const s of [-1, 1]) p.push(`<ellipse cx="${n(x + s * r * 0.93)}" cy="${n(y + r * 0.12)}" rx="${n(r * 0.17)}" ry="${n(r * 0.25)}" fill="${piel}"/>`);
  if (estilo === "larga") p.push(`<rect x="${n(x - r * 0.92)}" y="${n(y)}" width="${n(r * 1.84)}" height="${n(r * 1.45)}" rx="${n(r * 0.45)}" fill="${pelo}"/>`);
  p.push(`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r * (estilo === "rizos" ? 0.92 : 1))}" fill="${pelo}"/>`);
  if (estilo === "coleta") {
    p.push(`<ellipse cx="${n(x)}" cy="${n(y + r * 1.05)}" rx="${n(r * 0.26)}" ry="${n(r * 0.55)}" fill="${pelo}"/>`);
    p.push(`<circle cx="${n(x)}" cy="${n(y + r * 0.62)}" r="${n(r * 0.15)}" fill="#F4A0A0"/>`);
  }
  if (estilo === "mono") p.push(`<circle cx="${n(x)}" cy="${n(y - r * 0.88)}" r="${n(r * 0.36)}" fill="${pelo}"/>`);
  if (estilo === "rizos") for (const a of [195, 220, 245, 270, 295, 320, 345]) {
    const rad = (a * Math.PI) / 180;
    p.push(`<circle cx="${n(x + r * 0.82 * Math.cos(rad))}" cy="${n(y + r * 0.82 * Math.sin(rad))}" r="${n(r * 0.3)}" fill="${pelo}"/>`);
  }
  if (estilo === "pincho") for (const a of [215, 245, 275, 305]) {
    const rad = (a * Math.PI) / 180, c = Math.cos(rad), s = Math.sin(rad);
    const bx = x + r * 0.9 * c, by = y + r * 0.9 * s, px = -s, py = c;
    p.push(`<path d="M${n(bx + px * r * 0.2)} ${n(by + py * r * 0.2)} L${n(x + r * 1.22 * c)} ${n(y + r * 1.22 * s)} L${n(bx - px * r * 0.2)} ${n(by - py * r * 0.2)}Z" fill="${pelo}"/>`);
  }
  if (estilo === "trenzas") for (const s of [-1, 1]) {
    p.push(`<ellipse cx="${n(x + s * r * 0.98)}" cy="${n(y + r * 0.55)}" rx="${n(r * 0.24)}" ry="${n(r * 0.5)}" fill="${pelo}"/>`);
  }
  return p.join("");
}

// Alumno sentado, de espaldas: su pupitre delante, él o ella, y el respaldo de la silla. (0,0) es donde apoyan en el suelo.
function alumno(x, base, s, [estilo, iPiel, iPelo, iRopa]) {
  const piel = PIEL[iPiel], pelo = PELO[iPelo], ropa = ROPA[iRopa];
  const p = [
    '<rect x="-44" y="-80" width="6" height="80" fill="#B9976B"/><rect x="38" y="-80" width="6" height="80" fill="#B9976B"/>',
    '<path d="M-44 -100 H44 L48 -88 H-48Z" fill="#E8CFA6"/><rect x="-48" y="-88" width="96" height="10" rx="2" fill="#C9A577"/>',
    `<path d="M-36 -34 Q-40 -104 0 -108 Q40 -104 36 -34Z" fill="${ropa}"/><rect x="-8" y="-122" width="16" height="18" fill="${piel}"/>`,
    cabeza(0, -138, 24, piel, pelo, estilo),
    '<rect x="-32" y="-74" width="64" height="30" rx="8" fill="#A48BC9"/><rect x="-28" y="-46" width="6" height="46" fill="#8E76B8"/><rect x="22" y="-46" width="6" height="46" fill="#8E76B8"/>',
  ];
  return `<g transform="translate(${n(x)} ${n(base)}) scale(${s})">${p.join("")}</g>`;
}


// La profe, de frente. Coordenadas locales: (0,0) es el centro de la cara.
function profe() {
  const piel = "#F3D3B8", sombra = "#DDAE8C", pelo = "#2E2026", rebeca = "#8FCB9E", ojo = "#7DB4AE";
  const p = [];
  // Melena larga por detrás, con ondas
  p.push(`<path d="M0 -52 C40 -52 56 -26 52 4 Q50 24 58 40 Q66 58 56 76 Q48 92 60 108 Q70 124 58 138 Q46 150 30 140 L-30 140 Q-46 150 -58 138 Q-70 124 -60 108 Q-48 92 -56 76 Q-66 58 -58 40 Q-50 24 -52 4 C-56 -26 -40 -52 0 -52Z" fill="${pelo}"/>`);
  // Brazo izquierdo con un libro
  p.push(`<path d="M-42 66 L-52 140" stroke="${rebeca}" stroke-width="22" stroke-linecap="round"/>`);
  // Cuerpo: rebeca verde, blusa blanca y un collar fino
  p.push(`<rect x="-52" y="46" width="104" height="200" rx="34" fill="${rebeca}"/>`);
  p.push(`<path d="M-18 46 L0 92 L18 46Z" fill="#FFFDF8"/>`);
  p.push(`<rect x="-9" y="24" width="18" height="30" fill="${piel}"/>`);
  p.push(`<path d="M-11 50 Q0 64 11 50" stroke="#D9B35E" stroke-width="1.6" fill="none"/>`);
  p.push(`<rect x="-74" y="128" width="40" height="30" rx="3" fill="#F4A0A0" transform="rotate(-8 -54 143)"/>`);
  p.push(`<circle cx="-52" cy="146" r="10" fill="${piel}"/>`);
  // Brazo derecho señalando la pizarra
  p.push(`<path d="M42 66 L92 8" stroke="${rebeca}" stroke-width="22" stroke-linecap="round"/>`);
  p.push(`<circle cx="98" cy="0" r="10" fill="${piel}"/>`);
  // Cara
  p.push(`<ellipse cx="0" cy="2" rx="34" ry="36" fill="${piel}"/>`);
  // Flequillo con raya y mechones que caen por delante de los hombros
  p.push(`<path d="M-36 6 Q-40 -40 -6 -45 Q-10 -30 -26 -18 Q-32 -8 -36 6Z" fill="${pelo}"/>`);
  p.push(`<path d="M-6 -45 Q34 -46 37 0 Q30 -24 10 -28 Q-2 -31 -6 -45Z" fill="${pelo}"/>`);
  p.push(`<path d="M-33 -6 Q-44 20 -36 40 Q-28 58 -40 76 Q-50 96 -38 112 Q-32 120 -44 128 Q-26 122 -26 104 Q-26 90 -22 78 Q-16 60 -24 40 Q-30 22 -27 14Z" fill="${pelo}"/>`);
  p.push(`<path d="M33 -6 Q44 20 36 40 Q28 58 40 76 Q50 96 38 112 Q32 120 44 128 Q26 122 26 104 Q26 90 22 78 Q16 60 24 40 Q30 22 27 14Z" fill="${pelo}"/>`);
  // Cejas marcadas
  p.push(`<path d="M-23 -13 Q-14 -21 -5 -15" stroke="${pelo}" stroke-width="4.6" fill="none" stroke-linecap="round"/>`);
  p.push(`<path d="M5 -15 Q14 -21 23 -13" stroke="${pelo}" stroke-width="4.6" fill="none" stroke-linecap="round"/>`);
  // Ojos verdeazulados con raya
  for (const s of [-1, 1]) {
    const cx = s * 13;
    p.push(`<ellipse cx="${cx}" cy="-3" rx="6.6" ry="4.2" fill="#fff"/>`);
    p.push(`<circle cx="${cx}" cy="-3" r="3.5" fill="${ojo}"/><circle cx="${cx}" cy="-3" r="1.6" fill="${pelo}"/><circle cx="${cx + 1.2}" cy="-4.2" r="0.9" fill="#fff"/>`);
    p.push(`<path d="M${cx - 6.8} -4 Q${cx} -9.5 ${cx + 6.8} -4 L${cx + s * 9.5} -6.5" stroke="${pelo}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
  }
  // Nariz, colorete y sonrisa suave con los labios cerrados
  p.push(`<path d="M1 3 Q-2 11 2 14" stroke="${sombra}" stroke-width="2" fill="none" stroke-linecap="round"/>`);
  p.push(`<circle cx="-20" cy="12" r="6" fill="#F4A0A0" opacity=".45"/><circle cx="20" cy="12" r="6" fill="#F4A0A0" opacity=".45"/>`);
  p.push(`<path d="M-11 20 Q0 24 12 18 Q2 30 -11 20Z" fill="#D98E8E"/>`);
  return p.join("");
}

// La clase vista desde el fondo, de cerca: la pizarra, la profe a su lado y dos filas de chicos y chicas
// de espaldas, cada uno con su pupitre. Todo en proporción: la profe, un poco más lejos, se ve algo más
// pequeña que los alumnos de la fila de atrás. Va en el centro de la página, entre las ramas de laurel.
const AW = 1200, AH = 500;
function aula() {
  const p = [];
  // Pizarra
  p.push(`<rect x="530" y="50" width="320" height="160" rx="10" fill="#D9B98C"/><rect x="542" y="62" width="296" height="136" rx="4" fill="#4E7D6B"/>`);
  p.push(`<rect x="522" y="206" width="336" height="10" rx="4" fill="#C49F70"/><rect x="580" y="201" width="24" height="6" rx="2" fill="#F4F1E8"/><rect x="614" y="201" width="16" height="6" rx="2" fill="#FBE38C"/>`);
  p.push(`<path transform="translate(${n(690 - LETRAS["Lesson plan"].ancho / 2)} 146)" fill="#F4F1E8" d="${LETRAS["Lesson plan"].d}"/>`);
  // La profe, a la izquierda de la pizarra, señalándola. Si está profe.png (hecha con IA a partir de su foto), se usa esa.
  const foto = require("path").join(__dirname, "profe.png");
  p.push(fs.existsSync(foto)
    ? `<image x="392" y="19" width="160" height="211" href="data:image/png;base64,${fs.readFileSync(foto).toString("base64")}"/>`
    : `<g transform="translate(459 98) scale(0.55)">${profe()}</g>`);
  // Su mesa, con dos libros
  p.push(`<rect x="352" y="217" width="161" height="68" fill="#C49F70"/><rect x="340" y="205" width="185" height="12" rx="3" fill="#D9B98C"/>`);
  p.push(`<rect x="350" y="195" width="50" height="10" rx="2" fill="#FDBB86"/><rect x="354" y="186" width="44" height="9" rx="2" fill="#B9E4C2"/>`);
  // Chicos y chicas en sus pupitres, todos juntos: fila de atrás (más lejos) y fila de delante.
  // Cada uno: x, peinado y el número de su color de piel, de pelo y de camiseta en las paletas de arriba.
  const atras = [
    [100, "corto", 4, 1, 2], [265, "coleta", 0, 3, 3], [430, "rizos", 5, 1, 5], [595, "larga", 1, 2, 1],
    [760, "pincho", 2, 0, 4], [925, "mono", 3, 4, 0], [1090, "rizos", 4, 5, 6],
  ];
  const delante = [[150, "larga", 2, 5, 0], [378, "pincho", 0, 2, 2], [605, "trenzas", 5, 1, 3], [832, "corto", 1, 3, 1], [1060, "coleta", 3, 0, 4]];
  for (const [x, ...a] of atras) p.push(alumno(x, 455, 1.4, a));
  for (const [x, ...a] of delante) p.push(alumno(x, 590, 1.9, a));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${AW} ${AH}" width="${AW}" height="${AH}">${p.join("")}</svg>\n`;
}

// Rama de laurel: tallo curvo de P0 (base) a P2 (punta), con hojas alternas que miran hacia la punta.
// curva: cuánto se dobla cada hoja hacia la punta; paso: distancia entre hojas; merma: cuánto encogen al llegar a la punta
function laurel(P0, P1, P2, largo, { curva = 0, paso = 0.085, merma = 0 } = {}) {
  const p = [];
  const punto = (t) => [0, 1].map((k) => (1 - t) ** 2 * P0[k] + 2 * (1 - t) * t * P1[k] + t * t * P2[k]);
  const tangente = (t) => [0, 1].map((k) => 2 * (1 - t) * (P1[k] - P0[k]) + 2 * t * (P2[k] - P1[k]));
  const hoja = (x, y, ang, color) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)})"><path d="M0 0 Q${n(largo * 0.48)} ${n(-largo * 0.32)} ${largo} 0 Q${n(largo * 0.48)} ${n(largo * 0.32)} 0 0Z" fill="${color}"/><path d="M3 0 H${n(largo * 0.85)}" stroke="#5E9A6E" stroke-width="1.8" opacity=".5"/></g>`;
  const hojaCurva = (x, y, ang, color, L, k) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)})"><path d="M0 0 Q${n(L * 0.45)} ${n(-L * 0.36 - k * 0.7)} ${n(L)} ${n(k)} Q${n(L * 0.5)} ${n(L * 0.36 - k * 0.7)} 0 0Z" fill="${color}"/><path d="M3 0 Q${n(L * 0.48)} ${n(-k * 0.6)} ${n(L * 0.86)} ${n(k * 0.62)}" stroke="#5E9A6E" stroke-width="1.8" fill="none" opacity=".5"/></g>`;
  p.push(`<path d="M${P0} Q${P1} ${P2}" stroke="#6E9F6A" stroke-width="6" fill="none" stroke-linecap="round"/>`);
  let lado = 1;
  for (let t = 0.1; t < 0.97; t += curva ? (paso * 1000) / Math.hypot(...tangente(t)) : paso) { // con curva, separadas por igual a lo largo del tallo
    const [x, y] = punto(t), [dx, dy] = tangente(t);
    const ang = (Math.atan2(dy, dx) * 180) / Math.PI + lado * 46, color = lado > 0 ? "#8CCB9B" : "#74B886", L = largo * (1 - merma * t);
    p.push(curva ? hojaCurva(x, y, ang + lado * 8, color, L, -lado * curva * L) : hoja(x, y, ang, color));
    lado = -lado;
  }
  const [dx, dy] = tangente(1);
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  p.push(curva ? hojaCurva(P2[0], P2[1], ang, "#8CCB9B", largo * (1 - merma), curva * largo * 0.5) : hoja(P2[0], P2[1], ang, "#8CCB9B"));
  return p.join("");
}

// Material escolar pequeño, cada pieza centrada en (0,0) y de unos 100 x 100
const OBJETOS = {
  lapiz: `<rect x="-38" y="-8" width="66" height="16" fill="#FBE38C"/><rect x="-38" y="-2" width="66" height="4" fill="#F2C94C" opacity=".6"/><rect x="-50" y="-8" width="10" height="16" rx="3" fill="#F4A0A0"/><rect x="-41" y="-8" width="4" height="16" fill="#C9C3D4"/><path d="M28 -8 L48 0 L28 8Z" fill="#F2D3A8"/><path d="M41 -3 L48 0 L41 3Z" fill="${TINTA}"/>`,
  libro: `<rect x="-36" y="-28" width="72" height="56" rx="5" fill="#F4A0A0"/><rect x="-36" y="-28" width="12" height="56" rx="4" fill="#E07F7F"/><rect x="28" y="-24" width="6" height="48" rx="2" fill="#FFFDF8"/><rect x="-12" y="-10" width="34" height="6" rx="3" fill="#FFFDF8" opacity=".8"/>`,
  regla: `<rect x="-50" y="-11" width="100" height="22" rx="3" fill="#FDBB86"/>${[-40, -30, -20, -10, 0, 10, 20, 30, 40].map((x, i) => `<rect x="${x}" y="-11" width="2" height="${i % 2 ? 6 : 10}" fill="${TINTA}" opacity=".45"/>`).join("")}`,
  goma: `<rect x="-26" y="-14" width="52" height="28" rx="6" fill="#F4A0A0"/><rect x="2" y="-14" width="24" height="28" rx="6" fill="#9FC8E8"/><rect x="2" y="-14" width="6" height="28" fill="#9FC8E8"/>`,
  hoja: `<rect x="-30" y="-38" width="60" height="76" rx="4" fill="#fff"/>${[-12, -2, 8, 18, 28].map((y) => `<rect x="-20" y="${y}" width="40" height="3" rx="1.5" fill="#D5CBE5"/>`).join("")}<path transform="translate(2 -18)" fill="#E0605F" d="${LETRAS["A+"].d}"/>`,
  globo: `<path d="M-30 -4 A32 32 0 0 0 30 12" stroke="#C49F70" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="-3" y="28" width="6" height="14" fill="#C49F70"/><rect x="-20" y="40" width="40" height="9" rx="4" fill="#B7A3DC"/><circle cx="0" cy="-4" r="30" fill="#A9D8E6"/><path d="M-16 -20 q8 -8 17 -3 q4 6 -2 10 q-6 2 -3 9 q-6 4 -11 -2 q-5 -7 -1 -14z" fill="#9ED3A8"/><path d="M8 -2 q9 -3 14 3 q1 9 -7 13 q-7 2 -9 -4 q-3 -8 2 -12z" fill="#9ED3A8"/>`,
  bote: `<g transform="rotate(-12 -8 -10)"><rect x="-14" y="-44" width="9" height="40" fill="#FBE38C"/><rect x="-14" y="-50" width="9" height="7" rx="2" fill="#F4A0A0"/></g><rect x="-3" y="-48" width="9" height="44" fill="#B9E4C2"/><g transform="rotate(14 12 -10)"><rect x="12" y="-40" width="5" height="38" rx="2" fill="#B5582E"/><path d="M11 -40 Q14.5 -56 18 -40Z" fill="#FDBB86"/></g><rect x="-26" y="-10" width="52" height="48" rx="8" fill="#9F8CC4"/><rect x="-29" y="-14" width="58" height="9" rx="4.5" fill="#B7A3DC"/>`,
  tijeras: `<circle cx="-30" cy="-12" r="11" fill="none" stroke="#F4A0A0" stroke-width="7"/><circle cx="-30" cy="14" r="11" fill="none" stroke="#F4A0A0" stroke-width="7"/><path d="M-20 -8 L42 10 L-18 4Z" fill="#C9C3D4"/><path d="M-20 10 L42 -8 L-18 -2Z" fill="#B3ABC2"/><circle cx="2" cy="1" r="3" fill="${TINTA}"/>`,
  clip: `<path d="M-6 -36 v56 a12 12 0 0 0 24 0 v-50 a7 7 0 0 0 -14 0 v44" stroke="#A59CB5" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  estrella: `<path d="M0 -30 L9 -10 L31 -8 L14 7 L19 29 L0 18 L-19 29 L-14 7 L-31 -8 L-9 -10Z" fill="#FBE38C" stroke="#F2C94C" stroke-width="3" stroke-linejoin="round"/>`,
  cuaderno: `<rect x="-30" y="-36" width="60" height="74" rx="5" fill="#B9E4C2"/><rect x="-18" y="-14" width="36" height="16" rx="3" fill="#FFFDF8"/>${[-22, -10, 2, 14].map((x) => `<rect x="${x}" y="-42" width="5" height="12" rx="2.5" fill="#A59CB5"/>`).join("")}`,
  cubo: `<rect x="-28" y="-28" width="56" height="56" rx="8" fill="#FDBB86"/><rect x="-21" y="-21" width="42" height="42" rx="5" fill="none" stroke="#FFFDF8" stroke-width="3"/><path transform="translate(${n(-LETRAS.A.ancho / 2)} 13)" fill="${TINTA}" d="${LETRAS.A.d}"/>`,
  pincel: `<rect x="-46" y="-5" width="58" height="10" rx="5" fill="#B5582E"/><rect x="10" y="-7" width="14" height="14" fill="#C9C3D4"/><path d="M24 -7 Q46 -6 50 0 Q46 6 24 7Z" fill="#9FC8E8"/>`,
  cera: `<rect x="-34" y="-9" width="56" height="18" rx="3" fill="#B7A3DC"/><rect x="-22" y="-9" width="6" height="18" fill="#9F8CC4"/><rect x="4" y="-9" width="6" height="18" fill="#9F8CC4"/><path d="M22 -9 L40 -3 L40 3 L22 9Z" fill="#B7A3DC"/>`,
  calculadora: `<rect x="-24" y="-34" width="48" height="68" rx="7" fill="#9F8CC4"/><rect x="-17" y="-27" width="34" height="14" rx="3" fill="#E6F2E0"/>${[0, 1, 2].flatMap((c) => [0, 1, 2].map((f) => `<rect x="${-17 + c * 12}" y="${-6 + f * 12}" width="9" height="9" rx="2" fill="#FFFDF8"/>`)).join("")}`,
};

// Números aleatorios repetibles, para que cada vez salga el mismo dibujo
function azar(semilla) {
  return () => {
    semilla = (semilla + 0x6d2b79f5) | 0;
    let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Columna de un lado: la rama de laurel abajo, apuntando hacia fuera, y el material saliendo de ella hasta arriba,
// cada vez más pequeño y colocado a lo loco
const W = 300, H = 780;
// ancho < W da la versión estrecha del móvil: todo más pequeño en la misma proporción (con ancho = W sale igual que siempre)
function lado(semilla, izquierda, extra = 0, ancho = W, esc = Math.sqrt(ancho / W)) {
  const r = azar(semilla);
  const f = ancho / W;
  const x = (v) => (izquierda ? v : ancho - v);
  const p = [laurel([x(250 * f), 765], [x(150 * f), 735], [x(28 * f), 560], 64 * esc)];
  const nombres = Object.keys(OBJETOS).sort(() => r() - 0.5);
  const puestos = [];
  const total = 16;
  for (let k = 0; k < total; k++) {
    const avance = k / (total - 1);
    const s = (0.95 - 0.5 * avance) * esc;
    for (let intento = 0; intento < 60; intento++) {
      const cx = 46 * s + r() * (ancho - 92 * s);
      const cy = 600 - avance * 560 + (r() - 0.5) * 50;
      if (cy - 46 * s < 4 || puestos.every((o) => Math.hypot(o.cx - cx, o.cy - cy) > 44 * (o.s + s))) {
        puestos.push({ cx, cy, s, giro: (r() - 0.5) * 80, tipo: nombres[k % nombres.length] });
        break;
      }
    }
  }
  // Relleno: cada pieza extra va al sitio más alejado de todo lo que ya hay (de 200 al azar), por encima del laurel
  for (let k = 0; k < extra; k++) {
    let mejor = null;
    for (let intento = 0; intento < 200; intento++) {
      const cy = 30 + r() * 530;
      const s = (0.95 - 0.5 * Math.min(1, Math.max(0, (600 - cy) / 560))) * esc;
      const cx = 46 * s + r() * (ancho - 92 * s);
      const hueco = Math.min(...puestos.map((o) => Math.hypot(o.cx - cx, o.cy - cy) / (o.s + s)));
      if (!mejor || hueco > mejor.hueco) mejor = { cx, cy, s, hueco };
    }
    puestos.push({ ...mejor, giro: (r() - 0.5) * 80, tipo: nombres[(total + k) % nombres.length] });
  }
  // Los objetos se repiten (hay más piezas que tipos), pero nunca cerca: si una pieza tiene otra igual a menos de
  // SEPARACION, pasa a ser del tipo cuya pieza igual más cercana quede más lejos (sin pasar de dos de cada)
  const SEPARACION = 0.32 * H;
  const lejania = (o, tipo, hechos) => Math.min(Infinity, ...hechos.filter((h) => h.tipo === tipo).map((h) => Math.hypot(h.cx - o.cx, h.cy - o.cy)));
  const hechos = [];
  for (const o of puestos) {
    if (lejania(o, o.tipo, hechos) < SEPARACION) {
      const libres = nombres.filter((t) => hechos.filter((h) => h.tipo === t).length < 2);
      o.tipo = libres.reduce((a, b) => (lejania(o, b, hechos) > lejania(o, a, hechos) ? b : a));
    }
    hechos.push(o);
    p.push(`<g transform="translate(${n(o.cx)} ${n(o.cy)}) rotate(${n(o.giro)}) scale(${n(o.s)})">${OBJETOS[o.tipo]}</g>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${ancho} ${H}" width="${ancho}" height="${H}">${p.join("")}</svg>\n`;
}

fs.writeFileSync(dir + "/aula.svg", aula());
fs.writeFileSync(dir + "/lado-izq.svg", lado(7, true, 7));
fs.writeFileSync(dir + "/lado-der.svg", lado(23, false, 7));
fs.writeFileSync(dir + "/lado-izq-movil.svg", lado(7, true, 4, 110, 0.72));
fs.writeFileSync(dir + "/lado-der-movil.svg", lado(23, false, 4, 110, 0.72));
// Rama para la portada del PDF de C1: más curva y alta, sin material escolar (la del otro lado es la misma en espejo)
fs.writeFileSync(dir + "/laurel.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-22 310 350 650" width="350" height="650">${laurel([280, 905], [-60, 810], [85, 400], 104, { curva: 0.3, paso: 0.05, merma: 0.3 })}</svg>\n`);
console.log("ok");
