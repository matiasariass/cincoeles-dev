// ===================== DATOS DEL JUEGO =====================
// Todo el contenido es propio del proyecto. Las velocidades y radios del pedido están en píxeles de pantalla 1920;
// el juego dibuja a 480 de ancho, así que se dividen por 4 (PX).
const PX = 0.25;
const W = 480, H = 270, TOP = 14, BOT = 232;

const DIFF = {
  // base = vida de la barricada (solo / coop) · speed = velocidad de los zombis · spawn = amenaza (cantidad) · spec = peso de los especiales · reload = tiempo de recarga
  'PRINCIPIANTE': {hpScale:.12, base:100, baseCoop:125, speed:.9,  spawn:.89,  spec:.7,  reload:1,   jam:.6, hp:1, jamWin:.62}, // menos de 45 PPM: atascos fáciles (ventana más ancha)
  'INTERMEDIO':   {hpScale:.45, base:75,  baseCoop:100, speed:1.05, spawn:1.15, spec:1.15, reload:.75, jam:1,  hp:1, jamWin:.4},
  'EXPERTO':      {hpScale:.9, base:50,  baseCoop:75,  speed:1.2, spawn:1.65, spec:1.27, reload:.5,  jam:1,  hp:1, jamWin:.34} // más amigable: menos zombis juntos
};

// ---------- Armas ----------
const WEAPONS = {
  pistola:  {name:'PISTOLA',  mode:'letter', shots:1, dmg:1.75, minW:5, maxW:7,  reload:.91, jam:.34, mag:2, pierce:1},
  subfusil: {name:'SUBFUSIL', mode:'letter', shots:2, dmg:.75,  minW:7, maxW:11, reload:1.95, jam:.40, mag:5, pierce:1},
  escopeta: {name:'ESCOPETA', mode:'word', pellets:[3,5], dmg:1.5, minW:3, maxW:5, reload:.78, jam:.41, mag:3, pierce:1, spread:28, splash:{dmg:2, r:34*PX}},
  bmg:      {name:'BMG',      mode:'letter', shots:1, dmg:2.6,  minW:5, maxW:7,  reload:2,   jam:.34, mag:2, pierce:2}
};

// ---------- Personajes ----------
const CHARS = [
  {id:'rober', name:'ROBER', tag:'Pulso firme y artillería pesada.', weapon:'pistola',
   passive:'MANOS FIRMES', passiveTxt:'Tres palabras limpias seguidas cargan el próximo cargador: un disparo de cada dos palabras pega el doble y atraviesa dos objetivos. Un error quita una carga.',
   active:'COHETE', activeTxt:'Un cohete que abre un agujero en la multitud. También hiere a los jefes.', charge:1},
  {id:'sydney', name:'SYDNEY', tag:'Pistolas dobles, rápidas y agresivas.', weapon:'pistola',
   passive:'DESENFUNDE RÁPIDO', passiveTxt:'La primera letra después de cada recarga dispara un tiro de más.',
   active:'DOBLES', activeTxt:'Durante unos segundos, cada letra correcta dispara además tres tiros a otros objetivos.', charge:1},
  {id:'bombero', name:'BOMBERO', tag:'Defensor del muro con escopeta.', weapon:'escopeta',
   passive:'ANIMADOR DE MASAS', passiveTxt:'Sus perdigones pegan más fuerte de cerca. Cada 5 zombis matados se carga: el próximo tiro hace que cada perdigón estalle alrededor de lo que golpea.',
   active:'CAÑONES', activeTxt:'Durante un rato, cada palabra dispara los dos cañones, empuja a la multitud y recarga el doble de rápido.', charge:1},
  {id:'guerrillero', name:'EL GUERRILLERO', tag:'Fuego de supresión sostenido.', weapon:'subfusil',
   passive:'GATILLO FÁCIL', passiveTxt:'Cada 8 letras correctas sale una ráfaga gratis de 3 balas. Un error reinicia la cuenta.',
   active:'GRANADAS', activeTxt:'Tres granadas que aturden todo lo que hay donde caen. Se carga más despacio que las demás.', charge:.8},
  {id:'doc', name:'EL DOC', tag:'Cazador de especiales y negación de área.', weapon:'bmg',
   passive:'ANÁLISIS CLÍNICO', passiveTxt:'Cada bala atraviesa al primer objetivo y golpea al de atrás con la mitad del daño.',
   active:'ESTERILIZAR', activeTxt:'Un rociado esterilizante que quema una parte de la multitud durante unos segundos. Se carga un poco más despacio.', charge:.85}
];

// ---------- Zombis (ordenados de fácil a difícil). vida: oleada 1 → oleada 50 ----------
const ZOMBIES = [
  {id:'caminante',   name:'CAMINANTE',        hp:[2,18],   spd:55,   first:1,  dmg:4,  pesos:1,  sz:1,    w:10},
  {id:'bombero',     name:'BOMBERO',          hp:[3,26],   spd:52,   first:1,  dmg:5,  pesos:2,  sz:1.05, w:7, desc:'Equipo antidisturbios: aguanta un disparo más y araña más fuerte.'},
  {id:'corredor',    name:'CORREDOR',         hp:[1,9],    spd:120,  first:2,  dmg:3,  pesos:2,  sz:.95,  w:6, desc:'Rápido y frágil.'},
  {id:'griton',      name:'GRITÓN',           hp:[4,35],   spd:70,   first:3,  dmg:6,  pesos:3,  sz:1,    w:3, desc:'Grita cada pocos segundos y acelera a los de alrededor.'},
  {id:'cuarentena',  name:'CUARENTENA',       hp:[6,53],   spd:60,   first:2,  dmg:8,  pesos:4,  sz:1.05, w:3, desc:'Explota al morir. En el muro te explota a vos.'},
  {id:'tanque',      name:'TANQUE',           hp:[14,124], spd:34,   first:5,  dmg:15, pesos:6,  sz:1.6,  w:2, desc:'Lento, enorme y duro.'},
  {id:'lider',       name:'LÍDER',            hp:[12,106], spd:42,   first:7,  dmg:9,  pesos:6,  sz:1.35, w:2, desc:'Cuerpo hinchado lleno de crías. Al morir salen corredores pequeños.'},
  {id:'pequeno',     name:'CORREDOR PEQUEÑO', hp:[1,9],    spd:132,  first:7,  dmg:2,  pesos:1,  sz:.65,  w:2, desc:'Diminutos y rápidos.'},
  {id:'escupidor',   name:'ESCUPIDOR',        hp:[9,79],   spd:46,   first:12, dmg:6,  pesos:7,  sz:1.05, w:2, desc:'Se planta cerca de donde aparece y escupe ácido a la barricada. Antes de cada escupida le cae una letra en un cuadro rojizo: TAB o ESPACIO y acertala para matarlo en el acto.'},
  {id:'escudo',      name:'PESADO CON ESCUDO',hp:[14,124], spd:32.3, first:5,  dmg:15, pesos:7,  sz:1.3,  w:1.6, desc:'Ninguna bala pasa hasta que cae el escudo.'},
  {id:'curador',     name:'CURADOR',          hp:[14,124], spd:38,   first:25, dmg:7,  pesos:9,  sz:1.1,  w:1.2, desc:'Al pasar por encima de un cadáver lo vuelve a poner de pie (cada 1,5 s en Principiante, 1 s en Intermedio y 0,5 s en Experto).'},
  {id:'entrometido', name:'ENTROMETIDO',      hp:[8,71],   spd:58,   first:20, dmg:6,  pesos:8,  sz:1,    w:1.3, desc:'Te roba una letra y te llena la pantalla de estática.'},
  {id:'pastor',      name:'PASTOR',           hp:[22,194], spd:30,   first:30, dmg:8,  pesos:10, sz:1.25, w:1, desc:'Agrupa a la horda en un nudo que recibe la mitad del daño.'},
  {id:'plaga',       name:'PLAGA',            hp:[26,239], spd:82,   first:9,  dmg:12, pesos:12, sz:1.45, w:.8, desc:'Rápida y dura; endurece a los de alrededor (el círculo rojo marca su alcance).'}
];
const ZBY = Object.fromEntries(ZOMBIES.map(z => [z.id, z]));
const zHp = (z, wave) => z.hp[0] + (z.hp[1]-z.hp[0]) * (Math.min(50, Math.max(1, wave)) - 1) / 49;

// ---------- Jefes (nombres nuevos; estadísticas y mecánicas del pedido, valores de un jugador) ----------
const BOSSES = {
  10:{id:'topadora', name:'LA TOPADORA', sub:'ariete blindado', hp:465,  spd:38, dmg:8, heavy:12,
      how:'Con sus 6 placas recibe 99% menos daño; cada placa que le arrancás lo deja más expuesto. Cuando carga la embestida: TAB y acertá la letra que cae en cada placa.'},
  20:{id:'sirena',   name:'LA SIRENA',   sub:'interferencia',   hp:900,  spd:58, dmg:0,
      how:'Recibe 80% menos daño y llama a la horda cada 6 s si limpiaste la anterior. Cuando se le hincha la garganta: TAB y escribí la palabra; queda vulnerable hasta el próximo aviso.'},
  30:{id:'ciruja',   name:'EL CIRUJA',   sub:'carroñero',       hp:465,  spd:46, dmg:0, burn:22,
      how:'El fuego le hace todo el daño; todo lo demás le pega 75% menos. Cuando levanta la carga, TAB y escribí QUEMAR una y otra vez. Cada 5 s rompe la bolsa si de la tanda anterior quedan 2 zombis o menos, y cada bolsa trae zombis más duros, rápidos y con mecánicas. Dos errores en una palabra también la rompen.'},
  40:{id:'quimico',  name:'EL QUÍMICO',  sub:'contaminación',   hp:1466, spd:46, dmg:14,
      how:'El primer chorro siempre llega. Después cada palabra lo empuja un poco hacia atrás. TAB y una tecla evaporan un charco.'},
  50:{id:'fiscal',   name:'EL FISCAL',   sub:'el interrogatorio',hp:2400, spd:40, dmg:4,
      how:'Te levanta cargos: TAB y escribí el cargo sin errores antes de que se acabe el tiempo. Un error o no llegar y embiste la barricada: llama 8 zombis, y 6 más con cada golpe.'}
};
const SIRENA_WORDS = ['SILENCIO','APAGÁ','CALLATE','SEÑAL','ANTENA','FRECUENCIA'];
const FISCAL_WORDS = ['ROBO','HURTO','ESTAFA','COIMA','FRAUDE','SOBORNO','CONTRABANDO','ALLANAMIENTO','PRÓFUGO','SUMARIO','INDAGATORIA','DETENIDO','ESPOSAS','PATRULLERO','COMISARÍA','DENUNCIA','EVIDENCIA','CÓMPLICE','COARTADA','TESTIGO','FIANZA','CONDENA','SECUESTRO','LAVADO','EXTORSIÓN','ASALTO','CALABOZO','EXPEDIENTE','PERITAJE','ARRESTO'];
const FISCAL_LINES = ['ABANDONÓ LA RADIO','DEJÓ ABIERTA LA PUERTA','NO VOLVIÓ POR EL PIBE','ESCONDIÓ LA COMIDA','SE QUEDÓ DORMIDO','MINTIÓ EN LA ESTACIÓN'];

// ---------- Mejoras (cartas) por rareza ----------
const RARITY = {
  comun:{name:'COMÚN', col:'#9aa4b0', w:55, sell:20}, poco:{name:'POCO COMÚN', col:'#5fd06a', w:28, sell:35},
  raro:{name:'RARO', col:'#5aa9ff', w:14, sell:60}, legendario:{name:'LEGENDARIO', col:'#e8b33a', w:3, sell:120}
};
// cartas de mejora entre oleadas. cat: MOD (mod de arma) o MEJORA. risk: carta de riesgo (rareza en rojo). max: niveles (cuadraditos)
const AUGS = {
  // ---- MEJORAS ----
  alerta:{cat:'MEJORA', name:'ALERTA', short:'ALE', rar:'comun', max:1, sub:'El daño a la barricada carga la habilidad', desc:'Cuando la barricada recibe daño tu medidor de habilidad sube un 10%. Enfriamiento: 8 segundos entre cargas.'},
  ceniza:{cat:'MEJORA', name:'CENIZA', short:'CNZ', rar:'comun', max:3, sub:'Las bajas dejan fuego elemental en el suelo', desc:'Cada pocas bajas arrojás una brasa sobre el cuerpo y dejás una pequeña zona ardiendo. Prende fuego a todo lo que la atraviesa.'},
  destajo:{cat:'MEJORA', name:'DESTAJO', short:'DST', rar:'comun', max:3, sub:'La horda paga por cuerpo', desc:'Cada pocas bajas dan 1 peso extra. Nunca cambia cómo se pelea una oleada: una larga solo vale más en el banco.'},
  llamarada:{cat:'MEJORA', name:'LLAMARADA', short:'LLM', rar:'poco', max:3, sub:'Los enemigos en llamas revientan y propagan el fuego elemental', desc:'Lo que muere ardiendo revienta y prende a sus vecinos. Un estallido cada 1.2 s como mucho, para que no se encadene solo. Sin otra fuente de fuego no hace nada.'},
  remiendo:{cat:'MEJORA', name:'REMIENDO', short:'RMD', rar:'poco', max:3, sub:'Una racha de palabras perfectas repara la barricada', desc:'Una racha ininterrumpida de palabras perfectas repara 3 de vida de la barricada. Un error rompe la racha. Sin límite por oleada. Pila 1: cada 10 palabras. Pila 2: cada 8. Pila 3: cada 6.'},
  reserva:{cat:'MEJORA', name:'RESERVA', short:'RSV', rar:'poco', max:2, sub:'La habilidad llena añade daño de arma', desc:'Mientras tu habilidad esté llena sube tu daño de arma. Pila 1: más 10%. Pila 2: más 20%.'},
  taller:{cat:'MEJORA', name:'TALLER', short:'TLR', rar:'comun', max:3, sub:'Lo que colocás golpea más fuerte y dura más', desc:'Afecta a todo objeto colocado: alambre, trampa de descarga, mina, trampa molotov, barril de pólvora, sacos terreros, señuelo y las cuatro torretas. Solo lo que coloques después: lo que ya está en el suelo no cambia. No afecta a tu arma ni a tu habilidad.'},
  tormenta:{cat:'MEJORA', name:'TORMENTA', short:'TRM', rar:'raro', max:3, sub:'No podés controlar el tiempo, pero con suerte la tormenta te ayudará', desc:'Golpea automáticamente a un zombi por 10 de daño y hace hasta 6 de daño en 84 px.'},
  trofeo:{cat:'MEJORA', name:'TROFEO', short:'TRF', rar:'comun', max:3, sub:'Las bajas a la cabeza cargan tu activa un 5% por pila', desc:'Una baja confirmada a la cabeza carga tu habilidad activa.'},
  // ---- MODS DE ARMA ----
  arco:{cat:'MOD', name:'ARCO', short:'ARC', rar:'poco', max:3, sub:'Un arco de rayo elemental cada pocas consonantes', desc:'Cada pocas consonantes tu disparo lanza un arco corto más allá de su objetivo. Cada arco hace 45% de tu daño.'},
  borrar:{cat:'MOD', name:'BORRAR', short:'BRR', rar:'comun', max:1, sub:'El primer error nunca atasca; el resto golpea más flojo', desc:'El primer error en una palabra nunca atasca el arma. Cada letra posterior en esa palabra hace un 20% menos de daño.'},
  cadaver:{cat:'MOD', name:'CADÁVER', short:'CDV', rar:'poco', max:3, sub:'Cada 10 bajas deja una trampa de cadáver explosiva', desc:'Algunas muertes dejan un cadáver que detona en el montón y se lleva a los vecinos. Pila 1: cada 10 bajas. Pila 2: cada 8. Pila 3: cada 6.'},
  carroneo:{cat:'MOD', name:'CARROÑEO', short:'CRÑ', rar:'comun', max:1, sub:'Cada 20 bajas guardan una recarga más rápida', desc:'Cada 20 muertes guardás una carga. La siguiente recarga es un 25% más rápida. Solo una carga a la vez.'},
  cazador:{cat:'MOD', name:'CAZADOR', short:'CZD', rar:'comun', max:7, sub:'Más 10% de prob. de tiro a la cabeza', desc:'Suma 10 puntos porcentuales a la probabilidad de tiro a la cabeza. Tope de 75%.'},
  chispas:{cat:'MOD', name:'CHISPAS', short:'CHS', rar:'raro', max:2, sub:'La letra de poder prende el frente con fuego elemental', desc:'Añade su propia letra de poder, separada de Brasa. Escribirla lanza balas ardientes a los enemigos delanteros y los prende.'},
  congelar:{cat:'MOD', name:'CONGELAR', short:'CGL', rar:'raro', max:3, sub:'Las palabras limpias congelan el frente con frío elemental', desc:'Cada 3ª palabra perfecta congela en seco a los enemigos delanteros. Siguen enfriados tras descongelarse.'},
  criba:{cat:'MOD', name:'CRIBA', short:'CRB', rar:'comun', max:3, sub:'Más 25% de daño contra especiales por nivel', desc:'Solo tus disparos. Afecta a todo especial: tanque, gritón, cuarentena, líder, escupidor, pesado con escudo, curador, entrometido, pastor y plaga. No afecta a caminantes, bomberos, corredores ni corredores pequeños. No afecta a un jefe.'},
  eco:{cat:'MOD', name:'ECO', short:'ECO', rar:'poco', max:1, sub:'Algunas palabras repiten una vocal para cargar la habilidad', desc:'La mitad de las veces una palabra nueva repite una de sus vocales. Escribir esa vocal extra da un 5% de carga de habilidad.'},
  enfocado:{cat:'MOD', name:'ENFOCADO', short:'ENF', rar:'comun', max:1, sub:'Los tiros a la cabeza hacen 20% más de daño', desc:'Suma 20 puntos porcentuales al daño a la cabeza. Los tiros a la cabeza base hacen 200% de daño.'},
  engrasado:{cat:'MOD', name:'ENGRASADO', short:'ENG', rar:'comun', max:1, sub:'Recarga más rápido', desc:'El tiempo de recarga baja al 80%.'},
  escarcha:{cat:'MOD', name:'ESCARCHA', short:'ESC', rar:'poco', max:2, sub:'La letra de poder ralentiza el frente de la horda', desc:'La letra de poder ralentiza a los enemigos delanteros un 65%, nunca a lo que acaba de alcanzar tu disparo. Pila 1: 3 enemigos, 2 segundos. Pila 2: 5 enemigos, 3 segundos.'},
  exceso:{cat:'MOD', name:'EXCESO', short:'EXC', rar:'raro', max:3, sub:'El daño sobrante estalla donde cayeron', desc:'Cuando un golpe mata con daño de sobra, el resto estalla justo donde cayeron. Pila 1: impacto pequeño. Pilas 2 a 3: transferencia más amplia.'},
  fiel:{cat:'MOD', name:'FIEL', short:'FIE', rar:'raro', max:3, sub:'Las palabras perfectas acumulan daño; un error lo recorta', desc:'Nivel 1 da 0.6% por palabra perfecta hasta 35%. Nivel 2 da 1% hasta 60%. Nivel 3 es ilimitado al 1.5%. Un fallo reduce el bono a la mitad. El nivel 3 lo vacía.'},
  ganzua:{cat:'MOD', name:'GANZÚA', short:'GNZ', rar:'comun', max:3, sub:'Acertar una letra de comando te recarga', desc:'Se activa al acertar una letra de comando: el escudo de un pesado, la letra de un jefe, la letra robada de un entrometido o el comando de tu habilidad. Recarga un cargador entero al instante y da carga de habilidad.'},
  helada:{cat:'MOD', name:'HELADA', short:'HLD', rar:'comun', max:3, sub:'Frío elemental: tus disparos dañan más a los helados', desc:'Todo lo ralentizado o congelado recibe más daño de tus disparos. Se acumula con los disparos a la cabeza.'},
  hueco:{cat:'MOD', name:'HUECO', short:'HUE', rar:'comun', max:1, sub:'Más 20% de daño de bala', desc:'Añade 20% al daño del arma. Los bonos porcentuales se suman en vez de multiplicarse.'},
  largo:{cat:'MOD', name:'LARGO', short:'LRG', rar:'poco', max:2, sub:'Las palabras largas disparan una andanada perforante', desc:'Terminar una palabra larga (7 letras o más) dispara una descarga perforante en línea recta. Pila 1: 2 disparos. Pila 2: 3 disparos, y una de cada dos veces la siguiente palabra también sale larga.'},
  memoria:{cat:'MOD', name:'MEMORIA', short:'MEM', rar:'poco', max:3, sub:'Una palabra ya escrita dispara tiros extra', desc:'La primera vez una palabra no paga nada: se está aprendiendo. Después, terminarla dispara tiros extra al 75% de daño. Solo palabras de arma: las de comando y habilidad no se recuerdan. Una palabra fallada igual cuenta como aprendida.'},
  multitud:{cat:'MOD', name:'MULTITUD', short:'MLT', rar:'comun', max:3, sub:'Cuantos más hay en pantalla, más fuerte golpeás', desc:'Solo cuenta cuerpos que ves y podés disparar: lo que aún entra desde afuera no cuenta. Bono completo con 26 en pantalla; por debajo sube de forma gradual. Limpiar la pantalla lo apaga: es más fuerte cuando vas perdiendo. Solo tus disparos: no trampas, explosivos ni habilidades.'},
  perfecto:{cat:'MOD', name:'PERFECTO', short:'PRF', rar:'raro', max:3, sub:'Las palabras limpias lanzan misiles teledirigidos', desc:'Terminá una palabra sin errores para lanzar misiles teledirigidos contra la horda. Pila 1: 2 misiles. Pila 2: 3 misiles. Pila 3: los misiles estallan al impactar.'},
  pira:{cat:'MOD', name:'PIRA', short:'PIR', rar:'raro', max:3, sub:'El fuego elemental salta entre cuerpos apiñados', desc:'Cada 2ª palabra el fuego se propaga de lo que arde a los cuerpos cercanos. Necesita algo ardiendo desde donde propagarse.'},
  plazo:{cat:'MOD', name:'PLAZO', short:'PLZ', rar:'poco', max:1, sub:'Terminá una palabra rápido para un disparo extra', desc:'Terminá una palabra en 0.35 segundos por letra para un disparo extra. El límite de tiempo nunca baja de 1.5 segundos ni sube de 3 segundos.'},
  prevision:{cat:'MOD', name:'PREVISIÓN', short:'PRV', rar:'comun', max:1, sub:'Muestra la siguiente palabra de arma antes de necesitarla', desc:'Muestra la siguiente palabra de arma mientras la actual sigue cargada. No cambia qué palabras salen.'},
  pulido:{cat:'MOD', name:'PULIDO', short:'PUL', rar:'comun', max:1, sub:'Menos atascos', desc:'La probabilidad de encasquillamiento baja al 70%.'},
  rapido:{cat:'MOD', name:'RÁPIDO', short:'RPD', rar:'raro', max:3, sub:'Probabilidad de un disparo extra por letra', desc:'Cada nivel añade 25% de probabilidad de una bala gratis. Una tirada por letra correcta. 75% con 3 niveles.'},
  rebote:{cat:'MOD', name:'REBOTE', short:'RBT', rar:'poco', max:3, sub:'Algunos disparos rebotan hacia más enemigos', desc:'Un disparo activador rebota hacia otro objetivo vivo. El rebote hace 50% del daño en nivel 1, 75% en nivel 2 y 100% en nivel 3.'},
  recorte:{cat:'MOD', name:'RECORTE', short:'RCT', rar:'poco', risk:true, max:1, sub:'Algunas palabras pierden una letra y se saltan la recarga', desc:'La mitad de las veces una palabra nueva de más de 3 letras pierde una letra interior. Una palabra acortada hace un 15% menos de daño pero carga la siguiente al instante, sin recarga.'},
  recamara:{cat:'MOD', name:'RECÁMARA', short:'RCM', rar:'poco', max:2, sub:'El primer disparo tras recargar golpea fuerte', desc:'El nivel 1 hace que el primer disparo tras una recarga cause 2x de daño. El nivel 2 lo sube a 3x.'},
  rematar:{cat:'MOD', name:'REMATAR', short:'RMT', rar:'comun', max:2, sub:'La última letra golpea como una ejecución', desc:'La última letra de cada palabra golpea mucho más fuerte: un remate sobre lo que alcance. Pila 1: golpe pesado. Pila 2: aún más pesado.'},
  rezar:{cat:'MOD', name:'REZAR', short:'RZR', rar:'poco', max:2, sub:'Palabras más largas: mín y máx más 1', desc:'Cada nivel añade 1 letra a ambos extremos de la ventana de palabras. Nunca más de 12 letras.'},
  rociar:{cat:'MOD', name:'ROCIAR', short:'RCR', rar:'poco', max:2, sub:'Palabras más cortas: mín y máx menos 1', desc:'Cada nivel quita 1 letra a ambos extremos de la ventana de palabras. Nunca menos de 3 letras.'},
  taladro:{cat:'MOD', name:'TALADRO', short:'TLD', rar:'comun', max:3, sub:'Cada tercera consonante atraviesa', desc:'Las consonantes son las letras que no son A E I O U. Escribirlas acumula un disparo perforante. Pila 1: cada 3 consonantes. Pila 2: cada 2. Pila 3: cada consonante.'},
  tambor:{cat:'MOD', name:'TAMBOR', short:'TMB', rar:'poco', max:3, sub:'Una palabra más antes de cada recarga', desc:'Tu cargador guarda una palabra más por nivel. No cambia longitud de palabra, daño, velocidad de recarga ni atascos. Menos recargas también mejora cada carta que paga por cargador.'},
  tartamudeo:{cat:'MOD', name:'TARTAMUDEO', short:'TRT', rar:'poco', max:1, sub:'Algunas palabras repiten una consonante para un disparo extra', desc:'La mitad de las veces una palabra nueva repite una de sus consonantes. Escribir esa consonante extra dispara un tiro extra a mitad de daño. El disparo extra nunca activa otras mejoras.'},
  tempo:{cat:'MOD', name:'TEMPO', short:'TMP', rar:'comun', max:3, sub:'Cuanto más rápido escribís, más fuerte golpeás', desc:'Lee tu velocidad de escritura de los últimos 4 segundos. Bono completo a 70 PPM; más rápido no da más. Dejá de escribir y se desvanece en 4 segundos. Solo tus disparos: no trampas, explosivos ni habilidades.'},
  venganza:{cat:'MOD', name:'VENGANZA', short:'VNG', rar:'poco', max:3, sub:'Desatascar empuja a la horda', desc:'Un error puede atascar tu arma y obligarte a pulsar una letra para liberarla. Ahora eso lanza una onda de choque desde la barricada que daña y ralentiza la primera fila. Pilas 2 a 3: anillo más amplio y ralentización más larga.'},
  vocales:{cat:'MOD', name:'VOCALES', short:'VOC', rar:'comun', max:3, sub:'Las vocales contadas estallan en la multitud', desc:'Las vocales acumulan una explosión en la horda. Cada nivel pide una vocal más y devuelve una explosión mayor. Pila 1: cada 4 vocales. Nivel 2: cada 5ª vocal. Nivel 3: cada 6ª vocal.'},
  voltio:{cat:'MOD', name:'VOLTIO', short:'VLT', rar:'raro', max:3, sub:'La letra de poder encadena relámpagos', desc:'La letra de poder encadena un rayo por enemigos únicos con daño reducido. No puede activar otras mejoras.'},
  yesca:{cat:'MOD', name:'YESCA', short:'YSC', rar:'poco', max:3, sub:'Tus disparos incendian el frente con fuego elemental', desc:'Cada pocas letras correctas prenden fuego a los enemigos delanteros. No necesita fuego previo: esta es la carta que lo enciende.'},
  que:{cat:'MOD', name:'QUE', short:'QUÉ', rar:'raro', risk:true, max:1, sub:'Más 25% de daño; una letra por palabra se oculta con ?; se devela tras 3 errores', desc:'Añade 25% al daño del arma. Una letra no inicial de cada palabra de arma se muestra como signo de interrogación, incluso cuando llegás a ella. Si le errás 3 veces, se devela.'},
  // ---- nuevas del video ----
  estatica:{cat:'MEJORA', name:'ESTATICA', short:'EST', rar:'raro', max:3, sub:'Cada 4.ª palabra descarga rayo elemental y aturde el frente', desc:'Cada 4.ª palabra terminada aturde todo cerca del frente de la horda. Los niveles amplían y alargan el aturdimiento pero nunca lo adelantan.'},
  apertura:{cat:'MOD', name:'APERTURA', short:'APE', rar:'raro', max:2, sub:'El primer disparo de cada palabra golpea fuerte', desc:'El nivel 1 hace que el primer disparo de cada palabra cause 3x de daño. El nivel 2 lo sube a 4x.'},
  pesado:{cat:'MOD', name:'PESADO', short:'PES', rar:'raro', risk:true, max:1, sub:'Las palabras más largas golpean más. Las recargas tardan más', desc:'Cada letra de la palabra final por encima de 5 suma un 20% de daño para esa palabra. La recarga tarda un 10% más.'},
  replica:{cat:'MOD', name:'REPLICA', short:'RPL', rar:'legendario', max:1, sub:'Tus explosiones también ralentizan lo que alcanzan', desc:'Cada explosión real que causás también ralentiza lo que alcanza un 45% durante 2 segundos.'},
  conducto:{cat:'MOD', name:'CONDUCTO', short:'CND', rar:'legendario', max:1, sub:'Imbuye todas tus cartas de rayo elemental', desc:'Todo el daño de rayo sube y cada arco alcanza un cuerpo más por nivel. Una letra de poder Voltio también arquea una segunda vez. Activa la letra de poder Voltio por sí sola.'},
  incendio:{cat:'MOD', name:'INCENDIO', short:'INC', rar:'legendario', max:1, sub:'Imbuye todas tus cartas de fuego elemental', desc:'Cada quemadura que causás golpea más fuerte y dura más, sea cual sea su origen. Cada 4.ª palabra el cuerpo en llamas más cerca del muro prende 4 más.'},
  sobrecarga:{cat:'MEJORA', name:'SOBRECARGA', short:'SBR', rar:'poco', max:2, sub:'Usar tu habilidad acelera las recargas un rato', desc:'Usar tu habilidad acelera las recargas durante 5 segundos, incluso una ya en curso. Pila 1: 20% más rápido. Pila 2: 40% más rápido.'},
  brasa:{cat:'MOD', name:'BRASA', short:'BRS', rar:'poco', max:2, sub:'La letra de poder hace estallar a un enemigo de primera línea', desc:'La letra de poder hace estallar a un enemigo al azar cerca del frente de la horda. Pila 1: 3 de daño, radio 40. Pila 2: 5 de daño, radio 50.'},
  mecha:{cat:'MOD', name:'MECHA', short:'MCH', rar:'poco', max:3, sub:'Las palabras cortas vuelan la primera línea', desc:'Terminar una palabra corta (5 letras o menos) provoca una explosión al frente de la horda. Pila 1: explosión. Pilas 2 a 3: explosión mayor y una de cada dos que la siguiente palabra también sea corta.'},
  unico:{cat:'MOD', name:'ÚNICO', short:'UNI', rar:'raro', risk:true, max:3, sub:'Desatascar lanza misiles. Se atasca más a menudo', desc:'Desatascar el arma lanza misiles teledirigidos pero tu arma se encasquilla más a menudo. Pila 1: 2 misiles. Pila 2: 3 misiles, se atasca más. Pila 3: 5 misiles, se atasca aún más.'},
  bis:{cat:'SUPERVIVIENTE', who:'sydney', name:'BIS', short:'BIS', rar:'raro', max:2, sub:'El desenfunde rápido duplica más letras tras cada recarga', desc:'El desenfunde rápido copia las primeras letras de cada cargador nuevo. Acumulación 1: las 2 primeras letras. Acumulación 2: las 4 primeras. Un error sigue terminándolo al instante. Solo Sydney.'},
  rescate:{cat:'MEJORA', name:'RESCATE', short:'RSC', rar:'legendario', max:1, sub:'Una vez por partida un golpe mortal restaura la mitad de la vida máxima de la base', desc:'Una vez por partida, un golpe que destruiría la base la restaura al 50% de la vida máxima.'},
  aliado:{cat:'SUPERVIVIENTE', name:'ALIADO', short:'ALI', rar:'legendario', max:1, sub:'Un superviviente toma un puesto y dispara por su cuenta', desc:'Un superviviente ausente ocupa un puesto en la base y dispara su propia arma cada 2.2 segundos con daño base. No se acumula. Una por partida.'},
  salva:{cat:'SUPERVIVIENTE', who:'rober', name:'SALVA', short:'SLV', rar:'legendario', max:2, sub:'El lanzacohetes dispara más cohetes', desc:'Al lanzar tu COHETE salen más cohetes a los grupos más densos. Los cohetes extra hacen un 60% de daño y nunca activan otras mejoras. Acumulación 1: 2 cohetes en total. Acumulación 2: 3 cohetes en total. Solo Rober.'},
  duo:{cat:'SUPERVIVIENTE', who:'sydney', name:'DÚO', short:'DUO', rar:'legendario', max:2, sub:'Las palabras perfectas alargan DOBLES', desc:'Cada palabra perfecta mientras DOBLES está activo lo alarga, hasta un tope por uso. Acumulación 1: +0.15 s por palabra perfecta, tope +1.4 s. Acumulación 2: +0.25 s por palabra perfecta, tope +2.1 s. Solo Sydney.'},
  racimo:{cat:'SUPERVIVIENTE', who:'guerrillero', name:'RACIMO', short:'RCM', rar:'legendario', max:1, sub:'El aturdimiento de la granada dura más', desc:'Tus GRANADAS aturden a los zombis un 25% más: 2.5 s de base, 3.1 s con esta carta. No se acumula. Solo El Guerrillero.'},
  diana:{cat:'SUPERVIVIENTE', who:'rober', name:'DIANA', short:'DIA', rar:'legendario', max:2, sub:'Ojo de halcón golpea más fuerte y luego dispara en cada letra', desc:'Potencia MANOS FIRMES. Acumulación 1: en las palabras de precisión del cargador cargado, una de cada 2 letras pega x3 en vez de x2 (sigue atravesando 2 objetivos). Acumulación 2: todas esas letras pegan x3 y la precisión sale en todas las palabras del cargador cargado, no una de cada dos. Solo Rober.'},
  limite:{cat:'MOD', name:'LIMITE', short:'LIM', rar:'legendario', risk:true, max:1, sub:'Más 50% de daño. Cada atasco daña la base', desc:'Añade 50% al daño del arma. Cada encasquillamiento real cuesta 1 de vida a la barricada. Un primer error perdonado (por Borrar) no cuenta.'},
  permafrost:{cat:'MEJORA', name:'PERMAFROST', short:'PMF', rar:'legendario', max:1, sub:'Imbuye todas tus cartas de frío elemental', desc:'Congelar y Estática aturden un 40% más. Lo que muere enfriado se hace añicos y daña lo que tiene alrededor.'},
  toxico:{cat:'MEJORA', name:'TOXICO', short:'TOX', rar:'legendario', max:1, sub:'Los de cuarentena aparecen más y mueren más fuerte', desc:'Los zombis de cuarentena aparecen un 25% más a menudo. Matar a uno provoca una explosión de 8 de daño y radio 70. No encadena con otro de cuarentena. Uno por partida.'},
  calor:{cat:'SUPERVIVIENTE', who:'guerrillero', name:'CALOR', short:'CAL', rar:'legendario', max:2, sub:'El gatillo fácil lanza su ráfaga gratis antes', desc:'Acorta la racha de GATILLO FÁCIL; la ráfaga en sí no cambia y un error sigue reiniciando la cuenta. Acumulación 1: cada 6 letras correctas. Acumulación 2: cada 4. Solo El Guerrillero.'},
  bocajarro:{cat:'SUPERVIVIENTE', who:'bombero', name:'BOCAJARRO', short:'BOC', rar:'legendario', max:2, sub:'La banda cercana golpea más fuerte y llega más lejos', desc:'Potencia ANIMADOR DE MASAS: los perdigones que pegan de cerca hacen más daño y esa franja cercana se estira hacia el fondo. Acumulación 1: daño de cerca x1.25 y la franja llega al 35% del camino hasta el borde del mapa. Acumulación 2: x1.5 y hasta el 50%. Solo el Bombero.'},
  retorno:{cat:'SUPERVIVIENTE', who:'bombero', name:'RETORNO', short:'RET', rar:'legendario', max:1, sub:'CAÑONES dura más', desc:'Tu habilidad CAÑONES dura un 30% más: 8 s de base, 10.4 s con esta carta. No se acumula. Solo el Bombero.'},
  diseccion:{cat:'SUPERVIVIENTE', who:'doc', name:'DISECCIÓN', short:'DIS', rar:'raro', risk:true, max:2, sub:'Más objetivos alineados por disparo. Las recargas tardan más', desc:'Cada bala del BMG atraviesa más zombis en fila (cada uno recibe la mitad que el anterior). A cambio recargás más lento. Acumulación 1: 3 objetivos alineados, recarga +10%. Acumulación 2: 4 objetivos, recarga +20%. Solo El Doc.'},
  purga:{cat:'SUPERVIVIENTE', who:'doc', name:'PURGA', short:'PUR', rar:'legendario', max:1, sub:'El cono de esterilización llega más lejos y más ancho', desc:'El cono de ESTERILIZAR llega un 25% más lejos y es un 25% más ancho, así quema a más zombis de la multitud. No se acumula. Solo El Doc.'},
};
// mazo de cada personaje: todas las cartas generales (incluida ALIADO) más sus 2 exclusivas
const augOk = (id, ch) => !AUGS[id].who || AUGS[id].who === ch;


// ---- cartas de personaje: aparecen para todos, pero un poco más seguido para su dueño; con su dueño pegan más fuerte ----
Object.assign(AUGS, {
  pulso:{cat:'SUPERVIVIENTE', own:'rober', who:'rober', name:'PULSO', short:'PUL', rar:'comun', max:2, sub:'Las palabras perfectas seguidas afinan la puntería', desc:'Cada palabra perfecta seguida suma 5% de tiro a la cabeza. Tope: +15% (pila 1) o +25% (pila 2). Un error lo reinicia. Con Rober el tope sube 10% más.'},
  onda:{cat:'SUPERVIVIENTE', own:'rober', who:'rober', name:'ONDA EXPANSIVA', short:'OND', rar:'raro', max:2, sub:'Tus explosiones empujan a los que quedan en pie', desc:'Cada explosión que causás empuja hacia atrás a los zombis que no mata (los jefes no). Pila 1: empuje corto. Pila 2: empuje largo. Con Rober además los aturde medio segundo.'},
  artilleria:{cat:'SUPERVIVIENTE', own:'rober', who:'rober', name:'ARTILLERÍA', short:'ART', rar:'legendario', max:1, sub:'Las bajas llaman cohetes', desc:'Cada 20 bajas cae un cohete gratis sobre el grupo más denso. Con Rober, cada 12 bajas.'},
  cortina:{cat:'SUPERVIVIENTE', own:'sydney', who:'sydney', name:'CORTINA', short:'CRT', rar:'comun', max:1, sub:'El primer error de cada palabra no corta el combo', desc:'El primer error de cada palabra no te corta el combo. Con Sydney, mientras DOBLES está activo ningún error corta el combo.'},
  coreografia:{cat:'SUPERVIVIENTE', own:'sydney', who:'sydney', name:'COREOGRAFÍA', short:'COR', rar:'raro', max:2, sub:'Las rachas de letras disparan a los especiales', desc:'Cada 12 letras correctas seguidas (pila 2: cada 9) sale un tiro gratis al especial más cercano, o al de adelante si no hay. Con Sydney, 3 letras menos.'},
  zurda:{cat:'SUPERVIVIENTE', own:'sydney', who:'sydney', name:'ZURDA Y DIESTRA', short:'ZYD', rar:'legendario', max:1, sub:'Cada palabra perfecta dispara a otro blanco', desc:'Cada palabra perfecta dispara un tiro extra a un segundo zombi distinto del que estás apuntando. Con Sydney, dos tiros a dos zombis distintos.'},
  manguera:{cat:'SUPERVIVIENTE', own:'bombero', who:'bombero', name:'MANGUERA', short:'MNG', rar:'comun', max:2, sub:'Cada 2 tiros, el impacto empuja', desc:'Cada 2 tiros, lo que alcanza tu disparo retrocede (los jefes no). Pila 1: empuje corto. Pila 2: empuje largo. Con el Bombero, empuja un 50% más.'},
  tablones:{cat:'SUPERVIVIENTE', own:'bombero', who:'bombero', name:'TABLONES', short:'TBL', rar:'raro', max:2, sub:'Cada oleada terminada repara la barricada', desc:'Al terminar cada oleada reparás 8 de barricada (pila 2: 14). Con el Bombero, un 50% más.'},
  bastion:{cat:'SUPERVIVIENTE', own:'bombero', who:'bombero', name:'ÚLTIMO BASTIÓN', short:'BST', rar:'legendario', max:1, sub:'Una vez por oleada, una onda que salva la barricada', desc:'Una vez por oleada, en un momento al azar en que haya al menos 5 zombis vivos en pantalla durante más de 2 segundos, sale una onda de choque desde la barricada: empuja y aturde a los de adelante y repara 15. Con el Bombero, además se activa CAÑONES gratis.'},
  supresion:{cat:'SUPERVIVIENTE', own:'guerrillero', who:'guerrillero', name:'SUPRESIÓN', short:'SUP', rar:'comun', max:2, sub:'Las letras correctas sueltan ráfagas que empujan', desc:'Cada 10 letras correctas (pila 2: cada 8) sale una ráfaga gratis de 3 balas al frente que empuja un poco a lo que toca. Con el Guerrillero, 2 letras menos.'},
  percutor:{cat:'SUPERVIVIENTE', own:'guerrillero', who:'guerrillero', name:'PERCUTOR', short:'PRC', rar:'raro', max:1, sub:'Granadas que estallan dos veces', desc:'Cada 6 palabras cae una granada chica al frente que aturde 1,2 s. Con el Guerrillero, además sus GRANADAS estallan dos veces (la segunda a mitad de daño).'},
  emboscada:{cat:'SUPERVIVIENTE', own:'guerrillero', who:'guerrillero', name:'EMBOSCADA', short:'EMB', rar:'legendario', max:1, sub:'Con la horda encima, caen granadas solas', desc:'Mientras haya 10 zombis o más en pantalla, cada 12 s cae una granada gratis sobre el grupo más denso. Con el Guerrillero, cada 8 s.'},
  triaje:{cat:'SUPERVIVIENTE', own:'doc', who:'doc', name:'TRIAJE', short:'TRJ', rar:'comun', max:2, sub:'Matar especiales repara la barricada', desc:'Cada especial que matás repara 2 de barricada (pila 2: 3). Con el Doc, el doble.'},
  autopsia:{cat:'SUPERVIVIENTE', own:'doc', who:'doc', name:'AUTOPSIA', short:'AUT', rar:'raro', max:2, sub:'Más daño a los especiales', desc:'Tus disparos hacen 15% más de daño a los especiales (pila 2: 30%). Con el Doc, además Análisis clínico pega el daño completo al segundo objetivo.'},
  cuarentena_t:{cat:'SUPERVIVIENTE', own:'doc', who:'doc', name:'CUARENTENA TOTAL', short:'CTT', rar:'legendario', max:1, sub:'Los especiales mueren soltando gas', desc:'Cada especial que matás suelta una nube de gas que daña a los que están cerca durante 3 s. Con el Doc, ESTERILIZAR dura un 50% más y todo lo que muere adentro también suelta gas.'}
});
const AUG_IDS = Object.keys(AUGS);

// ---------- Tienda de la partida (cada 5 oleadas) ----------
const BENCH = [
  // inv: va al equipo (1-3). use: place = lo ponés con clic · throw = se usa al toque durante la oleada
  {cat:'TRAMPAS', items:[ // precios provisorios
    {id:'mina', name:'MINA TERRESTRE', cost:45, inv:{n:2, use:'place'}, tag:'La ponés vos', desc:'Una compra te da 2 minas; elegís cada sitio. El contacto enciende una mecha de 1.8 s para que entre la fila de atrás. Después, 14 de daño a todo cuerpo en 195 px.'},
    {id:'molotov', name:'TRAMPA MOLOTOV', cost:50, inv:{n:1, use:'place'}, tag:'La ponés vos', desc:'Elegís el sitio y espera. El contacto la enciende y 0.9 s después arden los 120 px enteros. Quema 4 cada 0.5 s durante 8 s y prende los cuerpos.'},
    {id:'descarga', name:'TRAMPA DE DESCARGA', cost:50, inv:{n:1, use:'place'}, tag:'La ponés vos', desc:'Elegís el sitio; se activa al contacto. Aturde al momento 2.5 s. Después sigue activa 6 s: 3 de daño cada 0.6 s y 40% de velocidad en 110 px. Un solo uso.'},
    {id:'barril', name:'BARRIL DE PÓLVORA', cost:60, inv:{n:4, use:'place'}, tag:'La ponés vos', desc:'Una compra te da 4 barriles; elegís cada sitio. CTRL+D o su ranura del equipo detona el más cercano. Todo barril que toque su explosión estalla con él. 26 de daño en 165 px. Nada más lo detona: ni el fuego ni la horda.'}]},
  {cat:'BLOQUEOS', items:[
    {id:'alambre', name:'ALAMBRE DE PÚAS', cost:40, inv:{n:1, use:'place'}, strip:170, tag:'La ponés vos', desc:'Elegís el sitio. Franja del mismo largo que los sacos: tapa un tercio del camino y se encastra sola, así con tres cubrís toda la línea. Muerde por 2 cada 0.7 s y frena al 45% durante 1.2 s. Aguanta 14 mordiscos y se rompe. Sigue en pie entre oleadas.'},
    {id:'sacos', name:'MURO DE SACOS TERREROS', cost:55, inv:{n:1, use:'place'}, strip:190, tag:'La ponés vos', desc:'Elegís el sitio. Muro que tapa un tercio del camino y se encastra solo: con tres cubrís toda la línea sin huecos. Frena a los zombis al contacto. Aguanta 60 de daño y cae. Los rompemuros (tanque, escudo, plaga y jefes) pasan al 35% de velocidad. Se repara acá.'},
    {id:'reparar', name:'REPARAR SACOS', cost:20, tag:'Efecto inmediato', desc:'Deja como nuevos todos los muros de sacos que sigan en pie.'}]},
  {cat:'EXPLOSIVOS', items:[
    {id:'granadas', name:'ALIJO DE GRANADAS', cost:55, inv:{n:1, use:'throw'}, tag:'Tuyo hasta que lo uses', desc:'Se queda en tu equipo y se conserva entre oleadas. 3 granadas, 2 de daño cada una. Aturde 4.5 s en 200 px. Usalo durante una oleada.'},
    {id:'atomica', name:'BOMBA NUCLEAR TÁCTICA', cost:400, ingame:true, waves:[25, 45], inv:{n:1, use:'nuke'}, tag:'Tuyo hasta que lo uses · solo en las tiendas de las oleadas 25 y 45', desc:'Se queda en tu equipo hasta que la uses. Se conserva entre oleadas. Borra a los enemigos comunes en 420 px. Destripa a pesados y especiales. Un jefe atrapado recibe 40. Deja el suelo ardiendo. Usala durante una oleada (al arrancar cada oleada hay que esperar 10 s). Solo se vende en las tiendas de las oleadas 25 y 45.'},
    {id:'molotovs', name:'PACK DE MOLOTOVS', cost:60, inv:{n:1, use:'throw'}, tag:'Tuyo hasta que lo uses', desc:'Se queda en tu equipo y se conserva entre oleadas. 3 botellas sobre los 3 nudos más densos de la horda a la vez. Cada una quema 150 px por 2 cada 0.5 s durante 16 s. Negación de zona, no una explosión.'}]},
  {cat:'MEJORAS TEMPORALES', items:[
    {id:'adrenalina', name:'INYECCIÓN DE ADRENALINA', cost:50, inv:{n:1, use:'throw'}, tag:'Tuyo hasta que lo uses · solo tuyo', desc:'Se queda en tu equipo y se conserva entre oleadas. Daño de arma +15% y recarga 25% más rápida durante 40 s. Usalo durante una oleada.'},
    {id:'generador', name:'GENERADOR DE CAMPO', cost:45, tag:'Armado para la siguiente oleada', desc:'Se arma solo para la siguiente oleada. La carga de habilidad sube un 20% más rápido.'}]},
  {cat:'MODS DE ARMAS', items:[ // cada mod ocupa una ranura del arma; comprar otro para la misma ranura lo reemplaza
    {id:'corto', name:'CARGADOR CORTO', cost:50, slot:'alimentacion', desc:'Ranura de alimentación. Longitud de palabra menos 1. Daño un 10% menor.'},
    {id:'competicion', name:'GATILLO DE COMPETICIÓN', cost:55, slot:'accion', desc:'Ranura de acción. Crítico cada 4 disparos limpios en vez de cada 6.'},
    {id:'corredera', name:'CORREDERA PULIDA', cost:45, slot:'utilidad', desc:'Ranura utilitaria. Probabilidad de atasco un 40% menor.'},
    {id:'ahuecado', name:'CAÑÓN AHUECADO', cost:60, slot:'canon', desc:'Ranura de cañón. Daño un 35% mayor. Recarga un 35% más lenta.'},
    {id:'mira', name:'MIRA DE PRECISIÓN', cost:55, slot:'optica', desc:'Ranura de óptica. Los disparos atraviesan un enemigo más en línea; el segundo recibe la mitad.'}]},
  {cat:'TORRETAS', items:[ // medidas del pedido en píxeles de 1920, se dibujan a 1/4. Precios provisorios
    {id:'t_kit', name:'KIT DE TORRETA', cost:60, inv:{n:1, use:'place'}, turret:{w:180, d:360, dmg:7, every:.5, ammo:30, foot:[82, 41], range:[136, 69]}, desc:'Tocá su número (1 a 5) y hacé clic donde la querés. Dispara a lo que entra en su cuadrante y un poco más adelante. 7 de daño cada 0.5 s. Munición simple: la que más fuerte pega. 30 balas.'},
    {id:'t_hielo', name:'TORRETA DE HIELO', cost:70, inv:{n:1, use:'place'}, turret:{w:180, d:360, dmg:4, every:.5, ammo:30, slow:2.5, foot:[77, 38], range:[128, 64]}, desc:'Tocá su número (1 a 5) y hacé clic donde la querés. Dispara a lo que entra en su cuadrante y un poco más adelante. 4 de daño cada 0.5 s y frena al objetivo a media velocidad 2.5 s. 30 balas.'},
    {id:'t_fuego', name:'TORRETA DE FUEGO', cost:80, inv:{n:1, use:'place'}, turret:{w:160, d:300, reach:175, fuel:8, foot:[70, 37], range:[117, 61]}, desc:'Tocá su número (1 a 5) y hacé clic donde la querés. Dispara a lo que entra en su cuadrante y un poco más adelante. Chorro de 175 px al más cercano: quema todo lo que toca, 1 de daño cada 0.2 s y después 2 cada 0.8 s mientras arde. 8 s de combustible.'},
    {id:'t_tormenta', name:'TORRETA DE TORMENTA', cost:90, inv:{n:1, use:'place'}, turret:{w:200, d:400, dmg:3, every:1, ammo:22, chain:3, chainDmg:2, foot:[65, 34], range:[109, 56]}, desc:'Tocá su número (1 a 5) y hacé clic donde la querés. Dispara a lo que entra en su cuadrante y un poco más adelante. 3 de daño cada 1 s y el rayo salta a 3 cuerpos más por 2 cada uno. 22 cargas.'}]},
  {cat:'UTILIDAD', items:[ // precios provisorios. La "chatarra" de la referencia acá son los pesos que suelta cada muerte
    {id:'banco', name:'BANCO DE RECARGA', cost:50, limit:2, tag:'Permanente esta partida · solo tuyo', desc:'Recargás un 15% más rápido el resto de la partida. Se acumula dos veces.'},
    {id:'senuelo', name:'RADIO SEÑUELO', cost:40, inv:{n:1, use:'place'}, tag:'La ponés vos', desc:'Elegís el sitio. Atrae y retiene a todo enemigo normal en 160 px. Dura 6 s y se rompe; después siguen. Los jefes la ignoran.'},
    {id:'iman', name:'IMÁN DE CHATARRA', cost:60, limit:1, tag:'Permanente esta partida · solo tuyo', desc:'Tus muertes dejan un 35% más de pesos el resto de la partida. Solo uno.'},
    {id:'baliza', name:'BALIZA DE RECUPERACIÓN', cost:35, tag:'Armado para la siguiente oleada', desc:'Se arma solo para la siguiente oleada. Los pesos pagan un 35% más, pero la oleada es un 10% más grande.'}]},
  {cat:'DEFENSAS', items:[ // precios provisorios salvo los que ya teníamos
    {id:'kit', name:'KIT DE BARRICADA', cost:15, tag:'Efecto inmediato', desc:'Si la barricada está dañada, la repara 35 al instante. Si ya está con la vida llena, sube su vida máxima en 4 para el resto de la partida.'},
    {id:'blindaje', name:'BLINDAJE DE EMERGENCIA', cost:45, tag:'Armado para la siguiente oleada', desc:'Se arma solo para la siguiente oleada. La barricada recibe un 20% menos de daño.'},
    {id:'sirena', name:'SIRENA DE EMERGENCIA', cost:50, tag:'Armado para la siguiente oleada', desc:'Se arma solo para la siguiente oleada. Se activa cuando la barricada baja del 25%: aturde a todo enemigo normal 3 s. Una vez. No detiene a un jefe.'},
    {id:'armazon', name:'ARMAZÓN REFORZADO', cost:55, limit:2, tag:'Efecto inmediato', desc:'Repara 15 de barricada al instante. Sube el máximo en 30 para el resto de la partida. Dos por partida.'},
    {id:'zapador', name:'ZAPADOR', cost:70, limit:1, tag:'Permanente esta partida', desc:'Repara 8 de barricada tras cada oleada, para el resto de la partida. Uno por partida.'}]}
];

// ---------- Cosméticos (billetera permanente) ----------
// (el catálogo de cosméticos vive en cos.js)

// ---------- Mapas por nivel y modos ----------
const LVINFO = {1:['EL BARRIO','La terraza de un almacén, pasto crecido y la calle tomada por la horda.'], 2:['EL INVERNADERO','Invernadero abandonado entre macetas y mesadas.'], 3:['EL DESIERTO','Ruta perdida, sol de frente y nada donde esconderse.'], 4:['EL PUENTE','La ciudad de fondo y un puente que no se puede perder.'], 5:['EL MICROCENTRO','Calles de noche, vidrieras rotas y el último bastión.']};
const LEVELS = [
  {n:1, map:'barrio',   code:null},
  {n:2, map:'vivero',   code:'ALFAJOR'},
  {n:3, map:'desierto', code:'COLECTIVO'},
  {n:4, map:'puente',   code:'MILANESA'}
];
// cada nivel es un mapa entero con sus 50 oleadas y 5 jefes; se puede arrancar en la oleada 1, 11, 21, 31 o 41
const START_WAVES = [1, 11, 21, 31, 41];
// dificultad de cada nivel (nunca toca la velocidad): n = zombis por oleada · ahead = los especiales aparecen tantas oleadas antes · spec = más especiales en la mezcla
// gap = menos tiempo entre grupos · boss = vida de los jefes · dmg = daño de los zombis a la barricada
// hp = vida extra de los zombis comunes: [al empezar el nivel, al llegar a la oleada 50] (crece de a poco con las oleadas)
const LVDIFF = {1:{n:1, ahead:0, spec:1, gap:1, boss:1, dmg:1, hp:[0, 0]}, 2:{n:1.06, ahead:1, spec:1.08, gap:.97, boss:1.1, dmg:1, hp:[.18, .34]}, 3:{n:1.16, ahead:3, spec:1.22, gap:.91, boss:1.25, dmg:1.05, hp:[.4, .66]}, 4:{n:1.28, ahead:5, spec:1.38, gap:.85, boss:1.42, dmg:1.1, hp:[.5, .84]}};
const LVDIFF_TXT_OLD = {1:null, 2:['Un poco más exigente: algunos zombis más por oleada, un poco más de vida y los especiales llegan antes.','A bit tougher: a few more zombies per wave and specials arrive earlier.'], 3:['Más exigente: más zombis y con más vida, más especiales, grupos más seguidos y jefes más duros.','Tougher: more zombies, more specials, tighter groups and bosses with more health.'], 4:['El más exigente: muchos más zombis, más resistentes, más especiales, grupos seguidos, golpes más fuertes y jefes mucho más duros.','The toughest: many more zombies and specials, back-to-back groups, harder hits and much tougher bosses.']};
const LVDIFF_TXT = {1:null, 2:null, 3:null, 4:null};
const CODES = {ALFAJOR:2, COLECTIVO:3, MILANESA:4}; // código → nivel que abre
// códigos fijos para guardar el progreso: cada uno abre ese nivel (y los anteriores) desde esa oleada
const PCODES = {
  1:{11:'MATE AMARGO', 21:'PAN DULCE', 31:'DULCE DE LECHE', 41:'ASADO CRIOLLO'},
  2:{1:'FLOR ROJA', 11:'MACETA VERDE', 21:'REGADOR AZUL', 31:'HELECHO GIGANTE', 41:'ROSA NEGRA'},
  3:{1:'SOL FUERTE', 11:'ARENA CALIENTE', 21:'CACTUS SECO', 31:'OASIS FALSO', 41:'DUNA ALTA'},
  4:{1:'RIO MARRON', 11:'PUENTE VIEJO', 21:'BARCO LENTO', 31:'FARO ROTO', 41:'NIEBLA ESPESA'}};
const codeKey = s => String(s).toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Z]/g, '');
const findPCode = s => { const k = codeKey(s); for (const l in PCODES) for (const w in PCODES[l]) if (codeKey(PCODES[l][w]) === k) return {lvl:Number(l), start:Number(w)}; return null; };
const mapForWave = w => (typeof R !== 'undefined' && R && R.lvMap) || 'barrio';
const NIGHT = {subte:true, centro:true};
const ITEM = Object.fromEntries(BENCH.flatMap(c => c.items).map(i => [i.id, i]));
// límites de la tienda: SHOP_CAP = cuántas compras por visita a la tienda (y en el banco del armado) · FIELD_CAP = cuántas puestas a la vez en el campo
const SHOP_CAP = {atomica:1, mina:3, molotov:3, descarga:3, barril:3, alambre:5, sacos:5, granadas:3, molotovs:3, t_kit:2, t_hielo:2, t_fuego:2, t_tormenta:2};
// desafío semanal: una regla distinta por semana, sobre una partida de Clásico desde la oleada 1
const WEEKLY = [
  {id:'escopeta', n:['SOLO ESCOPETA','SHOTGUN ONLY'], d:['Juegues con quien juegues, usás la escopeta.','Whoever you play, you use the shotgun.']},
  {id:'sinTorretas', n:['SIN TORRETAS','NO TURRETS'], d:['La tienda no vende torretas y los comandos no las traen.','The shop sells no turrets and commands bring none.']},
  {id:'rapidos', n:['ZOMBIS APURADOS','HASTY ZOMBIES'], d:['Todos los zombis caminan un 20% más rápido.','Every zombie walks 20% faster.']},
  {id:'carton', n:['MURO DE CARTÓN','CARDBOARD WALL'], d:['La barricada arranca con 60% de vida, pero ganás 50% más pesos.','The barricade starts at 60% health, but you earn 50% more pesos.']}];
const weekKey = () => { const d = new Date(); d.setHours(0,0,0,0); d.setDate(d.getDate() + 3 - (d.getDay() + 6) % 7); const y = d.getFullYear(), w1 = new Date(y, 0, 4); return y + '-S' + String(1 + Math.round(((d - w1)/864e5 - 3 + (w1.getDay() + 6) % 7)/7)).padStart(2, '0'); }; // semana ISO
const weekRule = () => { const k = weekKey(); let h = 0; for (const c of k) h = (h*31 + c.charCodeAt(0)) >>> 0; return WEEKLY[h % WEEKLY.length]; };
const FIELD_CAP = {mina:5, molotov:5, descarga:5, barril:5, alambre:4, sacos:4}, TURRET_FIELD = 4; // torretas: 4 entre todas
const fieldBlock = id => { if (typeof R === 'undefined' || !R) return ''; const it = ITEM[id];
  if (it.turret && R.opt && R.opt.weekly === 'sinTorretas') return SAVE.opts.lang === 'en' ? 'Weekly challenge: no turrets.' : 'Desafío semanal: sin torretas.';
  if (it.turret){ const n = (R.turrets || []).length; return n >= TURRET_FIELD ? (SAVE.opts.lang === 'en' ? 'Max '+TURRET_FIELD+' turrets on the field (all types).' : 'Máximo '+TURRET_FIELD+' torretas en el campo, entre todas.') : ''; }
  const c = FIELD_CAP[id]; if (!c) return ''; const n = (R.traps || []).filter(t => t.kind === id).length; return n >= c ? (SAVE.opts.lang === 'en' ? 'Max '+c+' of this on the field.' : 'Máximo '+c+' de estas en el campo a la vez.') : ''; };
const SLOT_NAMES = {alimentacion:'ALIMENTACIÓN', accion:'ACCIÓN', utilidad:'UTILIDAD', canon:'CAÑÓN', optica:'ÓPTICA'}; // cada mod tiene su propia ranura: se pueden tener los 5 a la vez

// ---------- Palabras (español con lunfardo) ----------
const DICT = ('BONDI MINA CHABÓN LABURO GUITA MANGO BIRRA FIACA QUILOMBO PIBE PIBA CANA YUTA MORFI BACÁN CHETO GROSO TRUCHO CHAMUYO MORFAR AFANO CHORRO ATORRANTE MALEVO PUCHO ' +
  'FAROLERO ESCABIO BIYUYA TOCO BAGAYO GOMÍA CHANTA BOLICHE MANYAR PUNGA FALOPA CAMBIAZO LUNGO MINITA FURCA GAYOLA TRUCO MATE TERMO BOMBILLA YERBA ALFAJOR ' +
  'COLECTIVO SUBTE KIOSCO ALMACÉN CHAPA BARRIO ESQUINA VEREDA CORDÓN BALDOSA CHANCHO GALPÓN TERRAZA ANTENA RADIO SIRENA ALARMA FAROL LINTERNA CUCHILLO MACHETE ' +
  'HACHA MARTILLO TABLÓN CLAVO ALAMBRE PÓLVORA BALA BALAS CARGADOR GATILLO CAÑÓN CULATA MIRILLA ESCOPETA PISTOLA FUSIL GRANADA COHETE MECHA CHISPA BRASA HOGUERA ' +
  'CENIZA HUMO NIEBLA LLUVIA TRUENO RELÁMPAGO TORMENTA VIENTO POLVO ARENA BARRO CHARCO CHATARRA TUERCA BULÓN ENGRANAJE PALANCA MOTOR RUEDA CAMIÓN NAFTA BIDÓN ' +
  'TACHO CAJÓN BOLSA MOCHILA VENDA JERINGA REMEDIO HAMBRE FRÍO CANSANCIO MIEDO CORAJE AGUANTE BANCAR TIRAR CORRER ESCAPAR TRANCA CANDADO LLAVE PUERTA VENTANA ' +
  'TECHO PARED MURO REJA PORTÓN SÓTANO ESCALERA AZOTEA PLAZA FERIA PARRILLA ASADO CHORIZO EMPANADA MILANESA FERNET GUISO LOCRO PASTAFROLA DULCE CHURRO MEDIALUNA ' +
  'GALLETA FACTURA CHIMICHURRI POCHOCLO HELADO SOL LUNA NOCHE DÍA MAÑANA TARDE HORA RELOJ RUIDO GRITO SILBIDO EHO HUESO GARRA DIENTE MANO PASO SOMBRA ZOMBI HORDA ' +
  'MORDIDA CONTAGIO CUARENTENA VACUNA REFUGIO TRINCHERA BARRICADA DEFENSA OLEADA JEFE TROPA PATRULLA VIGÍA SEÑAL MENSAJE HUIDA CHARANGO BANDONEÓN TANGO MILONGA ' +
  'CUMBIA GUITARRA BOMBO CAMISETA BOTÍN PELOTA GOLAZO TRIBUNA HINCHADA POTRERO PICADO').split(' ').filter(w => w.length > 2 && w !== 'EHO');
const SENTENCES = [
  'cerrá la persiana del almacén que ya se viene la noche', 'el bondi no pasa más pero la parada sigue ahí esperando',
  'guardá la yerba seca que el mate es lo único que nos queda', 'si escuchás la sirena dos veces subí a la terraza sin mirar atrás',
  'el chabón del kiosco dejó la radio prendida toda la noche', 'contá las balas dos veces y bancá la barricada hasta que salga el sol',
  'nadie duerme mientras el generador siga haciendo quilombo', 'la última estación del subte todavía tiene agua en los tanques',
  'escribí sin parar aunque te tiemblen los dedos', 'el viento del desierto borra las huellas en un ratito',
  'en la esquina hay un camión con nafta pero está lleno de bichos', 'reforzamos el portón con chapas viejas y alambre',
  'el mapa marca un refugio del otro lado del puente', 'cuando se corta la luz todos miran hacia la calle',
  'la antena de la torre sigue mandando la misma señal', 'guardamos las vendas limpias en la mochila roja',
  'el motor arrancó al tercer intento y nadie aplaudió', 'hay pasos en el techo pero ningún pibe quiere subir a mirar',
  'mañana buscamos guita y morfi en el mercado del centro', 'los perros dejaron de ladrar hace una semana',
  'el plan es simple aguantar hasta que salga el sol', 'alguien escribió un mensaje en la pared del túnel',
  'cada palabra cuenta cuando la horda está tan cerca', 'no te hagas el bacán y cubrí el flanco izquierdo',
  'la fiaca no existe cuando los tenés a dos metros'
];

// ---------- inglés: palabras y frases para escribir ----------
const DICT_EN = ('ZOMBIE HORDE BRAIN FENCE WALL GUARD NIGHT RAIN STORM BLOOD BONE SKULL GRAVE GHOUL TRAP MINE BARREL SANDBAG WIRE TOWER RADIO SIGNAL BATTERY FLARE ' +
  'SHOTGUN PISTOL RIFLE AMMO SHELL BULLET RELOAD TRIGGER BARREL SCOPE GRENADE ROCKET BLAST FIRE SMOKE ASH DUST RUST METAL STEEL BRICK STONE TIMBER PLANK NAIL HAMMER ' +
  'SURVIVE ESCAPE DEFEND RESCUE SHELTER BUNKER BASEMENT ROOFTOP STREET ALLEY BRIDGE SUBWAY TUNNEL STATION TRAIN TRUCK ENGINE WHEEL FUEL GASOLINE MATCH LIGHTER ' +
  'MEDKIT BANDAGE SYRINGE PILLS WATER FOOD CANNED BEANS COFFEE BREAD SUGAR SALT KNIFE MACHETE CROWBAR SHOVEL AXE ROPE CHAIN LOCK KEY DOOR WINDOW GLASS MIRROR ' +
  'HUNGRY ROTTEN SLOW FAST LOUD QUIET DARK COLD HEAVY SHARP BRAVE LUCKY CRAZY WEIRD ANGRY TIRED FROZEN BROKEN CURSED INFECTED BITTEN WOUNDED HOLLOW ' +
  'DOCTOR FIREMAN SOLDIER SHERIFF PRIEST NURSE MAYOR DRIVER MILKMAN BAKER BUTCHER MECHANIC SCOUT SNIPER MEDIC RANGER HUNTER PILOT CAPTAIN SERGEANT ' +
  'MIDNIGHT DAWN SUNSET THUNDER LIGHTNING FOG SWAMP FOREST DESERT CANYON RIVER HARBOR FARM BARN SILO CHURCH SCHOOL HOSPITAL PRISON MALL MARKET GARAGE ' +
  'JUMP DUCK DODGE SPRINT CRAWL CLIMB SHOOT AIM FOCUS BREATHE HOLD WAIT LISTEN WHISPER SCREAM GROWL MOAN CHEW BITE CLAW TEAR SMASH CRUSH BURN FREEZE').split(' ');
const SENTENCES_EN = ['THE HORDE NEVER SLEEPS', 'KEEP TYPING OR THEY GET IN', 'THE RADIO STILL PLAYS AT NIGHT', 'NOBODY CAME BACK FROM THE SUBWAY', 'HOLD THE LINE UNTIL DAWN',
  'THE BRIDGE IS THE LAST WAY OUT', 'COUNT YOUR BULLETS TWICE', 'DO NOT OPEN THE BASEMENT DOOR', 'THE RAIN HIDES THEIR FOOTSTEPS', 'SOMEONE LEFT THE LIGHTS ON',
  'FAST HANDS KEEP YOU ALIVE', 'THE TRAIN ARRIVES AT MIDNIGHT', 'NEVER TRUST A QUIET STREET', 'THE MAP WAS WRONG AGAIN', 'WE BUILT THIS WALL WITH DOORS',
  'THE DOCTOR KNOWS TOO MUCH', 'FOLLOW THE SMOKE TO THE CAMP', 'THEY CAN SMELL THE FEAR', 'ONE MORE WAVE AND WE REST', 'THE CITY BELONGS TO THEM NOW'];
const words = () => activeWords().filter(w => !/Q/i.test(w) && /^[A-ZÁÉÍÓÚÜÑ]+$/.test(w)); // la Q queda reservada para la habilidad
const sentences = () => (typeof SAVE !== 'undefined' && SAVE.opts.lang === 'en') ? SENTENCES_EN : SENTENCES;

// ---------- MERCADO: ventajas permanentes (se compran con pesos de la billetera) ----------
const PERKS = [
  {grp:'EL ARMA', items:[
    {id:'carga',     name:'CARGA CALIENTE',   max:9, cost:60,  per:'+2% de daño',                 desc:'Cada bala pega más.'},
    {id:'manos',     name:'MANOS RÁPIDAS',    max:9, cost:60,  per:'-2% de recarga',              desc:'Recargás más rápido.'},
    {id:'cierre',    name:'CIERRE LIMPIO',    max:9, cost:60,  per:'-2% de prob. de atasco',      desc:'El arma se atasca menos y se desatasca antes.'},
    {id:'ojo',       name:'OJO DE HALCÓN',    max:6, cost:60,  per:'+1.5 pts de prob. de tiro a la cabeza', desc:'Más disparos a la cabeza, y su tope sube con ellos.'},
    {id:'verdugo',   name:'VERDUGO',          max:6, cost:60,  per:'+15 pts de daño a la cabeza', desc:'Los tiros a la cabeza pegan más fuerte.'}]},
  {grp:'HABILIDAD Y MEJORAS', items:[
    {id:'entrenado', name:'BIEN ENTRENADO',   max:6, cost:60,  per:'+6% de carga de habilidad',   desc:'Tu activa carga más rápido y empieza la partida algo cargada.'},
    {id:'mechal',    name:'MECHA LARGA',      max:6, cost:100, per:'+5% de duración de la activa', desc:'Tu activa dura más.'},
    {id:'armamento', name:'ARMAMENTO PESADO', max:6, cost:160, per:'+6% de potencia de habilidad', desc:'Tu activa pega más.'},
    {id:'municion',  name:'MUNICIÓN REAL',    max:6, cost:100, per:'+4% de potencia de mejoras',  desc:'El daño de tus cartas (rayos, fuego, hielo, explosiones de mejoras) pega más fuerte.'},
    {id:'acelerante',name:'ACELERANTE',       max:6, cost:100, per:'+5% de daño de fuego',        desc:'El fuego elemental y las quemaduras pegan más fuerte.'}]},
  {grp:'LA LÍNEA', items:[
    {id:'muro',      name:'MURO GRUESO',      max:9, cost:60,  per:'+6 de salud de la barricada', desc:'La barricada aguanta más antes de romperse.'},
    {id:'ingeniero', name:'INGENIERO',        max:12,cost:100, per:'+8% de durabilidad y alcance', desc:'Los bloqueos duran más (alambre de púas, muro de sacos terreros) y las trampas llegan más lejos (mina, molotov, descarga, barril de pólvora).'},
    {id:'armero',    name:'ARMERO',           max:9, cost:250, per:'+12% de cadencia de torreta', desc:'Kit de torreta, torreta de fuego y torreta de tormenta disparan más seguido.'},
    {id:'medico',    name:'MÉDICO DE CAMPO',  max:6, cost:60,  per:'+6% de potencia de consumibles', desc:'Los consumibles rinden más: adrenalina, kits de barricada y reparaciones.'},
    {id:'carronero', name:'CARROÑERO',        max:6, cost:60,  per:'+3% de pesos por baja',       desc:'Más pesos por cada baja.'},
    {id:'bolsillos', name:'BOLSILLOS PROFUNDOS', max:9, cost:60, per:'+4 pesos iniciales',        desc:'Cada partida empieza con pesos en el bolsillo.'}]}
];
const PERK = Object.fromEntries(PERKS.flatMap(g => g.items).map(p => [p.id, p]));

// ---------- MERCADO: kits iniciales (se compran una vez; se equipan en las ranuras de equipo inicial) ----------
// niveles de experiencia: cada uno abre sus kits iniciales del mercado. team: comando que escribís (2 usos por partida)
const KIT_TIERS = [
  // xp: experiencia total para llegar al nivel (1 por oleada superada en Clásico, +5 por jefe vencido). wave: la oleada que pedía antes (para no quitarle nada a quien ya la tenía)
  {id:'varado',      name:'VECINO',                 xp:0,   wave:0,  slots:1},
  {id:'explorador',  name:'VIGÍA',                  xp:10,  wave:5,  slots:1},
  {id:'mensajero',   name:'PUNTERO',                xp:35,  wave:10, slots:1},
  {id:'defensor',    name:'GUARDIÁN DEL BARRIO',    xp:80,  wave:20, slots:2},
  {id:'superviviente', name:'HÉROE DEL CONURBANO',  xp:150, wave:30, slots:5},
  {id:'leyenda',     name:'LEYENDA DEL ZOMBITIPEO', xp:260, wave:40, slots:5}
];
const KITS = [
  {id:'k_engrasado',  tier:'varado', icon:'banco',  name:'BIEN ENGRASADO', cost:120, flav:'El mecanismo va suave desde el primer cargador.', desc:'Tiempo de recarga un 8% menor durante toda la partida.'},
  {id:'alimentacion', tier:'varado', icon:'banco', name:'ALIMENTACIÓN LIMPIA', cost:150, flav:'Balas clasificadas y desbarbadas. Nada se atasca al entrar.', desc:'Probabilidad de atasco un 12% menor durante toda la partida.'},
  {id:'k_ingeniero', tier:'varado', icon:'alambre', name:'KIT DE INGENIERO', cost:180, flav:'Un rollo de alambre y una caja de piezas, cargados antes de salir.', desc:'Una tira de alambre de púas en la mano en la oleada uno, y 20 pesos de ventaja.'},
  {id:'k_medico',   tier:'varado', icon:'medico', name:'KIT DE MÉDICO DE CAMPO', cost:200, flav:'Todo lo que necesitás para mantener en pie el muro y a vos mismo.', desc:'Adrenalina en tu equipo y una reparación de barricada ya aplicada al empezar (+18 de barricada).'},
  {id:'vendaje',    tier:'explorador', icon:'placa', name:'VENDAJE DE CAMPO', cost:300, flav:'Tablas y alambre extra clavados antes de la primera oleada.', desc:'Empezás la partida con 15 de vida de barricada más.'},
  {id:'k_reserva',    tier:'explorador', icon:'caja', name:'RESERVA', cost:320, flav:'Una caja de piezas que ya te espera en el banco.', desc:'Empezás la partida con 25 pesos extra.'},
  {id:'demolicion', tier:'explorador', icon:'bomba', name:'KIT DE DEMOLICIÓN', cost:520, flav:'Dos cosas que hacen bang, y ninguna instrucción.', desc:'Dos minas y una tanda de barriles de pólvora, tuyos desde la primera oleada.'},
  {id:'artillero',  tier:'explorador', icon:'granadas', name:'KIT DE ARTILLERO', cost:560, flav:'Llegaste cargado, y llegaste caliente.', desc:'Granadas en tu equipo y un cuarto de tu activa ya cargada (+25%).'},
  {id:'celula',     tier:'mensajero', icon:'radio', name:'CÉLULA CARGADA', cost:220, flav:'No llegaste en frío.', desc:'La habilidad activa empieza cargada al 20%.'},
  {id:'notas',      tier:'mensajero', icon:'notas', name:'NOTAS DEL EXPLORADOR', cost:250, flav:'Páginas garabateadas que te dicen qué viene después.', desc:'Las oleadas 1 a 5 muestran la siguiente palabra de arma.'},
  {id:'senales',    tier:'mensajero', icon:'radio2', name:'KIT DE SEÑALES', cost:600, flav:'Una radio que grita más fuerte que vos.', desc:'Una radio señuelo para colocar y la habilidad carga un 12% más rápido.'},
  {id:'k_carronero', tier:'mensajero', icon:'iman', name:'KIT DE CARROÑERO', cost:620, flav:'Sabés quién te debe, y cobraste de camino.', desc:'Un imán de pesos desde la oleada uno, 40 pesos en la lata y 10% más de pesos toda la partida.'},
  {id:'placa',      tier:'defensor', icon:'placa', name:'PLACA RECUPERADA', cost:280, flav:'Acero atornillado sobre el tramo más débil de la línea.', desc:'El primer golpe a la barricada hace un 50% menos de daño. Una carga de equipo.'},
  {id:'contacto',   tier:'defensor', icon:'banco', name:'CONTACTO EN EL BANCO', cost:320, flav:'Alguien en el banco te debe un vistazo a la trastienda.', desc:'La primera visita a la tienda incluye tu primera compra gratis.'},
  {id:'fortificacion', tier:'defensor', icon:'sacos', name:'KIT DE FORTIFICACIÓN', cost:880, flav:'Frente. Que el disparar lo lleve otro.', desc:'Un muro de sacos terreros y una tira de alambre para tender, una barricada que empieza más fuerte (+30) y bloqueos 15% más duraderos.'},
  {id:'estuche',    tier:'defensor', icon:'banco', name:'ESTUCHE DE PLANOS', cost:950, flav:'Un estuche metálico plano con tres planos doblados dentro.', desc:'Suma 1 lugar de compra en MERCADO > MEJORAS: empezás la partida con una carta más.'},
  {id:'doctrina',   tier:'defensor', icon:'cruz', name:'DOCTRINA DE FUEGO CRUZADO', cost:1200, team:'MATADERO', flav:'Dos cartas de alcance, trazadas para que los carriles se solapen donde la horda debe pasar.', desc:'Comando MATADERO, 1 uso por subnivel (se recarga en las oleadas 11, 21, 31 y 41): durante 4.5 s la franja frente a la barricada se vuelve fuego cruzado: daña, hace tambalear y empuja lo que no mata. Limitado contra un jefe.'},
  {id:'requisicion', tier:'defensor', icon:'deposito', name:'REQUISICIÓN DE DEPÓSITO', cost:1200, team:'FORTIFICAR', flav:'Un vale firmado por una caja de emergencia. El banco no preguntará dos veces.', desc:'Comando FORTIFICAR, 1 uso por subnivel (se recarga en las oleadas 11, 21, 31 y 41): suelta una torreta, dos minas y un muro de sacos en el carril, y empuja a la horda fuera de la zona.'},
  {id:'llave',      tier:'superviviente', icon:'rayo', name:'LLAVE DE LA RED', cost:1350, team:'APAGON', flav:'Alguien todavía tiene las llaves de la subestación. Para una sola vez, al menos.', desc:'Comando APAGON, 1 uso por subnivel (se recarga en las oleadas 11, 21, 31 y 41): detiene todo cuerpo que avanza 1.8 s y luego 3.6 s al 35% de velocidad. Interrumpe a un jefe que tenga algo que interrumpir.'},
  {id:'k_armero',   tier:'superviviente', icon:'banco', name:'KIT DE ARMERO', cost:1450, flav:'Alguien pasó una semana con tu arma y no te lo dijo.', desc:'Un banco de recarga ya instalado (15% más rápido) y un arma que se atasca mucho menos toda la partida (-20%).'},
  {id:'radios',     tier:'superviviente', icon:'radios', name:'RADIOS EMPAREJADAS', cost:1500, team:'TURBO', flav:'Dos radios conectadas entre sí. Lo que hacés bien, ellos lo oyen.', desc:'Comando TURBO, 1 uso por subnivel (se recarga en las oleadas 11, 21, 31 y 41): durante 8 s cada palabra perfecta dispara un tiro extra de un compañero.'},
  {id:'asedio',     tier:'superviviente', icon:'sacos', name:'KIT DE ASEDIO', cost:1600, flav:'Una torreta, un armazón y placa suficiente para discutir con un jefe.', desc:'Un kit de torreta y un armazón reforzado para colocar, y una barricada inicial mucho más fuerte (+45).'},
  {id:'archivo',    tier:'superviviente', icon:'banco', name:'ARCHIVO PROFUNDO', cost:1700, flav:'Dos cajas del archivo del propio comerciante, entregadas sin comentarios.', desc:'Suma 2 lugares de compra en MERCADO > MEJORAS: empezás la partida con 2 cartas más.'},
  {id:'prototipo',  tier:'leyenda', icon:'proto', name:'KIT PROTOTIPO', cost:2600, flav:'El comerciante prefiere no decir de dónde salió esto.', desc:'Blindaje de emergencia atornillado antes de la oleada uno y una bomba táctica (granada) en tu equipo. Además, una vez por partida, el golpe que tiraría la barricada la deja en 25%.'},
  {id:'ultima',     tier:'leyenda', icon:'granadas', name:'ÚLTIMA RESISTENCIA', cost:3000, flav:'No pensás salir caminando de esta.', desc:'Una sirena de emergencia armada, tu activa a plena carga y +8% de daño para empezar fuerte.'},
  {id:'carpeta',    tier:'leyenda', icon:'banco', name:'CARPETA NEGRA', cost:3200, flav:'Todo lo que el comerciante anotó alguna vez, y no lo pide de vuelta.', desc:'Suma 3 lugares de compra en MERCADO > MEJORAS: empezás la partida con 3 cartas más.'}
];
const KIT = Object.fromEntries(KITS.map(k => [k.id, k]));
const cardPrice = (id, n) => { const b = STARTCARD_COST[AUGS[id].rar]; return n ? Math.round(b*1.75) : b; }; // la carta se compra en nivel 1; cada nivel siguiente vale 75% más
const START_CAP = 4; // 4 compras de cartas en MERCADO > MEJORAS (comprar la misma carta otra vez sube su nivel y ocupa otro lugar) // cartas que podés llevar equipadas al empezar (MERCADO > MEJORAS); algunos kits suman más
const STARTCARD_COST = {comun:30, poco:55, raro:95, legendario:160}; // más baratas: se gastan al jugar una partida de Clásico // precio por carta (y por cada pila extra), según rareza

// ---------- BILLETES: segunda moneda. 1 billete = $1000 pesos. Compran cosméticos y desbloquean mapas ----------
const BILLETE = 500;
const cosB = c => c.grade && typeof SKIN_GRADE !== 'undefined' ? SKIN_GRADE[c.grade].b : Math.max(1, Math.round(c.cost/300)); // precio de cada cosmético en billetes (los acabados de arma, según su grado)
const MAPB = {2:2, 3:3, 4:4};                       // nivel → billetes para desbloquearlo
// bestiario: rol corto y qué funciona contra cada uno
const ZTIP = {
  caminante:['LA MULTITUD','Se arrastra hasta el muro y lo araña. Nunca viene solo.','Cualquier cosa. No dejes que la multitud crezca.'],
  bombero:['MULTITUD MÁS DURA',null,'No lo des por muerto hasta que esté en el suelo.'],
  corredor:['RÁPIDO',null,'Seguí escribiendo durante las recargas.'],
  griton:['APOYO',null,'Su grito hace correr a todo lo que está cerca. Matalo primero.'],
  cuarentena:['BOMBA CON PATAS',null,'Disparale bien metido en la multitud, que no llegue ni uno.'],
  tanque:['PESADO',null,'Empezá pronto con él y dale fuerte.'],
  lider:['LLEVA LA CAMADA',null,'Matalo lejos del muro, con balas de sobra para lo que sale.'],
  pequeno:['CAMADA',null,'Un disparo cada uno. Barrelos en cuanto se desparramen.'],
  escupidor:['A DISTANCIA',null,'TAB o ESPACIO y acertá la letra roja: muere en el acto.'],
  escudo:['PESADO CON ESCUDO',null,'TAB cuando se abre el aviso, acertá la letra y el escudo cae.'],
  curador:['LEVANTA A LOS MUERTOS',null,'Matalo antes de que cosa otro cadáver.'],
  entrometido:['LADRÓN DE PALABRAS',null,'Recuperá tu letra robada: es la que aparece en celeste.'],
  pastor:['REÚNE EL REBAÑO',null,'Sin letra. Rompé el nudo con explosivos o fuego.'],
  plaga:['AURA',null,'Matalo pronto. Lo que ha tocado se queda más duro.']
};
// ---------- cartas en inglés: nombre (se escribe para elegirla), abreviatura, resumen y detalle ----------
const AUGS_EN = {
  pulso:['PULSE','PUL','Perfect words in a row sharpen your aim','Each perfect word in a row adds 5% headshot chance. Cap: +15% (stack 1) or +25% (stack 2). A mistake resets it. With Rober the cap is 10% higher.'],
  onda:['SHOCKWAVE','SHK','Your explosions push back survivors','Every explosion you cause pushes back the zombies it does not kill (not bosses). With Rober it also stuns them for half a second.'],
  artilleria:['ARTILLERY','ART','Kills call in rockets','Every 20 kills a free rocket hits the densest group. With Rober, every 12 kills.'],
  cortina:['CURTAIN','CRT','The first mistake in a word keeps your combo','The first mistake in each word does not break your combo. With Sydney, no mistake breaks it while DOUBLES is active.'],
  coreografia:['CHOREOGRAPHY','COR','Letter streaks shoot specials','Every 12 correct letters in a row (stack 2: 9) fires a free shot at the nearest special. With Sydney, 3 letters fewer.'],
  zurda:['LEFT AND RIGHT','LNR','Each perfect word hits another target','Each perfect word fires an extra shot at a second zombie. With Sydney, two shots at two zombies.'],
  manguera:['HOSE','HSE','Every 2nd shot knocks back','Every 2nd shot pushes back what it hits (not bosses). With the Firefighter, 50% more push.'],
  tablones:['PLANKS','PLK','Each cleared wave repairs the barricade','Clearing a wave repairs 8 barricade (stack 2: 14). With the Firefighter, 50% more.'],
  bastion:['LAST STAND','LST','Once per wave, a wave that saves the barricade','Once per wave, at a random moment with 5+ zombies alive on screen for over 2 s, a shockwave pushes and stuns the front row and repairs 15. With the Firefighter it also triggers CANNONS for free.'],
  supresion:['SUPPRESSION','SPR','Correct letters release pushing bursts','Every 10 correct letters (stack 2: 8) fires a free 3-round burst that nudges what it hits. With the Guerrilla, 2 letters fewer.'],
  percutor:['FIRING PIN','FPN','Grenades that blow twice','Every 6 words a small grenade lands up front and stuns 1.2 s. With the Guerrilla, his GRENADES also blow twice.'],
  emboscada:['AMBUSH','AMB','With the horde on you, grenades fall on their own','With 10+ zombies on screen, a free grenade hits the densest group every 12 s. With the Guerrilla, every 8 s.'],
  triaje:['TRIAGE','TRG','Killing specials repairs the barricade','Each special you kill repairs 2 barricade (stack 2: 3). With the Doc, double.'],
  autopsia:['AUTOPSY','ATP','More damage to specials','Your shots deal 15% more to specials (stack 2: 30%). With the Doc, Clinical Analysis hits the second target for full damage.'],
  cuarentena_t:['FULL QUARANTINE','FQT','Specials die releasing gas','Each special you kill releases a gas cloud that hurts nearby zombies for 3 s. With the Doc, STERILIZE lasts 50% longer and everything that dies inside also releases gas.'],
  alerta:['ALERT','ALR','Barricade damage charges your ability','When the barricade takes damage your ability meter rises 10%. Cooldown: 8 seconds between charges.'],
  ceniza:['ASHES','ASH','Kills leave elemental fire on the ground','Every few kills you drop an ember on the body and leave a small burning patch. It sets fire to anything that walks through.'],
  destajo:['PIECEWORK','PCW','The horde pays per body','Every few kills give 1 extra peso. It never changes how a wave plays: a long one is just worth more at the bench.'],
  llamarada:['FLARE','FLR','Burning enemies burst and spread elemental fire','Whatever dies burning bursts and ignites its neighbours. At most one burst every 1.2 s so it does not chain by itself. Does nothing without another fire source.'],
  remiendo:['PATCH','PTC','A streak of perfect words repairs the barricade','An unbroken streak of perfect words repairs 3 barricade health. One mistake breaks the streak. No limit per wave. Stack 1: every 10 words. Stack 2: every 8. Stack 3: every 6.'],
  reserva:['RESERVE','RSV','A full ability adds weapon damage','While your ability is full your weapon damage goes up. Stack 1: plus 10%. Stack 2: plus 20%.'],
  taller:['WORKSHOP','WKS','What you place hits harder and lasts longer','Affects every placed object: wire, shock trap, mine, molotov trap, powder barrel, sandbags, decoy and the four turrets. Only what you place afterwards: what is already on the ground does not change. Does not affect your weapon or your ability.'],
  tormenta:['STORM','STM','You cannot control the weather, but with luck the storm will help you','Automatically strikes a zombie for 10 damage and deals up to 6 damage within 84 px.'],
  trofeo:['TROPHY','TRP','Headshot kills charge your active 5% per stack','A confirmed headshot kill charges your active ability.'],
  arco:['ARC','ARC','An elemental lightning arc every few consonants','Every few consonants your shot throws a short arc past its target. Each arc deals 45% of your damage.'],
  borrar:['ERASE','ERS','The first mistake never jams; the rest hit softer','The first mistake in a word never jams the weapon. Each later letter in that word deals 20% less damage.'],
  cadaver:['CORPSE','CRP','Every 10 kills leaves an exploding corpse trap','Some deaths leave a corpse that detonates in the pile and takes the neighbours with it. Stack 1: every 10 kills. Stack 2: every 8. Stack 3: every 6.'],
  carroneo:['SCAVENGE','SCV','Every 20 kills store a faster reload','Every 20 kills you store a charge. The next reload is 25% faster. Only one charge at a time.'],
  cazador:['HUNTER','HNT','Plus 10% headshot chance','Adds 10 percentage points to headshot chance. Capped at 75%.'],
  chispas:['SPARKS','SPK','The power letter sets the front on elemental fire','Adds its own power letter, separate from Ember. Typing it throws burning bullets at the front enemies and ignites them.'],
  congelar:['FREEZE','FRZ','Clean words freeze the front with elemental cold','Every 3rd perfect word freezes the front enemies solid. They stay chilled after thawing.'],
  criba:['SIEVE','SVE','Plus 25% damage against specials per level','Only your shots. Affects every special: tank, screamer, quarantine, leader, spitter, shield heavy, healer, meddler, shepherd and plague. Does not affect walkers, firemen, runners or small runners. Does not affect a boss.'],
  eco:['ECHO','ECH','Some words repeat a vowel to charge your ability','Half the time a new word repeats one of its vowels. Typing that extra vowel gives 5% ability charge.'],
  enfocado:['FOCUSED','FCS','Headshots deal 20% more damage','Adds 20 percentage points to headshot damage. Base headshots deal 200% damage.'],
  engrasado:['GREASED','GRS','Faster reload','Reload time drops to 80%.'],
  escarcha:['FROST','FRS','The power letter slows the front of the horde','The power letter slows the front enemies by 65%, never what your shot just hit. Stack 1: 3 enemies, 2 seconds. Stack 2: 5 enemies, 3 seconds.'],
  exceso:['OVERKILL','OVK','Leftover damage bursts where they fell','When a hit kills with damage to spare, the rest bursts right where they fell. Stack 1: small impact. Stacks 2 to 3: wider transfer.'],
  fiel:['FAITHFUL','FTH','Perfect words stack damage; a mistake trims it','Level 1 gives 0.6% per perfect word up to 35%. Level 2 gives 1% up to 60%. Level 3 is unlimited at 1.5%. A miss halves the bonus. Level 3 empties it.'],
  ganzua:['LOCKPICK','LPK','Hitting a command letter reloads you','Triggers when you hit a command letter: a heavy\'s shield, a boss letter, a meddler\'s stolen letter or your ability command. Instantly reloads a full magazine and gives ability charge.'],
  helada:['ICY','ICY','Elemental cold: your shots hurt frozen enemies more','Everything slowed or frozen takes more damage from your shots. Stacks with headshots.'],
  hueco:['HOLLOW','HLW','Plus 20% bullet damage','Adds 20% to weapon damage. Percentage bonuses add up instead of multiplying.'],
  largo:['LONG','LNG','Long words fire a piercing volley','Finishing a long word (7 letters or more) fires a piercing burst in a straight line. Stack 1: 2 shots. Stack 2: 3 shots, and half the time the next word is long too.'],
  memoria:['MEMORY','MEM','A word you already typed fires extra shots','The first time a word pays nothing: it is being learned. Afterwards, finishing it fires extra shots at 75% damage. Weapon words only: command and ability words are not remembered. A missed word still counts as learned.'],
  multitud:['CROWD','CRW','The more on screen, the harder you hit','Only bodies you can see and shoot count: what is still coming in from outside does not. Full bonus with 26 on screen; below that it rises gradually. Clearing the screen turns it off: it is strongest when you are losing. Only your shots: no traps, explosives or abilities.'],
  perfecto:['PERFECT','PRF','Clean words launch homing missiles','Finish a word without mistakes to launch homing missiles at the horde. Stack 1: 2 missiles. Stack 2: 3 missiles. Stack 3: the missiles explode on impact.'],
  pira:['PYRE','PYR','Elemental fire jumps between packed bodies','Every 2nd word the fire spreads from what is burning to nearby bodies. Needs something already burning to spread from.'],
  plazo:['DEADLINE','DDL','Finish a word fast for an extra shot','Finish a word within 0.35 seconds per letter for an extra shot. The time limit never goes below 1.5 seconds or above 3 seconds.'],
  prevision:['FORESIGHT','FSG','Shows the next weapon word before you need it','Shows the next weapon word while the current one is still loaded. Does not change which words come up.'],
  pulido:['POLISHED','PLS','Fewer jams','Jam chance drops to 70%.'],
  rapido:['RAPID','RPD','Chance of an extra shot per letter','Each level adds 25% chance of a free bullet. One roll per correct letter. 75% with 3 levels.'],
  rebote:['RICOCHET','RCH','Some shots bounce to more enemies','A triggering shot bounces between different living targets at full damage.'],
  recorte:['TRIM','TRM','Some words lose a letter and skip the reload','Half the time a new word longer than 3 letters loses an inner letter. A shortened word deals 15% less damage but loads the next one instantly, with no reload.'],
  recamara:['CHAMBER','CHB','The first shot after reloading hits hard','Level 1 makes the first shot after a reload deal 2x damage. Level 2 raises it to 3x.'],
  rematar:['FINISHER','FNS','The last letter hits like an execution','The last letter of each word hits much harder: a finishing blow on whatever it reaches. Stack 1: heavy hit. Stack 2: even heavier.'],
  rezar:['PRAY','PRY','Longer words: min and max plus 1','Each level adds 1 letter to both ends of the word window. Never more than 12 letters.'],
  rociar:['SPRAY','SPR','Shorter words: min and max minus 1','Each level removes 1 letter from both ends of the word window. Never fewer than 3 letters.'],
  taladro:['DRILL','DRL','Every third consonant pierces','Consonants are the letters that are not A E I O U. Typing them builds up a piercing shot. Stack 1: every 3 consonants. Stack 2: every 2. Stack 3: every consonant.'],
  tambor:['DRUM','DRM','One more word before each reload','Your magazine holds one more word per level. Does not change word length, damage, reload speed or jams. Fewer reloads also improves every card that pays per magazine.'],
  tartamudeo:['STUTTER','STT','Some words repeat a consonant for an extra shot','Half the time a new word repeats one of its consonants. Typing that extra consonant fires an extra shot at half damage. The extra shot never triggers other upgrades.'],
  tempo:['TEMPO','TMP','The faster you type, the harder you hit','Reads your typing speed over the last 4 seconds. Full bonus at 70 WPM; faster gives no more. Stop typing and it fades in 4 seconds. Only your shots: no traps, explosives or abilities.'],
  venganza:['REVENGE','RVG','Unjamming pushes the horde back','A mistake can jam your weapon and force you to press a letter to free it. Now that fires a shockwave from the barricade that damages and slows the front row. Stacks 2 to 3: wider ring and longer slow.'],
  vocales:['VOWELS','VWL','Counted vowels explode in the crowd','Vowels build up an explosion in the horde. Each level asks for one more vowel and gives back a bigger explosion. Stack 1: every 4 vowels. Level 2: every 5th vowel. Level 3: every 6th vowel.'],
  voltio:['VOLT','VLT','The power letter chains lightning','The power letter chains a bolt through unique enemies at reduced damage. Cannot trigger other upgrades.'],
  yesca:['TINDER','TND','Your shots set the front on elemental fire','Every few correct letters set the front enemies on fire. Needs no previous fire: this is the card that lights it.'],
  que:['WHAT','WHT','Plus 25% damage; one letter per word hides until you reach it','Adds 25% to weapon damage. One non-initial letter of each weapon word shows as a question mark until the previous letter is typed.'],
  estatica:['STATIC','STC','Every 4th word discharges elemental lightning and stuns the front','Every 4th finished word stuns everything near the front of the horde. Levels widen and lengthen the stun but never make it come sooner.'],
  apertura:['OPENER','OPN','The first shot of each word hits hard','Level 1 makes the first shot of each word deal 3x damage. Level 2 raises it to 4x.'],
  pesado:['HEAVY','HVY','Longer words hit harder. Reloads take longer','Each letter of the final word above 5 adds 20% damage for that word. Reloading takes 10% longer.'],
  replica:['AFTERSHOCK','AFT','Your explosions also slow what they hit','Every real explosion you cause also slows what it hits by 45% for 2 seconds.'],
  conducto:['CONDUIT','CND','Infuses all your cards with elemental lightning','All lightning damage goes up and each arc reaches one more body per level. A Volt power letter also arcs a second time. Activates the Volt power letter by itself.'],
  incendio:['BLAZE','BLZ','Infuses all your cards with elemental fire','Every burn you cause hits harder and lasts longer, whatever its source. Every 4th word the burning body closest to the wall ignites 4 more.'],
  sobrecarga:['OVERCHARGE','OVC','Using your ability speeds up reloads for a while','Using your ability speeds up reloads for 5 seconds, even one already in progress. Stack 1: 20% faster. Stack 2: 40% faster.'],
  brasa:['EMBER','EMB','The power letter blows up a front-line enemy','The power letter blows up a random enemy near the front of the horde. Stack 1: 3 damage, radius 40. Stack 2: 5 damage, radius 50.'],
  mecha:['FUSE','FSE','Short words blow up the front line','Finishing a short word (5 letters or fewer) causes an explosion at the front of the horde. Stack 1: explosion. Stacks 2 to 3: bigger explosion and half the time the next word is short too.'],
  unico:['UNIQUE','UNQ','Unjamming launches missiles. Jams more often','Unjamming the weapon launches homing missiles but your weapon jams more often. Stack 1: 2 missiles. Stack 2: 3 missiles, jams more. Stack 3: 5 missiles, jams even more.'],
  rescate:['RESCUE','RSC','Once per run a lethal hit restores half of the base max health','Once per run, a hit that would destroy the base restores it to 50% of max health.'],
  aliado:['ALLY','ALY','A survivor takes a post and shoots on their own','An absent survivor takes a post at the base and fires their own weapon every 2.2 seconds with base damage. Does not stack. One per run.'],
  limite:['LIMIT','LMT','Plus 50% damage. Every jam damages the base','Adds 50% to weapon damage. Every real jam costs the barricade 1 health. A forgiven first mistake (by Erase) does not count.'],
  permafrost:['PERMAFROST','PMF','Infuses all your cards with elemental cold','Freeze and Static stun 40% longer. Whatever dies chilled shatters and damages what is around it.'],
  toxico:['TOXIC','TXC','Quarantine zombies show up more and die harder','Quarantine zombies appear 25% more often. Killing one causes an explosion of 8 damage and radius 70. Does not chain with another quarantine. One per run.'],
  bis:['ENCORE','ENC','Quick draw copies more letters after each reload','Quick draw copies the first letters of each new magazine. Stack 1: the first 2 letters. Stack 2: the first 4. A mistake still ends it instantly. Sydney only.'],
  salva:['SALVO','SLV','The rocket fires more rockets','Launching your COHETE sends more rockets at the densest groups. The extra rockets deal 60% damage and never trigger other upgrades. Stack 1: 2 rockets in total. Stack 2: 3 rockets in total. Rober only.'],
  duo:['DUO','DUO','Perfect words extend DOBLES','Every perfect word while DOBLES is active extends it, up to a cap per use. Stack 1: +0.15 s per perfect word, cap +1.4 s. Stack 2: +0.25 s per perfect word, cap +2.1 s. Sydney only.'],
  racimo:['CLUSTER','CLS','The grenade stun lasts longer','Your grenades stun zombies 25% longer: 2.5 s base, 3.1 s with this card. Does not stack. El Guerrillero only.'],
  diana:['BULLSEYE','BLS','Deadeye hits harder and then fires on every letter','Boosts STEADY HANDS. Stack 1: in the precision words of a charged magazine, one in every 2 letters hits x3 instead of x2 (still pierces 2 targets). Stack 2: all those letters hit x3 and precision fires on every word of the charged magazine, not one in two. Rober only.'],
  calor:['HEAT','HET','Trigger happy fires its free burst sooner','Shortens the TRIGGER HAPPY streak; the burst itself does not change and a mistake still resets the count. Stack 1: every 6 correct letters. Stack 2: every 4. El Guerrillero only.'],
  bocajarro:['POINT BLANK','PBK','The close band hits harder and reaches further','Boosts CROWD PLEASER: pellets that hit up close deal more damage and that close band stretches further back. Stack 1: close damage x1.25 and the band reaches 35% of the way to the map edge. Stack 2: x1.5 and up to 50%. Bombero only.'],
  retorno:['RIPCORD','RIP','CAÑONES lasts longer','Your CAÑONES ability lasts 30% longer: 8 s base, 10.4 s with this card. Does not stack. Bombero only.'],
  diseccion:['DISSECTION','DSC','More aligned targets per shot. Reloads take longer','Each BMG bullet pierces more zombies in a row (each one takes half of the previous). In exchange you reload slower. Stack 1: 3 aligned targets, reload +10%. Stack 2: 4 targets, reload +20%. El Doc only.'],
  purga:['PURGE','PRG','The sterilization cone reaches further and wider','The ESTERILIZAR cone reaches 25% further and is 25% wider, so it burns more of the horde. Does not stack. El Doc only.'],
};
// ---------- sinergias: juntar cartas del mismo elemento suma un efecto extra ----------
const SYN = {
  // los niveles se suman: cada uno agrega su efecto a los anteriores
  fuego:{name:'FUEGO', col:'#ff8a2a', cards:['yesca','ceniza','chispas','llamarada','pira','incendio'], tiers:[
    [2, 'BRASAS', 'Las quemaduras duran un 30% más.'],
    [3, 'ASCUAS', 'Las quemaduras hacen un 25% más de daño.'],
    [4, 'INFIERNO', 'Todo lo que arde recibe un 15% más de tus disparos.'],
    [5, 'PROPAGACIÓN', 'Cuando muere un zombi en llamas, el fuego salta a los 2 más cercanos.'],
    [6, 'SOL NEGRO', 'Las quemaduras hacen un 50% más de daño y lo que arde recibe un 30% más de tus disparos.']]},
  hielo:{name:'HIELO', col:'#7fd8ff', cards:['escarcha','congelar','helada','replica','permafrost','venganza'], tiers:[
    [2, 'FRÍO', 'Las ralentizaciones y congelamientos duran un 30% más.'],
    [3, 'ESCARCHA', 'Las ralentizaciones frenan más fuerte.'],
    [4, 'ERA DE HIELO', 'Todo lo ralentizado o congelado recibe un 20% más de tus disparos.'],
    [5, 'QUIEBRE', 'Cuando muere un zombi ralentizado, estalla en esquirlas que frenan 2 s a los que tiene cerca.'],
    [6, 'CERO ABSOLUTO', 'Cada 8 s se congela 2 s el zombi más cercano a la barricada, y lo ralentizado recibe un 35% más de tus disparos.']]},
  elec:{name:'ELECTRICIDAD', col:'#ffe14a', cards:['voltio','conducto','tormenta','arco','estatica','sobrecarga'], tiers:[
    [2, 'SOBRETENSIÓN', 'Los rayos hacen un 25% más de daño.'],
    [3, 'ALTO VOLTAJE', 'Los rayos hacen un 50% más de daño.'],
    [4, 'TORMENTA ELÉCTRICA', 'Cada rayo aturde 0,4 s a lo que toca.'],
    [5, 'ARCO VOLTAICO', 'Cada rayo tiene un 30% de saltar a otro zombi cercano con la mitad de daño.'],
    [6, 'SUPERCONDUCTOR', 'Los rayos hacen el doble de daño y aturden 0,7 s.']]},
  expl:{name:'EXPLOSIVOS', col:'#ff5a3a', cards:['mecha','cadaver','vocales','exceso','brasa','unico'], tiers:[
    [2, 'PÓLVORA', 'Las explosiones tienen un 20% más de radio.'],
    [3, 'DETONACIÓN', 'Las explosiones hacen un 20% más de daño.'],
    [4, 'ONDA EXPANSIVA', 'Las explosiones empujan a los zombis hacia atrás.'],
    [5, 'RÉPLICA', 'Cada explosión tiene un 25% de soltar una segunda más chica enseguida.'],
    [6, 'GRAN BOMBA', 'Las explosiones tienen un 40% más de radio y hacen un 40% más de daño.']]},
  prec:{name:'PRECISIÓN', col:'#f4f4f4', cards:['cazador','enfocado','apertura','rematar','trofeo'], tiers:[
    [2, 'OJO DE HALCÓN', '10% más de probabilidad de tiro a la cabeza.'],
    [3, 'FRANCOTIRADOR', 'Los tiros a la cabeza hacen un 25% más de daño.'],
    [4, 'MARCADO', 'Un tiro a la cabeza marca al zombi: recibe un 20% más de todo durante 3 s.'],
    [5, 'EJECUCIÓN', '20% de tiro a la cabeza en total, y un tiro a la cabeza remata a cualquier zombi con menos de un cuarto de vida (no a los jefes).']]},
  ritmo:{name:'RITMO', col:'#c88aff', cards:['tempo','plazo','fiel','rapido','perfecto'], tiers:[
    [2, 'EN RACHA', 'Con 70 PPM o más, tus disparos hacen un 10% más de daño.'],
    [3, 'TRANCE', 'Con 70 PPM o más, cada palabra perfecta carga un 3% la habilidad.'],
    [4, 'COMPÁS', 'Con 70 PPM o más, recargás un 15% más rápido.'],
    [5, 'CRESCENDO', 'Con 70 PPM o más, tus disparos hacen un 20% más de daño y cada palabra perfecta carga un 5% la habilidad.']]},
  rober:{name:'DINAMITERO', own:'rober', col:'#ff6a4a', cards:['pulso','onda','artilleria'], tiers:[
    [2, 'METRALLA', 'Cada explosión tuya suelta esquirlas que pegan a 3 zombis cercanos.'],
    [3, 'DEMOLICIÓN', 'Además tus explosiones tienen un 25% más de radio.']], ownTxt:'Con Rober: las esquirlas pegan un 50% más y el COHETE se carga un 25% más rápido.'},
  sydney:{name:'PISTOLERA', own:'sydney', col:'#ff7ac8', cards:['cortina','coreografia','zurda'], tiers:[
    [2, 'CADENCIA', 'Recargás un 15% más rápido.'],
    [3, 'DUELO', 'Además cada cargador guarda una palabra más.']], ownTxt:'Con Sydney: DOBLES dura 2 segundos más.'},
  bombero:{name:'MURALLA', own:'bombero', col:'#e8a040', cards:['manguera','tablones','bastion'], tiers:[
    [2, 'REFUERZO', 'La barricada gana 20 de vida máxima.'],
    [3, 'PÚAS', 'Además cada zombi que golpea la barricada recibe 3 de daño.']], ownTxt:'Con el Bombero: la barricada recibe un 15% menos de daño.'},
  guerrillero:{name:'GUERRILLA', own:'guerrillero', col:'#9ac84a', cards:['supresion','percutor','emboscada'], tiers:[
    [2, 'TRINCHERA', 'Los zombis aturdidos reciben un 15% más de tus disparos.'],
    [3, 'SORPRESA', 'Además al empezar cada oleada cae una granada gratis sobre la horda.']], ownTxt:'Con el Guerrillero: sus granadas aturden un 30% más.'},
  doc:{name:'QUIRÓFANO', own:'doc', col:'#4ad0c8', cards:['triaje','autopsia','cuarentena_t'], tiers:[
    [2, 'ASEPSIA', 'Los especiales reciben un 15% más de daño.'],
    [3, 'CIRUGÍA', 'Además tus balas no pierden perforación al atravesar especiales.']], ownTxt:'Con el Doc: los especiales reciben otro 10% y ESTERILIZAR dura 1 s más.'}};
const SYN_OF = {}; for (const k in SYN) for (const id of SYN[k].cards) SYN_OF[id] = k;
const RARITY_EN = {comun:'COMMON', poco:'UNCOMMON', raro:'RARE', legendario:'LEGENDARY'};
const AUGS_ES = {}; for (const id in AUGS) AUGS_ES[id] = [AUGS[id].name, AUGS[id].short, AUGS[id].sub, AUGS[id].desc]; const RARITY_ES = {}; for (const k in RARITY) RARITY_ES[k] = RARITY[k].name;
function applyLangData(){ const en = typeof SAVE !== 'undefined' && SAVE.opts && SAVE.opts.lang === 'en'; for (const id in AUGS){ const v = en && AUGS_EN[id] ? AUGS_EN[id] : AUGS_ES[id]; [AUGS[id].name, AUGS[id].short, AUGS[id].sub, AUGS[id].desc] = v; } const cb = typeof SAVE !== 'undefined' && SAVE.opts && SAVE.opts.cb; for (const k in RARITY){ RARITY[k].name = (cb ? CB_GLYPH[k]+' ' : '') + (en ? RARITY_EN[k] : RARITY_ES[k]); RARITY[k].col = cb ? CB_COL[k] : RARITY_COL0[k]; }
  if (typeof MINI !== 'undefined') for (const k in MINI) MINI[k] = (cb ? CB_MINI : MINI0)[k].slice(); if (typeof document !== 'undefined' && document.body) document.body.classList.toggle('cb', !!cb); }
// modo daltónico: paleta segura (Okabe-Ito) y un símbolo por rareza para no depender solo del color
const CB_GLYPH = {comun:'●', poco:'▲', raro:'◆', legendario:'★'}, CB_COL = {comun:'#c8ccd4', poco:'#56b4e9', raro:'#cc79a7', legendario:'#f0c020'}, RARITY_COL0 = Object.fromEntries(Object.entries(RARITY).map(([k, v]) => [k, v.col]));
const CB_MINI = {comun:['#6a6c64','#22251f','#4a4e44'], poco:['#3a8ac0','#12202c','#2a6088'], raro:['#a8508a','#2a1424','#7a3a64'], legendario:['#e0b838','#2a240e','#8a7420']};
