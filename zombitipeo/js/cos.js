// ===================== COSMÉTICOS: catálogo y dibujo (gorros, ropa, accesorios y acabados de arma) =====================
// tag: festividad u origen · cost en pesos (se cobra en billetes con cosB) · col: color de muestra
// conjuntos completos: cada gorro tiene su ropa y su accesorio
const COS_SETS = [
  ['gaucho','GAUCHO','chambergo','poncho','mate'], ['obra','OBRA','casco','overol','soldar'], ['laburante','LABURANTE','boina','fabrica','vianda'],
  ['colectivero','COLECTIVERO','colectivero','chofer','guiat'], ['hincha','HINCHA','vincha','club','bufanda'], ['mundial','MUNDIAL','peluca','albiceleste','bandera'],
  ['invierno','INVIERNO','lana','inflable','termo'], ['gala','GALA','galera','smoking','monoculo'], ['astronauta','ASTRONAUTA','espacial','trajeesp','tanque'],
  ['realeza','REALEZA','corona','tunica','capa'], ['aviador','AVIADOR','gorroav','cuero','aviador'], ['turista','TURISTA','paja','hawaiana','camara'],
  ['explorador','EXPLORADOR','explorador','safari','mochila'], ['dj','DJ','gorraatras','buzo','auriculares'], ['mayo','25 DE MAYO','frigio','granadero','escarapela'],
  ['noel','PAPÁ NOEL','noel','santa','regalos'], ['reno','NAVIDAD','reno','sweater','guirnalda'], ['calabaza','NOCHE DE BRUJAS','calabaza','esqueleto','balde'],
  ['bruja','BRUJA','bruja','tunicabruja','escoba'], ['pascua','PASCUA','conejo','chaleco_pascua','canasta'], ['anionuevo','AÑO NUEVO','cotillon','lentejuelas','estrella'],
  ['januca','JANUCÁ','kipa','januca','bufjanuca'], ['oktoberfest','OKTOBERFEST','tirol','lederhosen','pretzel'], ['patricio','SAN PATRICIO','trebol','chaleco_trebol','olla'],
  ['carnaval','CARNAVAL','plumas','arlequin','antifaz'], ['muertos','DÍA DE MUERTOS','flores','charro','catrina'], ['gracias','ACCIÓN DE GRACIAS','peregrino','peregrinor','cuerno'],
  ['valentin','SAN VALENTÍN','corazones','corazonesr','globo'], ['chino','AÑO NUEVO CHINO','seda','tang','farol']].map(([id, name, g, r, a]) => ({id, name, items:[g, r, a]}));
const SET_OF = {}; for (const st of COS_SETS) for (const it of st.items) SET_OF[it] = st;
const COSMETICS = [
  // ---------- GORROS ----------
  {id:'boina', slot:'gorro', name:'BOINA CRIOLLA', cost:300, col:'#2a2a44'},
  {id:'colectivero', slot:'gorro', name:'GORRA DE COLECTIVERO', cost:250, col:'#3a5a8a'},
  {id:'casco', slot:'gorro', name:'CASCO DE OBRA', cost:200, col:'#f0c020'},
  {id:'chambergo', slot:'gorro', name:'CHAMBERGO GAUCHO', cost:450, col:'#3a2a1e'},
  {id:'vincha', slot:'gorro', name:'VINCHA DE CANCHA', cost:300, col:'#c8282a', tag:'udt'},
  {id:'lana', slot:'gorro', name:'GORRO DE LANA', cost:350, col:'#2a6a8a', tag:'udt'},
  {id:'galera', slot:'gorro', name:'GALERA', cost:600, col:'#1a1a1e', tag:'udt'},
  {id:'espacial', slot:'gorro', name:'CASCO ESPACIAL', cost:900, col:'#d8e8f4', tag:'udt'},
  {id:'corona', slot:'gorro', name:'CORONA DORADA', cost:900, col:'#e8c040', tag:'udt'},
  {id:'frigio', slot:'gorro', name:'GORRO FRIGIO', cost:450, col:'#c4302b', tag:'mayo'},
  {id:'noel', slot:'gorro', name:'GORRO DE PAPÁ NOEL', cost:500, col:'#c8222a', tag:'navidad'},
  {id:'bruja', slot:'gorro', name:'SOMBRERO DE BRUJA', cost:550, col:'#24202e', tag:'halloween'},
  {id:'calabaza', slot:'gorro', name:'CABEZA DE CALABAZA', cost:800, col:'#e8781e', tag:'halloween'},
  {id:'conejo', slot:'gorro', name:'OREJAS DE CONEJO', cost:450, col:'#f4f0ec', tag:'pascua'},
  {id:'cotillon', slot:'gorro', name:'GORRITO DE COTILLÓN', cost:350, col:'#d83a9a', tag:'anionuevo'},
  {id:'kipa', slot:'gorro', name:'KIPÁ BORDADA', cost:400, col:'#2a4a9a', tag:'janucá'},
  {id:'tirol', slot:'gorro', name:'SOMBRERO TIROLÉS', cost:500, col:'#3a5a30', tag:'oktoberfest'},
  {id:'trebol', slot:'gorro', name:'GALERA DEL TRÉBOL', cost:550, col:'#2a8a3a', tag:'patricio'},
  {id:'plumas', slot:'gorro', name:'TOCADO DE PLUMAS', cost:750, col:'#e83a8a', tag:'carnaval'},
  {id:'peluca', slot:'gorro', name:'PELUCA ALBICELESTE', cost:600, col:'#75b8f0', tag:'mundial'},
  {id:'flores', slot:'gorro', name:'CORONA DE CEMPASÚCHIL', cost:500, col:'#f0901e', tag:'muertos'},
  {id:'peregrino', slot:'gorro', name:'SOMBRERO DE PEREGRINO', cost:450, col:'#1e1c1c', tag:'gracias'},
  {id:'corazones', slot:'gorro', name:'VINCHA DE CORAZONES', cost:400, col:'#e0304a', tag:'valentin'},
  {id:'gorroav', slot:'gorro', name:'GORRO DE AVIADOR', cost:450, col:'#6a4428'},
  {id:'paja', slot:'gorro', name:'SOMBRERO DE PAJA', cost:300, col:'#e8c878'},
  {id:'explorador', slot:'gorro', name:'SOMBRERO DE EXPLORADOR', cost:450, col:'#c8b080'},
  {id:'gorraatras', slot:'gorro', name:'GORRA PARA ATRÁS', cost:300, col:'#2a2a30'},
  {id:'reno', slot:'gorro', name:'VINCHA DE RENO', cost:450, col:'#8a5a2e', tag:'navidad'},
  {id:'seda', slot:'gorro', name:'GORRITO DE SEDA', cost:400, col:'#1a1a1e', tag:'chino'},
  // ---------- ROPA ----------
  {id:'albiceleste', slot:'ropa', name:'CAMISETA ALBICELESTE', cost:500, col:'#75b8f0', stripe:'#ffffff'},
  {id:'cuero', slot:'ropa', name:'CAMPERA DE CUERO', cost:400, col:'#2a1e18'},
  {id:'poncho', slot:'ropa', name:'PONCHO SALTEÑO', cost:600, col:'#a8201e', stripe:'#141414'},
  {id:'fabrica', slot:'ropa', name:'BUZO DE LA FÁBRICA', cost:250, col:'#5a6a3a'},
  {id:'hawaiana', slot:'ropa', name:'CAMISA HAWAIANA', cost:450, col:'#1e8a9a'},
  {id:'smoking', slot:'ropa', name:'SMOKING DE GALA', cost:800, col:'#16161a'},
  {id:'overol', slot:'ropa', name:'OVEROL DE MECÁNICO', cost:350, col:'#3a5a8a'},
  {id:'sweater', slot:'ropa', name:'SUÉTER NAVIDEÑO', cost:550, col:'#b0222a', tag:'navidad'},
  {id:'santa', slot:'ropa', name:'TRAJE DE PAPÁ NOEL', cost:800, col:'#c8222a', tag:'navidad'},
  {id:'esqueleto', slot:'ropa', name:'DISFRAZ DE ESQUELETO', cost:600, col:'#141416', tag:'halloween'},
  {id:'chaleco_pascua', slot:'ropa', name:'CHALECO DE HUEVITOS', cost:450, col:'#b89ad8', tag:'pascua'},
  {id:'januca', slot:'ropa', name:'SUÉTER DE JANUCÁ', cost:550, col:'#1e3a7a', tag:'janucá'},
  {id:'lentejuelas', slot:'ropa', name:'SACO DE LENTEJUELAS', cost:850, col:'#d8a830', tag:'anionuevo'},
  {id:'lederhosen', slot:'ropa', name:'LEDERHOSEN', cost:600, col:'#6a4426', tag:'oktoberfest'},
  {id:'chaleco_trebol', slot:'ropa', name:'CHALECO DEL TRÉBOL', cost:450, col:'#2a7a3a', tag:'patricio'},
  {id:'arlequin', slot:'ropa', name:'TRAJE DE ARLEQUÍN', cost:700, col:'#c8282a', tag:'carnaval'},
  {id:'tang', slot:'ropa', name:'CHAQUETA DE SEDA ROJA', cost:650, col:'#b8141e', tag:'chino'},
  {id:'charro', slot:'ropa', name:'SACO DE CHARRO', cost:700, col:'#1a1a1c', tag:'muertos'},
  {id:'chofer', slot:'ropa', name:'CAMISA DE CHOFER', cost:300, col:'#9ac8e8'},
  {id:'club', slot:'ropa', name:'CAMISETA DEL CLUB', cost:450, col:'#c8282a'},
  {id:'inflable', slot:'ropa', name:'CAMPERA INFLABLE', cost:500, col:'#e8781e'},
  {id:'trajeesp', slot:'ropa', name:'TRAJE ESPACIAL', cost:900, col:'#eceef2'},
  {id:'tunica', slot:'ropa', name:'TÚNICA REAL', cost:850, col:'#6a2a8a'},
  {id:'safari', slot:'ropa', name:'CAMISA DE EXPLORADOR', cost:400, col:'#c8b080'},
  {id:'buzo', slot:'ropa', name:'BUZO CON CAPUCHA', cost:400, col:'#5a3a8a'},
  {id:'granadero', slot:'ropa', name:'CASACA DE GRANADERO', cost:650, col:'#1e2a6a', tag:'mayo'},
  {id:'tunicabruja', slot:'ropa', name:'TÚNICA DE BRUJA', cost:600, col:'#2a2236', tag:'halloween'},
  {id:'peregrinor', slot:'ropa', name:'SACO DE PEREGRINO', cost:500, col:'#1e1c1c', tag:'gracias'},
  {id:'corazonesr', slot:'ropa', name:'CAMISA DE CORAZONES', cost:450, col:'#f4d0dc', tag:'valentin'},
  // ---------- ACCESORIOS ----------
  {id:'mate', slot:'accesorio', name:'MATE EN LA MOCHILA', cost:350, col:'#7a4a2a', tag:'udt'},
  {id:'escarapela', slot:'accesorio', name:'ESCARAPELA', cost:150, col:'#75b8f0', tag:'mayo'},
  {id:'soldar', slot:'accesorio', name:'ANTEOJOS DE SOLDAR', cost:250, col:'#1a1a1a'},
  {id:'aviador', slot:'accesorio', name:'ANTEOJOS DE AVIADOR', cost:400, col:'#c8a040'},
  {id:'auriculares', slot:'accesorio', name:'AURICULARES', cost:350, col:'#2a2a30'},
  {id:'bufanda', slot:'accesorio', name:'BUFANDA DE LA HINCHADA', cost:300, col:'#75b8f0'},
  {id:'bandera', slot:'accesorio', name:'BANDERA', cost:650, col:'#75b8f0', tag:'udt'},
  {id:'capa', slot:'accesorio', name:'CAPA', cost:800, col:'#a81e24', tag:'udt'},
  {id:'mochila', slot:'accesorio', name:'MOCHILA GRANDE', cost:550, col:'#4a6a3a', tag:'udt'},
  {id:'guirnalda', slot:'accesorio', name:'GUIRNALDA DE LUCES', cost:450, col:'#2a8a3a', tag:'navidad'},
  {id:'canasta', slot:'accesorio', name:'CANASTA DE HUEVOS', cost:450, col:'#c8a060', tag:'pascua'},
  {id:'bufjanuca', slot:'accesorio', name:'BUFANDA AZUL Y PLATA', cost:350, col:'#2a4a9a', tag:'janucá'},
  {id:'estrella', slot:'accesorio', name:'ANTEOJOS DE ESTRELLA', cost:400, col:'#f0c83a', tag:'anionuevo'},
  {id:'antifaz', slot:'accesorio', name:'ANTIFAZ VENECIANO', cost:600, col:'#7a2a9a', tag:'carnaval'},
  {id:'catrina', slot:'accesorio', name:'MAQUILLAJE DE CATRINA', cost:500, col:'#f4f0ea', tag:'muertos'},
  {id:'globo', slot:'accesorio', name:'GLOBO DE CORAZÓN', cost:350, col:'#e0304a', tag:'valentin'},
  {id:'farol', slot:'accesorio', name:'FAROL DE PAPEL', cost:500, col:'#d8282a', tag:'chino'},
  {id:'vianda', slot:'accesorio', name:'VIANDA DE LATA', cost:250, col:'#a8acb4'},
  {id:'guiat', slot:'accesorio', name:'GUÍA T EN EL BOLSILLO', cost:200, col:'#e8c040'},
  {id:'termo', slot:'accesorio', name:'TERMO', cost:300, col:'#3a6a3a'},
  {id:'monoculo', slot:'accesorio', name:'MONÓCULO', cost:500, col:'#e8c040'},
  {id:'tanque', slot:'accesorio', name:'TANQUE DE OXÍGENO', cost:700, col:'#c8ccd4'},
  {id:'camara', slot:'accesorio', name:'CÁMARA DE FOTOS', cost:350, col:'#1a1a1e'},
  {id:'regalos', slot:'accesorio', name:'BOLSA DE REGALOS', cost:550, col:'#8a5a2e', tag:'navidad'},
  {id:'balde', slot:'accesorio', name:'BALDE DE CARAMELOS', cost:450, col:'#e8781e', tag:'halloween'},
  {id:'escoba', slot:'accesorio', name:'ESCOBA VOLADORA', cost:550, col:'#8a5a2e', tag:'halloween'},
  {id:'pretzel', slot:'accesorio', name:'PRETZEL GIGANTE', cost:400, col:'#a8642a', tag:'oktoberfest'},
  {id:'olla', slot:'accesorio', name:'OLLA DE MONEDAS', cost:500, col:'#1a1a1e', tag:'patricio'},
  {id:'cuerno', slot:'accesorio', name:'CUERNO DE LA ABUNDANCIA', cost:500, col:'#c8a060', tag:'gracias'},
  // ---------- ANIMALES (te acompañan sin tocarte y cada tanto hacen una gracia) ----------
  {id:'tortuga', slot:'animal', name:'TORTUGA', cost:600, col:'#4a7a3a'},
  {id:'gato', slot:'animal', name:'GATO', cost:800, col:'#3a3a40'},
  {id:'perro', slot:'animal', name:'PERRITO COMPAÑERO', cost:950, col:'#b8844a', tag:'udt'},
  {id:'carpincho', slot:'animal', name:'CARPINCHO', cost:1100, col:'#8a6a42'},
  {id:'hornero', slot:'animal', name:'HORNERO', cost:900, col:'#a8683a', fly:true},
  {id:'loro', slot:'animal', name:'COTORRA', cost:1000, col:'#3ab04a', fly:true},
  {id:'lechuza', slot:'animal', name:'LECHUZA', cost:1200, col:'#c8a070', fly:true},
  {id:'picaflor', slot:'animal', name:'PICAFLOR', cost:1350, col:'#2ad0a0', fly:true},
  {id:'murcielago', slot:'animal', name:'MURCIÉLAGO', cost:1150, col:'#5a4a6a', fly:true},
  // ---------- ACABADOS DE ARMA (skins con patrón) ----------
  {id:'oxido', slot:'arma', grade:'consumo', name:'CAÑO OXIDADO', cost:200, col:'#9a5a2a'},
  {id:'filete', slot:'arma', grade:'clasificado', name:'FILETE PORTEÑO', cost:700, col:'#e04a6a'},
  {id:'quiniela', slot:'arma', grade:'encubierto', name:'DORADO DE QUINIELA', cost:900, col:'#e8c040'},
  {id:'selva', slot:'arma', grade:'industrial', name:'CAMUFLAJE DE MONTE', cost:300, col:'#5a6a3a'},
  {id:'digital', slot:'arma', grade:'consumo', name:'CAMUFLAJE URBANO DIGITAL', cost:350, col:'#7a828c'},
  {id:'tigre', slot:'arma', grade:'militar', name:'DIENTES DE TIGRE', cost:600, col:'#e8901e'},
  {id:'fade', slot:'arma', grade:'clasificado', name:'DEGRADÉ ATARDECER', cost:850, col:'#d860c0'},
  {id:'templado', slot:'arma', grade:'restringido', name:'ACERO TEMPLADO', cost:750, col:'#3a5ab0'},
  {id:'carbono', slot:'arma', grade:'industrial', name:'FIBRA DE CARBONO', cost:450, col:'#2a2c30'},
  {id:'hielo', slot:'arma', grade:'restringido', name:'GLACIAR', cost:650, col:'#a8d8f0'},
  {id:'llamas', slot:'arma', grade:'clasificado', name:'LLAMARADA', cost:700, col:'#e8501e'},
  {id:'cyber', slot:'arma', grade:'encubierto', name:'CIBERIA', cost:900, col:'#f08a2a'},
  {id:'damasco', slot:'arma', grade:'restringido', name:'DAMASCO', cost:800, col:'#8a8c90'},
  {id:'neon', slot:'arma', grade:'clasificado', name:'BESTIA DE NEÓN', cost:850, col:'#3ae0a0'},
  {id:'marmol', slot:'arma', grade:'militar', name:'MÁRMOL', cost:600, col:'#e8e4dc'},
  {id:'baston', slot:'arma', grade:'militar', name:'BASTÓN DE CARAMELO', cost:500, col:'#e02a2a', tag:'navidad'},
  {id:'calabazas', slot:'arma', grade:'restringido', name:'NOCHE DE BRUJAS', cost:550, col:'#e8781e', tag:'halloween'},
  {id:'huevo', slot:'arma', grade:'industrial', name:'HUEVO PINTADO', cost:450, col:'#b8e0a0', tag:'pascua'},
  {id:'januca_a', slot:'arma', grade:'militar', name:'LUCES DE JANUCÁ', cost:550, col:'#2a4a9a', tag:'janucá'},
  {id:'confeti', slot:'arma', grade:'restringido', name:'FUEGOS ARTIFICIALES', cost:600, col:'#1a1e4a', tag:'anionuevo'},
  {id:'enamorado', slot:'arma', grade:'militar', name:'ENAMORADO', cost:450, col:'#f0809a', tag:'valentin'},
  {id:'calaveritas', slot:'arma', grade:'clasificado', name:'CALAVERITAS', cost:650, col:'#f0901e', tag:'muertos'},
  {id:'arlequin_a', slot:'arma', grade:'restringido', name:'ROMBOS DE CARNAVAL', cost:550, col:'#c8282a', tag:'carnaval'},
  {id:'trebol_a', slot:'arma', grade:'industrial', name:'SUERTE IRLANDESA', cost:450, col:'#2a8a3a', tag:'patricio'},
  {id:'dragon', slot:'arma', grade:'contrabando', name:'DRAGÓN DE ORO', cost:950, col:'#b8141e', tag:'chino'},
  {id:'mundial', slot:'arma', grade:'encubierto', name:'TRES ESTRELLAS', cost:800, col:'#75b8f0', tag:'mundial'}
];
// grados de los acabados de arma, como en el Counter-Strike: del más común al más raro (precio en billetes)
const SKIN_GRADE = {consumo:{n:'GRADO CONSUMO', en:'CONSUMER GRADE', col:'#b0c3d9', b:1}, industrial:{n:'GRADO INDUSTRIAL', en:'INDUSTRIAL GRADE', col:'#5e98d9', b:2}, militar:{n:'GRADO MILITAR', en:'MIL-SPEC', col:'#4b69ff', b:3}, restringido:{n:'RESTRINGIDO', en:'RESTRICTED', col:'#8847ff', b:5}, clasificado:{n:'CLASIFICADO', en:'CLASSIFIED', col:'#d32ce6', b:8}, encubierto:{n:'ENCUBIERTO', en:'COVERT', col:'#eb4b4b', b:12}, contrabando:{n:'CONTRABANDO', en:'CONTRABAND', col:'#e4ae39', b:20}};
const COS_TAG = {udt:['DE UN DÍA TRANQUI','FROM UN DÍA TRANQUI','#7bd36a'], mayo:['25 DE MAYO','MAY 25TH','#75b8f0'], navidad:['NAVIDAD','CHRISTMAS','#e04a4a'], halloween:['HALLOWEEN','HALLOWEEN','#f0901e'], pascua:['PASCUAS','EASTER','#c8a0f0'], anionuevo:['AÑO NUEVO','NEW YEAR','#f0d040'], 'janucá':['JANUCÁ','HANUKKAH','#7aa8f0'], oktoberfest:['OKTOBERFEST','OKTOBERFEST','#d8b060'], patricio:['SAN PATRICIO','ST. PATRICK','#5ad06a'], carnaval:['CARNAVAL','CARNIVAL','#e060c0'], mundial:['MUNDIAL','WORLD CUP','#a8d8ff'], muertos:['DÍA DE MUERTOS','DAY OF THE DEAD','#f0a040'], gracias:['ACCIÓN DE GRACIAS','THANKSGIVING','#c89060'], valentin:['SAN VALENTÍN','VALENTINE\'S','#f06080'], chino:['AÑO NUEVO CHINO','LUNAR NEW YEAR','#f04a3a']};
const COS_DESC = {
  boina:'Boina de paño con el palito arriba, ladeada como en el campo.', colectivero:'Gorra azul con visera dura y la chapita de la línea.', casco:'Casco amarillo con nervio y ala, rayado de tanto laburo.', chambergo:'Ala ancha, copa marcada y cinta de cuero.',
  vincha:'Vincha roja y blanca atada atrás; las tiras se mueven con vos.', lana:'Gorro tejido con dobladillo a rayas y pompón.', galera:'Galera alta de fieltro con cinta bordó.', espacial:'Burbuja de vidrio con reflejos y cuello metálico.', corona:'Oro macizo con piedras de tres colores.',
  frigio:'El gorro de la libertad, rojo y caído, con escarapela.', noel:'Rojo, con piel blanca esponjosa y pompón colgando atrás.', bruja:'Copa alta torcida, ala ancha y hebilla dorada.', calabaza:'Calabaza tallada que brilla por dentro.', conejo:'Vincha con dos orejas: una parada y otra doblada.',
  cotillon:'Cono a rayas con flecos brillantes y elástico.', kipa:'Kipá azul con bordado plateado.', tirol:'Fieltro verde, cordón trenzado y pluma larga.', trebol:'Galera verde con hebilla dorada y un trébol de la suerte.', plumas:'Plumas de colores sobre una vincha con piedras.',
  peluca:'Peluca enrulada a franjas celestes y blancas.', flores:'Flores naranjas y amarillas con hojitas, como en los altares.', peregrino:'Copa alta negra con hebilla plateada.', corazones:'Dos corazones con resorte que rebotan al respirar.',
  albiceleste:'Bastones celestes y blancos con tres estrellas en el pecho.', cuero:'Campera negra con solapas, cierre plateado y brillo de cuero.', poncho:'Poncho rojo con guardas negras y flecos.', fabrica:'Buzo con capucha, cordones y bolsillo canguro.',
  hawaiana:'Flores de hibisco y hojas sobre fondo turquesa.', smoking:'Saco negro con solapas de raso, pechera blanca y moño.', overol:'Jean con tirantes, bolsillo y manchas de grasa.', sweater:'Tejido rojo con guardas de copos y un arbolito en el pecho.',
  santa:'Rojo entero con piel blanca, cinturón y hebilla dorada.', esqueleto:'Malla negra con costillas, esternón y huesos de los brazos.', chaleco_pascua:'Chaleco lila con huevitos pintados a mano.', januca:'Tejido azul con guardas de estrellas y la menorá encendida.',
  lentejuelas:'Lentejuelas doradas que titilan con la luz.', lederhosen:'Pantalón de cuero con tiradores bordados y camisa a cuadros.', chaleco_trebol:'Chaleco verde con botones dorados y tréboles.', arlequin:'Rombos de colores con ribete dorado y gorguera.',
  tang:'Seda roja con nubes doradas y botones de nudo.', charro:'Saco negro con botonadura plateada y flores bordadas.',
  mate:'Mate de calabaza con virola y bombilla, colgado atrás.', escarapela:'Escarapela celeste y blanca con cintitas.', soldar:'Antiparras de soldador con vidrio verde.', aviador:'Armazón dorado y lentes ahumados.',
  auriculares:'Vincha acolchada y almohadillas grandes.', bufanda:'Bufanda a rayas con flecos que vuela para atrás.', bandera:'Mástil a la espalda y la bandera flameando.', capa:'Capa roja con forro dorado que se mueve.',
  mochila:'Mochila de campamento con colchoneta y mosquetón.', perro:'Trota, se sienta, se para en dos patas a pedir y se persigue la cola.', gato:'Se estira, se agacha moviendo la cola, salta como cazador y se lame la pata.', carpincho:'Tranquilo como siempre: camina despacito y se sacude con una mandarina en la cabeza.', tortuga:'Camina lento, mordisquea un brote y si se asusta se esconde en el caparazón.',
  hornero:'Descansa en su palito y sale a dar una vuelta en rulo.', loro:'Baila en su palito moviendo la cabeza y levanta vuelo un ratito.', lechuza:'Gira la cabeza para todos lados y sale a planear en silencio.', picaflor:'Zumba alrededor del palito en zigzag, sin quedarse quieto.', guirnalda:'Lamparitas de colores que se prenden y se apagan.', murcielago:'Duerme colgado cabeza abajo del palito y sale a volar alrededor tuyo.',
  canasta:'Canasta de mimbre con huevos de colores.', bufjanuca:'Bufanda azul y plateada con estrellitas.', estrella:'Anteojos de estrella con brillantina.', antifaz:'Antifaz dorado y violeta con plumas.', catrina:'Cara pintada de catrina con flores alrededor de los ojos.',
  globo:'Globo de corazón atado a la espalda.', farol:'Farol rojo de papel colgado de una caña, con luz adentro.',
  oxido:'Metal comido por el óxido, con picaduras y chorreaduras.', filete:'Fileteado porteño: volutas de colores y líneas finas sobre negro.', quiniela:'Oro pulido con grabado de volutas.', selva:'Manchas de monte en cuatro verdes y marrones.',
  digital:'Cuadritos de camuflaje urbano en grises y azul.', tigre:'Naranja intenso con rayas negras de tigre.', fade:'Degradé rosa, violeta y amarillo sobre cromo.', templado:'Manchas de temple azules, violetas y doradas.',
  carbono:'Trama tejida de fibra de carbono con brillo.', hielo:'Hielo celeste con grietas blancas.', llamas:'Llamas que suben desde la empuñadura.', cyber:'Bloques blancos, naranjas y negros con líneas técnicas.',
  damasco:'Acero de capas onduladas como el de los cuchillos.', neon:'Negro con salpicaduras y trazos de neón.', marmol:'Mármol blanco con vetas grises y doradas.', baston:'Rayas rojas y blancas en diagonal con acebo.',
  calabazas:'Calabazas, murciélagos y telarañas sobre negro.', huevo:'Pasteles con zigzags y puntitos.', januca_a:'Azul y plata con estrellas y destellos.', confeti:'Cielo nocturno con fuegos artificiales de colores.',
  enamorado:'Rosa con corazones de todos los tamaños.', calaveritas:'Calaveritas y flores de cempasúchil sobre negro.', arlequin_a:'Rombos de carnaval con ribete dorado.', trebol_a:'Verde con tréboles y monedas de oro.',
  dragon:'Laca roja con escamas y nubes de oro.', mundial:'Franjas celestes y blancas con tres estrellas doradas.'};
const cosDesc = c => COS_DESC[c.id] || '';
const cosTag = c => c.tag && COS_TAG[c.tag] ? COS_TAG[c.tag] : null;
let GUN_HI = false; // los acabados se dibujan en alta resolución para las vistas previas del menú


// ======================= ANIMALES =======================
// se dibujan aparte del personaje, a su izquierda: nunca lo tocan. Los voladores descansan en un palito entre gracia y gracia.
const PET = (function(){
  const U = .45; let c, ox, oy;
  const P = (x, y, col) => { c.fillStyle = col; c.fillRect(ox + x*U, oy + y*U, U + .01, U + .01); }, R2 = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(ox + x*U, oy + y*U, w*U + .01, h*U + .01); };
  const E = (cx, cy, rx, ry, col) => { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++){ const dx = (x + .5 - cx)/rx, dy = (y + .5 - cy)/ry; if (dx*dx + dy*dy <= 1) P(x, y, col); } };
  const L = (h, k) => { const v = parseInt(h.slice(1), 16); let r = v >> 16, g = v >> 8 & 255, b = v & 255; r = Math.round(r + (255 - r)*k); g = Math.round(g + (255 - g)*k); b = Math.round(b + (255 - b)*k); return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1); };
  const D = (h, k) => { const v = parseInt(h.slice(1), 16); const f = q => Math.round(q*(1 - k)); return '#' + ((1 << 24) | (f(v >> 16) << 16) | (f(v >> 8 & 255) << 8) | f(v & 255)).toString(16).slice(1); };
  const leg = (x, y, h, col) => R2(x, y, 2, h, col);
  const poly = (pts, col) => { c.fillStyle = col; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(ox + x*U, oy + y*U) : c.moveTo(ox + x*U, oy + y*U)); c.closePath(); c.fill(); };
  const line = (x0, y0, x1, y1, col, w) => { c.strokeStyle = col; c.lineWidth = (w || .5)*U; c.beginPath(); c.moveTo(ox + x0*U, oy + y0*U); c.lineTo(ox + x1*U, oy + y1*U); c.stroke(); };
  // ala de costado (bisagra en el hombro): a = 1 arriba, -1 abajo
  const wingS = (sx, sy, sp, a, col, tip) => { const w1 = [sx - sp*.3, sy - a*sp*.55], T = [sx - sp*.95, sy - a*sp*.8], t2 = [sx - sp*.78, sy - a*sp*.5 + 1.1], t3 = [sx - sp*.55, sy - a*sp*.25 + 1.3];
    poly([[sx, sy], w1, T, t2, t3, [sx - sp*.3, sy + .9]], col); if (tip) poly([w1, T, t2, [w1[0] - .4, w1[1] + 1]], tip); line(w1[0], w1[1], T[0], T[1], D(col, .25), .4); };
  // ala de frente (para la lechuza), dir = -1 izquierda, 1 derecha
  const wingF = (sx, sy, dir, sp, a, col, cov) => { const el = [sx + dir*sp*.45, sy - a*sp*.4 - .6], T = [sx + dir*sp, sy - a*sp*.55 + .6];
    poly([[sx, sy - .8], el, T, [sx + dir*sp*.85, sy - a*sp*.4 + 2], [sx + dir*sp*.62, sy - a*sp*.28 + 2.2], [sx + dir*sp*.4, sy - a*sp*.16 + 2.4], [sx + dir*sp*.15, sy + 2.4]], col);
    poly([[sx, sy - .8], el, [sx + dir*sp*.55, sy - a*sp*.32 + 1], [sx, sy + 1]], cov); for (let k = 1; k < 4; k++){ const q = .3 + k*.18; line(sx + dir*sp*q, sy - a*sp*q*.6 + .4, sx + dir*sp*(q + .06), sy - a*sp*q*.45 + 2.1, D(col, .3), .35); } };
  // ---- cuerpos (mirando a la derecha, origen en el suelo/patas) ----
  const B = {
    perro(st){ const f = '#b8844a', w = '#ecd8b4', dk = '#7a5024', ps = st.pose || 'stand', wag = Math.sin(st.t*(st.fastWag ? 26 : 13))*(st.fastWag ? 2.6 : 1.8), tl = st.tilt || 0;
      const legs = (pts, col) => { for (const [lx, off] of pts){ const ph = st.walk != null ? st.walk + off : null, dx = ph != null ? Math.sin(ph)*1.2 : 0, up = ph != null ? Math.max(0, Math.cos(ph))*.9 : 0; R2(lx + dx, -3 - up, 2, 3 - up*.3, col); R2(lx + dx + (lx > 0 ? .5 : 0), -.8 - up, 2, .8, D(col, .25)); } };
      const tail = (bx, by) => { for (let k = 0; k < 4; k++) P(Math.round(bx - k*.7 + Math.sin(k*.7)*wag*.25*k/3), Math.round(by - k*.9 - wag*k*.12), k === 3 ? L(f, .3) : f); };
      const head = (hx, hy) => { E(hx, hy, 3.3, 3.1, f); E(hx + 2.2, hy + 1 + tl*.3, 2.3, 1.5, w); P(hx + 4.2, hy + .5 + tl*.3, '#141414'); P(hx + 1.2, hy - 1 + tl*.4, st.blink ? dk : '#141414'); if (!st.blink) P(hx + 1.5, hy - 1.3 + tl*.4, '#ffffff');
        R2(hx - 2.4, hy - 3.4 + (tl > 0 ? .6 : 0), 2, 4, dk); R2(hx - 2.2, hy + .4, 1, 1, dk); if (st.pant) R2(hx + 2.6, hy + 2.6, 1, 1.8 + Math.abs(Math.sin(st.t*9))*.6, '#e06a7a'); R2(hx - 2.4, hy + 2.6, 4, 1, '#75b8f0'); P(hx - .6, hy + 3.6, '#e8c040'); };
      if (ps === 'beg'){ R2(-4, -2, 4, 2, dk); R2(1, -2, 3, 2, f); E(-1, -7, 3.6, 5.2, f); E(0, -6.4, 2, 3.6, w); tail(-4, -2); R2(1.6, -10 - Math.abs(Math.sin(st.t*6))*.6, 3, 1.2, f); R2(1.4, -8.4, 2.6, 1.2, f); head(1.2, -14); return; }
      if (ps === 'sit'){ R2(-5, -2, 4, 2, dk); E(-2, -5.4, 4.6, 3.8, f); E(0, -5.6, 2.6, 2.6, w); tail(-6, -3); R2(2.4, -6, 2, 6, f); R2(4.2, -6, 2, 6, D(f, .1)); R2(2.4, -.8, 4, .8, dk); head(5, -11.6); return; }
      legs([[-5, 0], [3, Math.PI]], dk); E(0, -5.5, 6.5, 3.3, f); E(-.5, -4.3, 4.5, 1.6, w); legs([[-3, Math.PI], [5, 0]], f); tail(-6.6, -7.5); head(6.6, -9.6 + (st.walk != null ? Math.abs(Math.sin(st.walk))*.4 : 0)); },
    gato(st){ const f = '#3a3a42', w = '#f0ece4', ps = st.pose || 'sit', sw = Math.sin(st.t*(ps === 'crouch' ? 9 : 1.7));
      const tailC = (bx, by, up) => { for (let k = 0; k < 9; k++){ const q = k/8, tx = up ? bx - q*2.5 + Math.sin(q*3 + st.t*1.7)*sw*1.2*q : bx - Math.min(k, 4)*.9, ty = up ? by - q*7 - q*q*1.5 : by - (k > 4 ? (k - 4)*1.1 : 0) + (k > 4 ? Math.sin(st.t*1.7)*.8*(k - 4)/4 : 0); P(Math.round(tx), Math.round(ty), k > 6 ? w : f); } }; // cola: sentado la enrolla al costado; parado la lleva arriba en curva
      const head = (hx, hy, down) => { E(hx, hy, 3, 2.7, f); P(hx - 1.6, hy - 3.2 + (st.ear ? 1 : 0), f); P(hx - 1.2, hy - 2.4, f); P(hx + 1.6, hy - 3.2, f); P(hx + 1.4, hy - 2.4, f); P(hx - 1.3, hy - 2.6, '#e8a0b0'); E(hx + 1.7, hy + .9, 1.5, 1, w);
        const eyeC = st.blink ? f : '#8ae07a'; R2(hx + .4, hy - .4 + down, 1, st.slow ? .4 : 1, eyeC); R2(hx + 2.3, hy - .4 + down, 1, st.slow ? .4 : 1, eyeC); P(hx + 2.6, hy + .8, '#e88a9a'); R2(hx + 3.2, hy + 1, 2, .4, '#d8d4cc'); R2(hx + 3.2, hy + 1.8, 2, .4, '#d8d4cc'); };
      const legs = (pts, col) => { for (const [lx, off] of pts){ const ph = st.walk != null ? st.walk + off : null, dx = ph != null ? Math.sin(ph) : 0, up = ph != null ? Math.max(0, Math.cos(ph))*.8 : 0; R2(lx + dx, -3 - up, 1.6, 3, col); } };
      if (ps === 'sit'){ tailC(-2, -1, false); E(-1, -4.6, 3.6, 4.2, f); E(.6, -4.2, 2, 3, w); R2(1.6, -3, 1.6, 3, w); R2(-3.6, -1.4, 4, 1.4, f); const lick = st.lick && Math.sin(st.t*7) > 0; if (lick) R2(2.6, -7.4, 1.6, 2.6, w); head(2, -9.6 + (st.lick ? 1.2 : 0), st.lick ? .4 : 0); return; }
      const lowF = ps === 'stretch' ? 2.2 : ps === 'crouch' ? 1.4 : 0, lowR = ps === 'crouch' ? 1.4 + Math.abs(sw)*.5 : 0;
      legs([[-4, 0], [3, Math.PI]], D(f, .2)); c.save(); E(0, -5 + (lowF + lowR)/2, 5.5, 2.7, f); E(1, -4 + (lowF + lowR)/2, 3.5, 1.3, w); c.restore(); legs([[-2, Math.PI], [4.5, 0]], f); tailC(-5, -6 + lowR, true);
      if (ps === 'stretch'){ R2(4, -1.6, 4, 1.6, w); } head(6.2, -8.2 + lowF*1.4, 0); },
    carpincho(st){ const f = '#8a6a42', dk = '#5e4628', ch = Math.floor(st.t*2.6) % 2, bob = st.walk != null ? Math.abs(Math.sin(st.walk))*.5 : Math.sin(st.t*1.3)*.2, sh = st.shake ? Math.sin(st.t*60)*.7 : 0;
      const legs = (pts, col) => { for (const [lx, off] of pts){ const ph = st.walk != null ? st.walk + off : null, dx = ph != null ? Math.sin(ph)*.9 : 0, up = ph != null ? Math.max(0, Math.cos(ph))*.7 : 0; R2(lx + dx, -3 - up, 2.2, 3, col); R2(lx + dx, -.6 - up, 2.4, .6, D(col, .3)); } };
      c.save(); c.translate(sh*U, 0); legs([[-5, 0], [3, Math.PI]], dk); E(0, -6 - bob, 7.5, 4.2, f); E(-1, -8 - bob, 6, 2, L(f, .08)); for (const [hx, hy] of [[-4, -7], [-1, -8], [2, -7], [-3, -5], [1, -5]]) P(hx, hy - bob, D(f, .12)); legs([[-3, Math.PI], [5, 0]], f);
      const hb = bob*1.4 + (st.walk != null ? Math.sin(st.walk*2)*.3 : 0); R2(4, -13 - hb, 6, 6, f); R2(5, -14 - hb, 4, 1, f); R2(9, -12 - hb, 2.2, 4, D(f, .12)); R2(10, -9.6 - hb + ch*.3, 1.2, 1.4, '#3a2a18'); R2(7, -12.2 - hb, 1, st.blink ? .3 : 1, '#141414'); P(4, -15 - hb + (st.ear ? .6 : 0), dk); P(8, -15 - hb, dk);
      if (st.shake) for (let k = 0; k < 5; k++){ const a = st.t*9 + k*1.3, r = 6 + (st.t*20 + k*3) % 5; P(Math.cos(a)*r, -8 + Math.sin(a)*r*.6, '#9ad8ff'); } c.restore(); st.headY = -13 - hb; st.shx = sh; },
    tortuga(st){ const sh = '#4a7a3a', sk = '#9ac86a', r = st.retract || 0, w = st.walk, sb = w != null ? Math.abs(Math.sin(w))*.35 : Math.sin(st.t*.9)*.08, low = r*1.1;
      if (r < 1) for (const [lx, off] of [[-4.6, 0], [2.6, Math.PI]]){ const ph = w != null ? w + off : null, dx = ph != null ? Math.sin(ph)*.9 : 0, up = ph != null ? Math.max(0, Math.cos(ph))*.5 : 0; R2(lx + dx + (lx > 0 ? -r*1.6 : r*1.6), -2.4 - up + low, 2.2, 2.4*(1 - r*.7), D(sk, .15)); }
      if (r < .8) R2(-6.6 + r*2, -2.8 + low, 1.6, .8, sk);
      const ext = (1 - r)*3, hy = -4.4 - (st.look || 0)*.9 + (st.nod || 0) + sb*.6 + low, hx = 3.4 + ext;
      if (r < .98){ R2(3, hy + .4, ext + 1.4, 1.8, sk); E(hx + 1.3, hy + .7, 2, 1.5, sk); P(hx + 2.2, hy + .1, st.blink ? D(sk, .3) : '#141414'); P(hx + 3.1, hy + 1.2, D(sk, .4)); if (st.chew) P(hx + 3.2, hy + 1.8 + (Math.sin(st.t*14) > 0 ? .3 : 0), '#4ab03a'); }
      if (st.leaf != null && st.leaf > 0){ const lx = 10.4; R2(lx, -2 - st.leaf*1.6, .6, st.leaf*1.6 + 1, '#3a8a2a'); P(lx - .8, -2 - st.leaf*1.6, '#5ac04a'); P(lx + .8, -2.6 - st.leaf*1.2, '#5ac04a'); }
      const by = -4.4 - sb + low; E(0, by, 5.6, 3.5, sh); E(-.6, by - 1.2, 3.8, 1.6, L(sh, .1)); for (const [x, y] of [[-3, -1], [0, -1.8], [3, -1], [-1.6, 1.2], [1.6, 1.2]]){ P(x, by + y, D(sh, .32)); P(x + 1, by + y, L(sh, .22)); } R2(-5.6, by + 2.6, 11.2, 1, '#6a5a2a'); R2(-5, by + 2.6, 10, .4, '#8a7a3a'); },
    hornero(st){ const f = '#a8683a', br = '#e8c090', wg = st.wing; R2(-5, -4, 3, 1, D(f, .2)); E(0, -3.2, 3.2, 2.2, f); E(.6, -2.6, 2.2, 1.4, br); E(2.6, -6, 1.9, 1.8, f); P(3.4, -6.4, '#141414'); R2(4.4, -6, 2, 1, '#3a2a1a'); R2(1.8, -7.6, 2, .6, L(f, .2));
      if (wg != null){ const a = Math.sin(wg*6.28); R2(-2, -4 - a*3, 3, 1, D(f, .25)); R2(-1, -5 - a*4, 2, 1, D(f, .15)); } else R2(-2, -4, 3, 1, D(f, .25)); leg(0, -1, 1, '#6a4a2a'); },
    loro(st){ const f = '#3ab04a', d = '#2a8a3a', bl = '#2a6ad8', fl = st.flap, hb = st.hb || 0;
      if (fl != null) wingS(-.4, -4.8, 7, fl*.9, D(d, .25), D(bl, .2));
      R2(-6, -3, 3, 1, bl); R2(-5, -2, 2, 1, '#e03a3a'); E(0, -3.5, 3, 2.6, f); E(.6, -2.6, 1.8, 1.3, '#9ad87a');
      const hx = 2.4 + hb, hy = -6.8 + Math.abs(hb)*.25 + (st.tilt ? .3 : 0); E(hx, hy, 2, 2, f); E(hx + .4, hy + .8, 1.3, 1, '#d8f0c8'); P(hx + .8, hy - .6, st.blink ? f : '#141414'); R2(hx + 2, hy + .2, 1, 2, '#f0c030'); P(hx + 2.6, hy + .8, '#c89020');
      if (fl != null) wingS(.2, -4.6, 7.4, fl, d, bl); else { R2(-1.4, -4.4, 3.6, 2, d); R2(-2.4, -3.6, 1.6, 1, bl); P(1.6, -4.4, L(d, .15)); }
      if (fl == null){ leg(.4 - (st.foot ? .6 : 0), -1 - (st.foot ? .6 : 0), 1, '#6a6a6a'); if (!st.foot) P(-.6, -.6, '#5a5a5a'); } else { P(0, -1, '#6a6a6a'); P(-1, -1.4, '#6a6a6a'); }
      if (st.notes != null) for (let j = 0; j < 2; j++){ const q = (st.notes*.9 + j*.5) % 1, nx = 5 + j*2.2 + Math.sin(q*6)*.8, ny = -10 - q*7; c.globalAlpha *= (1 - q); const col = j ? '#e8c547' : '#ffffff'; P(nx, ny, col); P(nx + 1, ny, col); P(nx + 1, ny - 1, col); P(nx + 1, ny - 2, col); P(nx + 2, ny - 2, col); c.globalAlpha /= (1 - q); } },
    lechuza(st){ const f = '#c8a070', dk = '#8a6a44', lt = '#e8d0a8', fl = st.flap, ht = st.head || 0;
      if (fl != null){ wingF(-2.4, -5.6, -1, 8.5, fl, dk, f); wingF(3.4, -5.6, 1, 8.5, fl, dk, f); }
      E(.5, -4, 3.4, 3.4, f); E(.5, -3.4, 2.2, 2.4, lt); for (const [x, y] of [[-.6, -3.4], [1.6, -2.4], [-.4, -1.6], [1.4, -4.2]]) P(x, y, dk);
      if (fl == null){ R2(-3, -6, 1.4, 4.4, dk); R2(2.6, -6, 1.4, 4.4, dk); P(-3, -2, D(dk, .2)); P(3.6, -2, D(dk, .2)); }
      E(.5, -8.4, 3, 2.6, f); const cs = Math.cos(ht), ex = Math.sin(ht)*1.4;
      if (cs > -.2){ E(-.6 + ex, -8.6, 1.2, 1.1, lt); E(1.6 + ex, -8.6, 1.2, 1.1, lt); const ec = st.blink ? lt : '#141414'; P(-.6 + ex, -8.6, ec); P(1.6 + ex, -8.6, ec); if (!st.blink){ P(-.6 + ex, -9.4, '#f0b020'); P(1.6 + ex, -9.4, '#f0b020'); } P(.5 + ex, -7.4, '#5a4a2a'); }
      else { for (let i = -1; i < 3; i++){ P(i, -9, dk); P(i, -7.6, dk); } }
      P(-1.8 + ex*.5, -11, dk); P(2.8 + ex*.5, -11, dk);
      if (fl == null){ leg(-.6, -1, 1, '#6a5a3a'); leg(1.4, -1, 1, '#6a5a3a'); } else { R2(-.4, -.8, .8, 1.4, '#6a5a3a'); R2(1.2, -.8, .8, 1.4, '#6a5a3a'); } },
    picaflor(st){ const f = '#2ad0a0', wg = st.wing ?? st.t*3; R2(-4, -3, 2, 1, '#1a7a6a'); E(0, -3, 2.4, 1.6, f); E(1.8, -5, 1.4, 1.4, f); P(2.2, -5.4, '#141414'); R2(3, -5, 3, .6, '#2a2a2a'); P(.6, -3.6, '#e03a6a'); P(1, -4, '#ff5a8a');
      const a = Math.sin(wg*40); c.globalAlpha *= .55; R2(-1, -6 - a*2, 3, 1, '#c8f0ff'); R2(-1, -2 + a*2, 3, 1, '#c8f0ff'); c.globalAlpha /= .55; leg(0, -1.4, 1, '#3a3a3a'); },
    murcielago(st){ const f = '#4a3a52', d = '#2e2236', m = '#6a5070', ey = st.blink ? f : '#e85858';
      if (st.hang){ const pv = -14.6; c.save(); c.translate(0, pv*U); c.rotate(st.sway || 0); c.translate(0, -pv*U);
        P(-.8, pv, '#1e1e1e'); P(.8, pv, '#1e1e1e'); R2(-.4, pv + .6, .8, 1, d);
        E(0, -10.8, 2.6, 3.4, d); E(0, -11, 1.7, 2.6, f); line(-2.2, -13.4, -2, -8.2, D(d, .3), .5); line(2.2, -13.4, 2, -8.2, D(d, .3), .5);
        E(0, -6.6, 1.7, 1.5, f); P(-1.2, -5, f); P(-1.4, -4.4, f); P(1.2, -5, f); P(1.4, -4.4, f); P(-.6, -6.8, ey); P(.6, -6.8, ey); P(0, -7.8, '#c89098');
        if (st.peek){ R2(-3.4, -12.6 + st.peek, 1, 3, m); } c.restore(); return; }
      const a = st.flap ?? 0, sx = .2, sy = -4.4, bat = (k, col, bone) => { const s = k, wr = [sx - 1.2*s, sy - a*4*s], f1 = [sx - 2.6*s, sy - a*6.2*s], f2 = [sx - 5*s, sy - a*4.8*s], f3 = [sx - 6*s, sy - a*2.2*s + .4], h = [sx - 2.4, sy + 1.2];
        poly([[sx, sy], wr, f1, [f1[0] - .8, f1[1] + 2.2*Math.sign(a || 1)*.6 + 1.2], f2, [f2[0] + .2, f2[1] + 1.6], f3, h], col); line(wr[0], wr[1], f1[0], f1[1], bone, .4); line(wr[0], wr[1], f2[0], f2[1], bone, .4); line(wr[0], wr[1], f3[0], f3[1], bone, .4); line(sx, sy, wr[0], wr[1], bone, .5); };
      bat(.85, D(m, .35), d); E(0, -3.8, 2.6, 1.7, f); R2(-3, -3.6, 1.4, .8, d); E(2.6, -4.6, 1.5, 1.3, f); P(2, -6.2, f); P(2.2, -6.8, f); P(3.2, -6.2, f); P(3.4, -6.7, f); P(3.4, -4.8, ey); P(4, -4.2, '#c89098'); bat(1, m, L(f, .2)); }
  };
  const perch = () => { R2(-.5, -15, 1.5, 15, '#6a4a2a'); R2(-.5, -15, .5, 15, '#8a6a3a'); R2(-5, -16, 10, 1.4, '#7a5a32'); R2(-5, -16, 10, .4, '#9a7a4a'); R2(-3, 0, 7, 1, '#4a3420'); P(-4, -17, '#5a8a3a'); P(4, -17, '#5a8a3a'); };
  // devuelve la pose del momento: posición, giro y estado (siempre lejos del personaje)
  function pose(id, t){ const per = id === 'picaflor' ? 4.5 : 7, ph = (t % per + per) % per, idle = per - 2.5, s = ph < idle ? -1 : (ph - idle)/2.5, st = {t, blink:(t % 3.7) < .12, pant:Math.floor(t*2) % 3 !== 0, look:Math.sin(t*.8) > .3 ? 1 : 0}; let x = 0, y = 0, rot = 0, fx = 1;
    if (id === 'perro'){ const T = t % 11; st.pant = T < 6 || T > 9; st.tilt = Math.sin(t*.7) > .7 ? 1 : 0;
      if (T < 2.5){ st.pose = 'stand'; } else if (T < 4.5){ const k = (T - 2.5)/2; st.walk = T*9; x = Math.sin(k*Math.PI)*-4; fx = k < .5 ? -1 : 1; } // trota un poquito para atrás y vuelve
      else if (T < 5.5){ st.pose = 'sit'; } else if (T < 7.5){ st.pose = 'beg'; st.fastWag = true; y = -Math.max(0, Math.sin((T - 5.5)*Math.PI*1.5))*.6; } // se para en dos patas a pedir
      else if (T < 9.3){ const k = (T - 7.5)/1.8; st.walk = T*14; fx = Math.cos(k*Math.PI*4) > 0 ? 1 : -1; y = -Math.abs(Math.sin(k*Math.PI*4))*1.5; st.fastWag = true; } // da vueltas persiguiéndose la cola
      else st.pose = 'sit'; }
    if (id === 'gato'){ const T = t % 13; st.ear = Math.sin(t*1.9) > .93; st.slow = (T % 4) > 3.4;
      if (T < 4){ st.pose = 'sit'; } else if (T < 5.4){ st.pose = 'stretch'; } else if (T < 6.6){ st.pose = 'crouch'; } // se estira y se agacha moviendo la cola
      else if (T < 7.4){ const k = (T - 6.6)/.8; st.pose = 'stand'; x = k*5; y = -Math.sin(k*Math.PI)*7; } // salto de cazador
      else if (T < 9.4){ const k = (T - 7.4)/2; st.pose = 'stand'; st.walk = T*8; x = 5 - k*5; fx = -1; } // vuelve caminando
      else { st.pose = 'sit'; st.lick = T > 10.5 && T < 12; } }
    if (id === 'carpincho'){ const T = t % 14; st.ear = Math.sin(t*2.3) > .9; st.blink = (t % 4.3) < .25;
      if (T >= 4 && T < 7){ const k = (T - 4)/3; st.walk = T*5; x = k*3; } else if (T >= 7.5 && T < 8.7){ st.shake = true; x = 3; } else if (T >= 8.7 && T < 9.2) x = 3; else if (T >= 9.2 && T < 12.2){ const k = (T - 9.2)/3; st.walk = T*5; x = 3 - k*3; fx = -1; }
      st.orange = T >= 7.5 && T < 8.7 ? -Math.abs(Math.sin((T - 7.5)*Math.PI*3))*3 : 0; }
    if (id === 'tortuga'){ const T = t % 16, ez = k => k*k*(3 - 2*k); st.look = Math.sin(t*.7) > .6 ? 1 : 0; st.blink = (t % 4.1) < .18;
      if (T >= 3 && T < 7.5){ const k = (T - 3)/4.5; st.walk = T*3.2; x = k*3.4; } else if (T >= 7.5 && T < 9.2){ x = 3.4; st.nod = Math.abs(Math.sin((T - 7.5)*5))*.9; st.chew = true; st.look = 0; } // camina y mordisquea un brote
      else if (T >= 9.2 && T < 9.5){ x = 3.4; st.retract = ez((T - 9.2)/.3); } else if (T >= 9.5 && T < 11.6){ x = 3.4; st.retract = 1; } // se asusta y se esconde
      else if (T >= 11.6 && T < 12.6){ x = 3.4; st.retract = 1 - ez((T - 11.6)/1)*.55; } else if (T >= 12.6 && T < 13){ x = 3.4; st.retract = .45 - ez((T - 12.6)/.4)*.45; } // se asoma de a poco
      else if (T >= 13){ const k = (T - 13)/3; st.walk = T*3.2; x = 3.4 - k*3.4; fx = -1; }
      st.leaf = T < 7.5 ? 1 : T < 9.2 ? 1 - (T - 7.5)/1.7 : T > 15 ? (T - 15) : 0; if (fx < 0) st.leaf = 0; }
    const fly = ['hornero','loro','lechuza','picaflor','murcielago'].includes(id), flapA = p => { const q = ((p % 1) + 1) % 1; return q < .4 ? Math.cos(Math.PI*q/.4) : -Math.cos(Math.PI*(q - .4)/.6); }; let back = false, sc = 1;
    if (fly){ y = -16; if (id === 'hornero' && s >= 0){ const a = s*Math.PI*2; x = Math.sin(a)*6; y = -16 - (1 - Math.cos(a))*6; rot = -a; st.wing = t*4; }
      if (id === 'loro'){ const T = t % 10; st.tilt = Math.sin(t*.9) > .75;
        if (T >= 2.6 && T < 3.1) st.flap = flapA(t*4)*.35 + .3; // se acomoda las plumas
        else if (T >= 4 && T < 6.6){ const k = T - 4; st.hb = Math.sin(k*Math.PI*4)*1.1; x = Math.sin(k*Math.PI*.8)*2.4; y = -16 - Math.max(0, Math.sin(k*Math.PI*8))*.5; st.notes = k; st.foot = Math.sin(k*Math.PI*4) > .3; } // baila en el palito
        else if (T >= 6.6 && T < 8.6){ const k = (T - 6.6)/2; y = -16 - Math.sin(k*Math.PI)*8; x = Math.sin(k*Math.PI*2)*2; st.flap = flapA(t*4.6); rot = -.3*Math.sin(k*Math.PI); } // levanta vuelo un ratito y vuelve
        else if (T >= 8.6 && T < 9) st.flap = .5*(1 - (T - 8.6)/.4); }
      if (id === 'lechuza'){ const T = t % 11; st.head = Math.sin(t*.45)*.5;
        if (T >= 2.4 && T < 4.2){ const k = (T - 2.4)/1.8; st.head = Math.sin(k*Math.PI)*Math.PI*1.35; } // gira la cabeza casi entera
        else if (T >= 4.6 && T < 5){ y = -15.4; st.flap = .35; } // se agacha y abre las alas
        else if (T >= 5 && T < 8){ const k = (T - 5)/3; x = -Math.sin(k*Math.PI)*9; y = -16 + Math.sin(k*Math.PI)*7 - Math.sin(k*Math.PI*2)*2; st.flap = k < .22 ? flapA(t*2.4) : k > .84 ? .5 + (k - .84)/.16*.5 : .12 + Math.sin(t*2.5)*.06; } // planea en silencio y vuelve
        else if (T >= 8 && T < 8.7) st.flap = .9*(1 - (T - 8)/.7); }
      if (id === 'murcielago'){ const T = t % 10; st.blink = (t % 3.3) < .2;
        if (T < 6){ st.hang = true; y = 0; x = 4.4; st.sway = Math.sin(t*1.3)*.1; st.peek = T > 3.6 && T < 4.4 ? -Math.sin((T - 3.6)/.8*Math.PI)*1.2 : 0; } // duerme colgado cabeza abajo
        else { const k = (T - 6)/4, cx = 53, cy = -26, rx = 46, ry = 10, O = a => [cx + Math.cos(a)*rx, cy + Math.sin(a)*ry + Math.sin(a*3)*2.2], H = [4.4, -9], st0 = O(Math.PI), ez = q => q*q*(3 - 2*q);
          st.flap = flapA(t*5.2);
          if (k < .1){ const q = ez(k/.1); x = H[0] + (st0[0] - H[0])*q; y = H[1] + (st0[1] - H[1])*q; fx = 1; st.flap = flapA(t*5.2)*q + (1 - q)*.6; }
          else if (k < .9){ const a = Math.PI + (k - .1)/.8*Math.PI*2, p = O(a); x = p[0]; y = p[1]; back = Math.sin(a) < 0; sc = 1 + Math.sin(a)*.14; fx = -Math.sin(a) >= 0 ? 1 : -1; } // vuela alrededor del personaje
          else { const q = ez((k - .9)/.1); x = st0[0] + (H[0] - st0[0])*q; y = st0[1] + (H[1] - st0[1])*q; fx = -1; } } }
      if (id === 'picaflor'){ y = -17 + Math.sin(t*5)*.6; st.wing = t; if (s >= 0){ x = Math.sin(s*Math.PI*6)*5*Math.sin(Math.PI*s); y = -17 - Math.sin(s*Math.PI*2)*5; fx = Math.cos(s*Math.PI*6) > 0 ? 1 : -1; } else { x = Math.sin(t*1.3)*1.2; } } }
    return {x, y, rot, fx, st, fly, back, sc}; }
  // layer 'back': sólo dibuja al animal cuando pasa por detrás del personaje (se llama antes de dibujarlo)
  function draw(ctx, id, X, Y, t, layer){ const fn = B[id]; if (!fn) return; c = ctx; const pz = pose(id, t);
    if (layer === 'back'){ if (!pz.back) return; }
    else { if (pz.fly){ ox = X; oy = Y; perch(); }
      c.save(); c.globalAlpha = .25; c.fillStyle = '#000'; c.beginPath(); c.ellipse(X + pz.x*U, Y + .3, pz.fly ? 1.8 : 4, .8, 0, 0, 7); c.fill(); c.restore(); // sombra
      if (pz.back) return; }
    c.save(); if (pz.back) c.globalAlpha *= .72; /* sin filtros: son muy lentos en el lienzo */ c.translate(X + pz.x*U, Y + pz.y*U); if (pz.rot){ c.translate(0, -1.6); c.rotate(pz.rot); c.translate(0, 1.6); } c.scale((pz.fx || 1)*pz.sc, pz.sc); ox = 0; oy = 0; fn(pz.st);
    if (id === 'carpincho'){ const oy2 = (pz.st.headY ?? -13) - 2.6 + (pz.st.orange || 0) + Math.sin(t*1.1)*.15, ox2 = 7 + (pz.st.shx || 0); E(ox2, oy2, 1.6, 1.5, '#f08a1e'); P(ox2, oy2 - 2, '#3a8a2a'); P(ox2 - .6, oy2 - .6, '#ffb04a'); } c.restore(); }
  return {draw, pose, isFly:id => ['hornero','loro','lechuza','picaflor','murcielago'].includes(id)};
})();

const COSART = (function(){
// ruido de valor (para manchas, vetas y patrones)
const hsh = (i, j, s) => { let h = (i*374761393 + j*668265263 + s*1442695041) | 0; h = (h ^ (h >>> 13))*1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0)/4294967295; };
const sm = t => t*t*(3 - 2*t);
function vn(x, y, s = 0){ const i = Math.floor(x), j = Math.floor(y), fx = sm(x - i), fy = sm(y - j); const a = hsh(i, j, s), b = hsh(i + 1, j, s), c = hsh(i, j + 1, s), d = hsh(i + 1, j + 1, s); return a + (b - a)*fx + (c - a)*fy + (a - b - c + d)*fx*fy; }
const fbm = (x, y, s = 0, o = 4) => { let v = 0, a = .5, f = 1; for (let i = 0; i < o; i++){ v += vn(x*f, y*f, s + i*17)*a; f *= 2; a *= .5; } return v/(1 - Math.pow(.5, o)); };
const hx = h => [1,3,5].map(i => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, t) => a.map((v, i) => v + (b[i] - v)*t);

// ---------- helpers de dibujo sobre el lienzo del personaje (48x60) ----------
let A; // {r, p, L, D}
const el = (cx, cy, rx, ry, c) => { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++){ const dx = (x + .5 - cx)/rx, dy = (y + .5 - cy)/ry; if (dx*dx + dy*dy <= 1) A.p(x, y, c); } };
const line = (x0, y0, x1, y1, c, w = 1) => { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0))); for (let i = 0; i <= n; i++) A.r(Math.round(x0 + (x1 - x0)*i/n - (w - 1)/2), Math.round(y0 + (y1 - y0)*i/n - (w - 1)/2), w, w, c); };
const heart = (x, y, c) => { const P = ['.##.##.','#######','#######','.#####.','..###..','...#...']; P.forEach((row, j) => [...row].forEach((q, i) => { if (q === '#') A.p(x + i, y + j, j < 2 && i < 3 ? A.L(c, .3) : j > 3 ? A.D(c, .2) : c); })); A.p(x + 1, y + 1, '#ffffff'); };
const star = (x, y, c) => { A.p(x, y - 1, c); A.r(x - 1, y, 3, 1, c); A.p(x - 1, y + 1, c); A.p(x + 1, y + 1, c); A.p(x, y, A.L(c, .5)); };
const davidStar = (x, y, c) => { const P = ['..#..','#####','.#.#.','#####','..#..']; P.forEach((row, j) => [...row].forEach((q, i) => { if (q === '#') A.p(x + i - 2, y + j - 2, c); })); };
const flower = (x, y, c, cc = '#5a2a10') => { A.r(x - 1, y, 3, 1, c); A.r(x, y - 1, 1, 3, c); A.p(x - 1, y - 1, A.L(c, .2)); A.p(x + 1, y + 1, A.D(c, .2)); A.p(x, y, cc); };
const knit = (x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) A.p(x + i, y + j, (i + j) % 2 ? c : A.D(c, .1)); };
const HAIR = {rober:'#2a1a10', sydney:'#e4c060', bombero:'#3a2618', guerrillero:'#1e1610', doc:'#5a4030'};

// ======================= GORROS =======================
// c = {id, x, y, w, ex, ey, b}: x,y = esquina de arriba a la izquierda de la cabeza; la cara mira a la derecha
function hat(api, h, c){ A = api; const {r, p, L, D} = A, {x, y, w, ex, ey, b} = c, col = h.col;
  switch (h.id){
  case 'boina': r(x - 2, y - 3, w + 2, 4, col); r(x, y - 5, w - 3, 2, col); r(x + 2, y - 6, w - 8, 1, col); r(x, y - 5, w - 3, 1, L(col, .2)); r(x + 2, y - 6, w - 8, 1, L(col, .28)); r(x - 2, y - 3, 2, 3, D(col, .2)); r(x - 3, y - 2, 2, 2, D(col, .3));
    r(x - 1, y, w, 1, D(col, .45)); for (let i = 0; i < 6; i++) p(x + 1 + i*3, y - 2 + (i % 2), D(col, .12)); r(x + 8, y - 8, 1, 2, D(col, .35)); p(x + 8, y - 8, D(col, .5)); break;
  case 'colectivero': r(x, y - 4, w, 5, col); r(x + 2, y - 6, w - 5, 2, col); r(x + 2, y - 6, w - 5, 1, L(col, .3)); r(x, y - 4, w, 1, L(col, .18)); r(x, y - 4, 2, 5, D(col, .22)); r(x, y, w, 1, '#1a1a1a'); r(x, y - 1, w, 1, '#c8a040'); for (let i = 0; i < w; i += 3) p(x + i, y - 1, '#e8d080');
    r(x + w - 2, y + 1, 8, 2, '#141414'); r(x + w - 2, y + 1, 8, 1, '#3a3a3a'); p(x + w + 5, y + 2, '#2a2a2a'); r(x + w - 7, y - 3, 4, 3, '#e8c040'); r(x + w - 6, y - 2, 2, 1, '#8a6a20'); p(x + 8, y - 7, D(col, .3)); r(x + w - 8, y + 3, 8, 1, 'rgba(0,0,0,.25)'); break;
  case 'casco': r(x - 1, y - 5, w + 1, 6, col); r(x + 1, y - 7, w - 3, 2, col); r(x + 3, y - 8, w - 7, 1, col); r(x + 1, y - 7, w - 3, 1, L(col, .4)); r(x - 1, y - 5, 2, 6, D(col, .22)); r(x + 8, y - 8, 3, 9, L(col, .25)); r(x + 9, y - 8, 1, 9, D(col, .15));
    r(x - 3, y + 1, w + 7, 2, D(col, .12)); r(x - 3, y + 1, w + 7, 1, L(col, .15)); r(x + w + 2, y + 2, 2, 1, D(col, .3)); r(x + 13, y - 4, 4, 3, '#e8e8e8'); r(x + 14, y - 3, 2, 1, '#2a8a3a'); for (let i = 0; i < 4; i++) p(x + 2 + i*5, y - 2 - (i % 2)*2, D(col, .3)); r(x + w - 2, y + 3, 1, 8, '#3a3a3a'); break;
  case 'chambergo': r(x - 5, y, w + 10, 2, col); r(x - 5, y, w + 10, 1, L(col, .15)); r(x - 6, y + 1, 2, 1, D(col, .2)); r(x + w + 4, y + 1, 2, 1, D(col, .2)); r(x + 1, y - 7, w - 3, 7, col); r(x + 2, y - 8, w - 5, 1, col); r(x + 1, y - 7, w - 3, 1, L(col, .22)); r(x + 1, y - 7, 2, 7, D(col, .25));
    r(x + 7, y - 8, 4, 2, D(col, .35)); r(x + 1, y - 3, w - 3, 2, '#1a1208'); p(x + 3, y - 3, '#c8a040'); p(x + 3, y - 2, '#8a6a20'); r(x - 4, y + 2, w + 8, 1, D(col, .45)); break;
  case 'gorroav': r(x - 1, y - 5, w + 1, 7, col); r(x + 1, y - 7, w - 3, 2, col); r(x + 3, y - 8, w - 7, 1, col); r(x + 1, y - 7, w - 3, 1, L(col, .22)); r(x - 1, y - 5, 2, 7, D(col, .25)); r(x + 7, y - 7, 1, 9, D(col, .3)); for (let i = 0; i < 4; i++) p(x + 3 + i*4, y - 3, D(col, .18));
    r(x - 1, y + 1, w + 1, 2, '#e8dcc4'); r(x - 1, y + 1, w + 1, 1, '#f4ecd8'); r(x - 1, y + 3, 6, 6, col); r(x - 1, y + 3, 1, 6, D(col, .3)); r(x - 1, y + 8, 6, 1, '#e8dcc4'); r(x + 4, y + 4, 1, 4, D(col, .35)); p(x + 2, y + 6, '#c8a040'); break;
  case 'paja': r(x - 5, y, w + 10, 2, col); r(x - 5, y, w + 10, 1, L(col, .2)); r(x - 6, y + 1, 1, 1, D(col, .2)); r(x + w + 5, y + 1, 1, 1, D(col, .2)); r(x + 1, y - 6, w - 3, 6, col); r(x + 2, y - 7, w - 5, 1, col); r(x + 1, y - 6, w - 3, 1, L(col, .25));
    for (let j = 0; j < 6; j++) for (let i = 0; i < w - 3; i += 2) p(x + 1 + i + (j % 2), y - 6 + j, D(col, .12)); for (let i = 0; i < w + 10; i += 2) p(x - 5 + i, y + 1, D(col, .15)); r(x + 1, y - 2, w - 3, 2, '#c8282a'); r(x + 1, y - 2, w - 3, 1, '#e04a4a'); r(x - 4, y + 2, w + 8, 1, 'rgba(0,0,0,.25)'); break;
  case 'explorador': r(x - 4, y, w + 8, 2, col); r(x - 4, y, w + 8, 1, L(col, .18)); r(x - 5, y + 2, 2, 1, D(col, .2)); r(x + w + 3, y + 2, 2, 1, D(col, .2)); r(x + 1, y - 6, w - 3, 6, col); r(x + 2, y - 7, w - 5, 1, col); r(x + 1, y - 6, w - 3, 1, L(col, .2)); r(x + 6, y - 7, 4, 2, D(col, .25));
    r(x + 1, y - 2, w - 3, 2, '#5a3a22'); p(x + 3, y - 2, '#c8a040'); r(x - 4, y, 4, 1, D(col, .1)); line(x - 3, y - 1, x + 1, y - 5, D(col, .12)); r(x - 3, y + 2, w + 6, 1, 'rgba(0,0,0,.25)'); break;
  case 'gorraatras': r(x, y - 4, w, 5, col); r(x + 2, y - 6, w - 5, 2, col); r(x + 2, y - 6, w - 5, 1, L(col, .25)); r(x, y - 4, w, 1, L(col, .15)); r(x + w - 2, y - 4, 2, 5, D(col, .2)); r(x - 7, y, 9, 2, col); r(x - 7, y, 9, 1, L(col, .2)); r(x - 7, y + 2, 9, 1, 'rgba(0,0,0,.3)');
    r(x + 1, y - 3, 3, 2, '#e8e4dc'); p(x + 2, y - 3, D(col, .2)); p(x + 8, y - 7, D(col, .4)); for (let i = 0; i < 3; i++) r(x + 6 + i*4, y - 5, 1, 5, D(col, .18)); r(x + w - 6, y - 3, 3, 2, '#e8c040'); break;
  case 'reno': { r(x - 1, y - 1, w + 1, 2, '#5a3a20'); r(x - 1, y - 1, w + 1, 1, '#7a5a34'); for (const [ax, dir] of [[x + 3, -1], [x + w - 5, 1]]){ line(ax, y - 1, ax + dir, y - 8, col, 2); line(ax + dir, y - 5, ax + dir*4, y - 8, col); line(ax + dir, y - 7, ax - dir*2, y - 10, col); p(ax + dir*4, y - 9, L(col, .2)); p(ax - dir*2, y - 11, L(col, .2)); }
    p(x + 7, y - 2, '#e8c040'); p(x + 8, y - 2, '#c89020'); p(x + 12, y - 2, '#e8c040'); break; }
  case 'seda': r(x, y - 4, w, 5, col); r(x + 2, y - 6, w - 5, 2, col); r(x + 2, y - 6, w - 5, 1, L(col, .3)); r(x, y - 4, w, 1, L(col, .2)); r(x + Math.floor(w/2), y - 6, 1, 6, D(col, .5)); p(x + 4, y - 3, '#c8a040'); p(x + w - 5, y - 3, '#c8a040'); r(x - 1, y, w + 1, 1, '#c8a040'); r(x - 1, y - 1, w + 1, 1, '#d8282a');
    const kx = x + Math.floor(w/2) - 1; r(kx, y - 9, 3, 3, '#d8282a'); p(kx + 1, y - 9, '#f05a5a'); r(kx + 1, y - 7, 1, 1, '#a81818'); break;
  case 'vincha': { r(x, y + 1, w, 3, col); r(x, y + 2, w, 1, '#f4f4f4'); r(x, y + 1, w, 1, L(col, .25)); r(x - 2, y + 1, 3, 3, D(col, .2)); const t = b ? 1 : 0; r(x - 4, y + 3 + t, 3, 2, col); r(x - 5, y + 5 + t, 2, 3, col); r(x - 3, y + 4, 2, 4 - t, D(col, .15)); p(x - 5, y + 6 + t, '#f4f4f4'); p(x - 3, y + 6, '#f4f4f4'); break; }
  case 'lana': { r(x, y - 5, w, 6, col); r(x + 2, y - 7, w - 4, 2, col); for (let i = 0; i < w; i += 2) r(x + i, y - 6, 1, 7, D(col, .14)); r(x + 2, y - 7, w - 4, 1, L(col, .2)); r(x - 1, y - 1, w + 1, 4, '#e8e4dc'); r(x - 1, y, w + 1, 1, col); r(x - 1, y + 2, w + 1, 1, D('#e8e4dc', .15)); for (let i = 0; i < w; i += 2) p(x + i, y + 1, D('#e8e4dc', .08));
    el(x + 9, y - 9, 3.3, 3, '#f4f0e8'); for (let i = 0; i < 8; i++) p(x + 7 + (i*3) % 5, y - 11 + (i*2) % 5, i % 2 ? '#ffffff' : '#d8d4cc'); break; }
  case 'galera': r(x - 2, y - 1, w + 4, 2, col); r(x - 2, y - 1, w + 4, 1, L(col, .18)); r(x + 2, y - 13, w - 5, 12, col); r(x + 2, y - 13, w - 5, 1, L(col, .2)); r(x + 3, y - 12, 1, 10, L(col, .14)); r(x + w - 4, y - 12, 1, 11, D(col, .3)); r(x + 2, y - 4, w - 5, 2, '#7a1a22'); r(x + 2, y - 4, w - 5, 1, '#9a2a32'); break;
  case 'espacial': break; // se dibuja encima de todo (hatTop)
  case 'corona': { const g = col; r(x + 1, y - 2, w - 2, 3, g); r(x + 1, y - 2, w - 2, 1, L(g, .35)); r(x + 1, y, w - 2, 1, D(g, .3)); for (let i = 0; i < 5; i++){ const px = x + 1 + i*4; r(px, y - 5, 2, 3, g); p(px, y - 6, g); p(px, y - 6, L(g, .4)); p(px + 1, y - 5, D(g, .2)); el(px + .5, y - 7.4, 1, 1, '#fff0c0'); }
    p(x + 4, y - 1, '#c8202a'); p(x + 9, y - 1, '#2a6ad8'); p(x + 14, y - 1, '#2aa84a'); p(x + 4, y - 2, '#f06a6a'); p(x + 9, y - 2, '#7aaaf8'); p(x + 14, y - 2, '#7ae08a'); break; }
  case 'frigio': r(x - 1, y - 3, w + 1, 4, col); r(x + 3, y - 6, w - 4, 3, col); r(x + 8, y - 8, w - 8, 2, col); r(x + w - 2, y - 7, 3, 5, col); r(x + w, y - 3, 2, 2, col); r(x + 3, y - 6, w - 4, 1, L(col, .22)); r(x + 8, y - 8, w - 8, 1, L(col, .3)); r(x + w + 1, y - 2, 1, 1, D(col, .3)); r(x - 1, y, w + 1, 1, D(col, .35)); r(x - 1, y - 3, 2, 3, D(col, .2));
    el(x + 3.5, y - 1.5, 2, 2, '#75b8f0'); p(x + 3, y - 2, '#ffffff'); p(x + 3, y - 1, '#ffffff'); p(x + 4, y - 2, '#ffffff'); break;
  case 'noel': { r(x + 1, y - 6, w - 2, 6, col); r(x - 3, y - 8, 9, 3, col); r(x - 4, y - 6, 3, 4, col); r(x + 1, y - 6, w - 2, 1, L(col, .2)); r(x - 3, y - 8, 9, 1, L(col, .25)); for (let i = 0; i < 4; i++) p(x + 3 + i*4, y - 4, D(col, .15));
    r(x - 1, y - 1, w + 2, 3, '#f4f2ee'); for (let i = 0; i < w + 2; i++) p(x - 1 + i, y - 2 + (i*7 % 3 === 0 ? 0 : 1), '#f4f2ee'); for (let i = 0; i < 9; i++) p(x + (i*5) % (w + 1), y + (i % 3), i % 2 ? '#ffffff' : '#d8d4ce');
    el(x - 4, y - 1 + (b ? 0 : 1), 2.4, 2.4, '#f4f2ee'); p(x - 5, y - 2 + (b ? 0 : 1), '#ffffff'); p(x - 3, y + (b ? 0 : 1), '#d8d4ce'); break; }
  case 'bruja': { r(x - 6, y - 1, w + 12, 2, col); r(x - 6, y - 1, w + 12, 1, L(col, .2)); r(x - 7, y, 2, 1, D(col, .2)); for (let i = 0; i < 15; i++){ const ww = Math.max(2, Math.round((w - 3)*(1 - i/13))), ox = x + 2 + Math.round((w - 3 - ww)/2) - Math.round(i*i/40); r(ox, y - 2 - i, ww, 1, i % 4 === 1 ? L(col, .08) : col); p(ox, y - 2 - i, D(col, .3)); if (i > 12) r(ox - 1, y - 2 - i, 1, 1, col); }
    r(x - 4, y - 17, 3, 1, col); p(x - 5, y - 16, col); p(x - 4, y - 17, L(col, .2)); r(x + 2, y - 4, w - 4, 2, '#6a2a9a'); r(x + 2, y - 4, w - 4, 1, '#8a4ac0'); r(x + 7, y - 5, 4, 4, '#e8c040'); r(x + 8, y - 4, 2, 2, col); p(x + 7, y - 5, '#fff0a0'); break; }
  case 'calabaza': break; // encima de la cara (hatTop)
  case 'conejo': { r(x + 1, y - 1, w - 2, 2, '#e04a8a'); r(x + 1, y - 1, w - 2, 1, '#f07ab0'); const E = (ex2, tall, lean) => { for (let i = 0; i < tall; i++){ const off = Math.round(lean*i*i/(tall*tall)*3), ww = i > tall - 3 ? 3 : 4; r(ex2 + off, y - 2 - i, ww, 1, '#f4f0ec'); p(ex2 + off, y - 2 - i, '#d8d2cc'); if (i > 1 && i < tall - 2) p(ex2 + 1 + off, y - 2 - i, '#f0a8c0'), p(ex2 + 2 + off, y - 2 - i, '#f4b8cc'); } };
    E(x + 4, 13, -1); E(x + 11, 11, 1.4); break; }
  case 'cotillon': { const cx = x + 10, bt = y - 1; for (let i = 0; i < 13; i++){ const ww = Math.max(1, Math.round(9*(1 - i/13))), ox = cx - Math.floor(ww/2) + Math.round(i*.25); for (let k = 0; k < ww; k++) p(ox + k, bt - i, ((k + i) >> 1) % 3 === 0 ? '#f0d040' : ((k + i) >> 1) % 3 === 1 ? col : '#3ac0e0'); }
    for (let i = 0; i < 5; i++) p(cx + 2 + (i % 3) - 1, bt - 13 - (i >> 1), ['#f0d040','#ffffff','#3ac0e0','#f06aa8','#7ae08a'][i]); r(cx - 5, bt, 11, 1, '#f0d040'); line(cx + 4, bt + 1, x + w - 3, y + 11, 'rgba(240,240,240,.7)'); break; }
  case 'kipa': r(x + 3, y - 2, 10, 2, col); r(x + 5, y - 3, 6, 1, col); r(x + 5, y - 3, 6, 1, L(col, .2)); for (let i = 0; i < 10; i += 2) p(x + 3 + i, y - 1, '#d8dce4'); p(x + 7, y - 2, '#f0f0f4'); p(x + 8, y - 2, '#b8bcc8'); break;
  case 'tirol': { r(x - 2, y - 1, w + 4, 2, col); r(x - 3, y - 3, 3, 3, col); r(x - 2, y - 1, w + 4, 1, L(col, .18)); r(x + 2, y - 8, w - 6, 7, col); r(x + 3, y - 9, w - 8, 1, col); r(x + 2, y - 8, w - 6, 1, L(col, .2)); r(x + 2, y - 8, 2, 7, D(col, .2)); r(x + 8, y - 9, 2, 2, D(col, .3));
    for (let i = 0; i < w - 6; i++) p(x + 2 + i, y - 3, i % 2 ? '#e8e4dc' : '#c8282a'); for (let i = 0; i < 12; i++){ const fx = x + 2 - Math.round(i*.35), fy = y - 3 - i; p(fx, fy, i > 9 ? '#2a2a2a' : '#8a8e94'); p(fx - 1, fy, i > 9 ? '#4a4a4a' : '#d8dce0'); } break; }
  case 'trebol': { r(x - 2, y - 1, w + 4, 2, col); r(x - 2, y - 1, w + 4, 1, L(col, .2)); r(x + 2, y - 12, w - 5, 11, col); r(x + 2, y - 12, w - 5, 1, L(col, .25)); r(x + 3, y - 11, 1, 9, L(col, .15)); r(x + w - 4, y - 11, 1, 10, D(col, .3)); r(x + 2, y - 4, w - 5, 2, '#141414'); r(x + 7, y - 5, 4, 4, '#e8c040'); r(x + 8, y - 4, 2, 2, '#141414');
    const sx = x + w - 6, sy = y - 8; el(sx, sy - 1, 1.3, 1.3, '#5ad06a'); el(sx - 1.4, sy + .6, 1.3, 1.3, '#4ac05a'); el(sx + 1.4, sy + .6, 1.3, 1.3, '#4ac05a'); p(sx, sy + 2, '#2a7a3a'); p(sx + 1, sy + 3, '#2a7a3a'); break; }
  case 'plumas': { const F = ['#e83a8a','#f0d040','#3ac0e0','#7ae08a','#f08a2a','#a04ae0','#e83a3a']; F.forEach((fc, i) => { const a = -2.4 + i*.36, len = 10 + (i % 3)*2, bx = x + 9, by = y - 1; for (let k = 0; k < len; k++){ const fx = Math.round(bx + Math.cos(a)*k*1.1), fy = Math.round(by + Math.sin(a)*k); p(fx, fy, k < len*.3 ? A.D(fc, .2) : fc); if (k > 2 && k < len - 1) p(fx + 1, fy, k > len*.7 ? A.L(fc, .3) : fc); } p(Math.round(bx + Math.cos(a)*len*1.1), Math.round(by + Math.sin(a)*len), '#ffffff'); });
    r(x, y - 1, w, 2, '#e8c040'); r(x, y - 1, w, 1, '#fff0a0'); for (let i = 0; i < 4; i++) p(x + 3 + i*4, y, ['#c8202a','#2a6ad8','#2aa84a','#a04ae0'][i]); break; }
  case 'peluca': break; // va encima (hatTop) porque rodea la cara
  case 'flores': { r(x - 1, y - 1, w + 1, 2, '#3a7a2a'); for (let i = 0; i < 7; i++){ const fx = x + 1 + i*3, fy = y - 2 + (i % 2); if (i % 3 === 1) flower(fx, fy, '#f0d040', '#8a4a10'); else if (i === 3) flower(fx, fy, '#e83a8a', '#6a1a3a'); else { flower(fx, fy, '#f08a1e', '#7a3a08'); p(fx - 1, fy - 1, '#f8b04a'); } }
    for (let i = 0; i < 4; i++) p(x + 2 + i*5, y, '#5aa83a'); break; }
  case 'peregrino': r(x - 3, y - 1, w + 6, 2, col); r(x - 3, y - 1, w + 6, 1, L(col, .2)); for (let i = 0; i < 9; i++){ const ww = w - 2 - Math.round(i/3); r(x + 1 + Math.round(i/6), y - 2 - i, ww, 1, col); } r(x + 1, y - 10, w - 5, 1, L(col, .2)); r(x + 1, y - 4, w - 2, 2, '#4a3a2a'); r(x + 8, y - 6, 5, 5, '#d8dce4'); r(x + 9, y - 5, 3, 3, col); p(x + 8, y - 6, '#ffffff'); break;
  case 'corazones': { r(x + 1, y - 1, w - 2, 1, '#2a2a2a'); r(x + 1, y, 1, 3, '#2a2a2a'); const bo = b ? -1 : 0; for (const [sx, hx2] of [[x + 6, x + 2], [x + 13, x + 11]]){ for (let i = 0; i < 6; i++) p(sx + (i % 2 ? 1 : -1)*(i % 4 === 1 ? 1 : 0), y - 2 - i + (i > 3 ? bo : 0), '#9a9ea4'); heart(hx2, y - 13 + bo, col); } break; }
  } }
// lo que va encima de la cara (casco espacial, calabaza, peluca)
function hatTop(api, h, c){ A = api; const {r, p, L, D} = A, {x, y, w, ex, ey, b} = c;
  if (h.id === 'espacial'){ const cx = x + w/2, cy = y + 5, rx = w/2 + 4, ry = 11; for (let yy = Math.floor(cy - ry); yy <= cy + ry; yy++) for (let xx = Math.floor(cx - rx); xx <= cx + rx; xx++){ const dx = (xx + .5 - cx)/rx, dy = (yy + .5 - cy)/ry, d = dx*dx + dy*dy; if (d > 1 || yy > y + 12) continue; p(xx, yy, d > .82 ? 'rgba(220,236,250,.55)' : 'rgba(170,210,240,.16)'); }
    for (let i = 0; i < 6; i++) p(Math.round(cx - rx*.55 + i*.6), Math.round(cy - ry*.62 + i*.9 - (i > 2 ? (i - 2)*1.4 : 0)), 'rgba(255,255,255,.85)'); r(Math.round(cx + rx*.35), Math.round(cy - ry*.5), 2, 1, 'rgba(255,255,255,.7)');
    r(x - 4, y + 11, w + 8, 3, '#c8ccd4'); r(x - 4, y + 11, w + 8, 1, '#eef0f4'); r(x - 4, y + 13, w + 8, 1, '#8a8e98'); for (let i = 0; i < 4; i++) p(x - 2 + i*7, y + 12, '#5a5e68'); r(x + w - 3, y + 12, 3, 1, '#d83a3a'); }
  if (h.id === 'calabaza'){ const cx = x + w/2, cy = y + 5, col = h.col; for (let yy = y - 3; yy <= y + 12; yy++) for (let xx = x - 3; xx <= x + w + 2; xx++){ const dx = (xx + .5 - cx)/(w/2 + 3), dy = (yy + .5 - cy)/8.6; if (dx*dx + dy*dy > 1) continue; const rib = Math.abs(((xx - x + 30) % 6) - 3) < .6; p(xx, yy, rib ? D(col, .22) : dy < -.5 ? L(col, .18) : dy > .55 ? D(col, .18) : col); }
    r(x + 8, y - 6, 3, 4, '#4a6a22'); r(x + 9, y - 7, 2, 1, '#6a8a32'); p(x + 11, y - 6, '#3a5a1a'); const gl = b ? '#fff080' : '#f8c838', gl2 = b ? '#f0a020' : '#d87a10';
    r(ex - 2, ey - 1, 4, 3, gl2); r(ex - 1, ey - 1, 2, 2, gl); p(ex, ey - 2, gl2); r(ex + 3, ey + 1, 2, 2, gl2); r(x + w - 9, y + 8, 10, 2, gl2); for (let i = 0; i < 5; i++) p(x + w - 9 + i*2, y + 8 + (i % 2), D(col, .25)); r(x + w - 8, y + 9, 8, 1, gl); }
  if (h.id === 'peluca'){ const cx = x + w/2 - 1, cy = y + 3; for (let yy = y - 9; yy <= y + 13; yy++) for (let xx = x - 5; xx <= x + w + 3; xx++){ const dx = (xx + .5 - cx)/(w/2 + 5), dy = (yy + .5 - cy)/11; if (dx*dx + dy*dy > 1) continue; if (xx > x + w - 10 && yy > y + 2) continue; const stripe = Math.floor((xx - x + 40)/4) % 2, curl = hsh(xx, yy, 7) > .6;
      p(xx, yy, stripe ? (curl ? '#d8ecfa' : '#ffffff') : (curl ? '#4a98d8' : '#75b8f0')); } } }

// pelo cuando el gorro reemplaza el casco, la boina o la cofia propia del personaje
function hairUnder(api, id, c){ A = api; const {x, y, w} = c, hc = HAIR[id] || '#2a1a10'; A.r(x, y, w, 3, hc); A.r(x, y + 3, 3, 4, hc); A.r(x + 3, y + 3, 2, 1, hc); A.r(x, y, w, 1, A.L(hc, .15)); }

// ======================= ROPA =======================
// c = {id, x, y, w, h, b, pants}: el torso va de y+12 a y+h; los últimos 4 son pantalón salvo trajes enteros
const ROPA_INFO = {albiceleste:{up:'#75b8f0'}, cuero:{sl:'#24201c', cuff:'#141210'}, poncho:{sl:'#a8201e'}, fabrica:{sl:'#5a6a3a', cuff:'#4a5a2e'}, hawaiana:{up:'#1e8a9a'}, smoking:{sl:'#16161a', cuff:'#f4f4f0'}, overol:{up:'#ecece6'},
  sweater:{sl:'#b0222a', cuff:'#f4f2ee'}, santa:{sl:'#c8222a', cuff:'#f4f2ee', full:true}, esqueleto:{sl:'#141416', bone:'#ecead8', full:true}, chaleco_pascua:{sl:'#f4f2ee'}, januca:{sl:'#1e3a7a', cuff:'#e8ecf4'}, lentejuelas:{sl:'#d8a830', cuff:'#141414'},
  lederhosen:{up:'#d8e4f0', full:true}, chaleco_trebol:{sl:'#f4f2ee'}, arlequin:{sl:'#c8282a', cuff:'#e8c040', full:true}, tang:{sl:'#b8141e', cuff:'#e8c040'}, charro:{sl:'#1a1a1c', cuff:'#c8ccd4'},
  chofer:{sl:'#9ac8e8'}, club:{up:'#f4f6f8'}, inflable:{sl:'#e8781e', cuff:'#1a1a1e'}, trajeesp:{sl:'#eceef2', cuff:'#c8ccd4', full:true}, tunica:{sl:'#6a2a8a', cuff:'#f4f2ee', full:true}, safari:{sl:'#c8b080'}, buzo:{sl:'#5a3a8a', cuff:'#4a2e74'}, granadero:{sl:'#1e2a6a', cuff:'#c8282a'}, tunicabruja:{sl:'#2a2236', full:true}, peregrinor:{sl:'#1e1c1c', cuff:'#f4f2ee'}, corazonesr:{sl:'#f4d0dc'}};
function ropa(api, o, c){ A = api; const {r, p, L, D} = A, {x, y, w, h, b} = c, t = y + 12, inf = ROPA_INFO[o.id] || {}, full = !!inf.full, bot = full ? y + h : y + h - 4, th = bot - t, col = o.col;
  const base = (cl, sp = true) => { r(x, t, w, th, cl); r(x, t, w, 1, L(cl, .2)); r(x, t + 1, 3, th - 1, D(cl, .2)); r(x + w - 1, t + 1, 1, th - 1, L(cl, .08)); if (sp) for (let i = 0; i < 8; i++) p(x + 3 + (i*7) % (w - 4), t + 2 + (i*5) % Math.max(1, th - 3), D(cl, .08)); };
  const pants = () => { if (full) return; const pc = c.pants; r(x, y + h - 4, w, 4, pc); r(x, y + h - 4, w, 1, D(pc, .35)); r(x, y + h - 3, 3, 3, D(pc, .2)); p(x + 10, y + h - 4, '#c8a040'); r(x, y + h - 1, w, 1, D(pc, .3)); };
  switch (o.id){
  case 'albiceleste': base('#f4f6f8', false); for (let i = 0; i < w; i++) if (Math.floor((i + 1)/3) % 2 === 0) r(x + i, t, 1, th, i < 3 ? D(col, .2) : col); r(x, t, w, 1, '#e8ecf0'); r(x + w - 8, t, 6, 1, '#2a2a3a'); r(x + w - 7, t + 1, 4, 1, '#2a2a3a');
    for (let i = 0; i < 3; i++) p(x + w - 7 + i*2, t + 3, '#e8c040'); r(x + w - 7, t + 4, 5, 4, '#f4f6f8'); r(x + w - 6, t + 5, 3, 2, col); r(x, bot - 1, w, 1, D('#f4f6f8', .15)); break;
  case 'cuero': base(col, false); for (let i = 0; i < 14; i++) p(x + 3 + (i*5) % (w - 4), t + 1 + (i*3) % th, i % 3 ? '#3a2e26' : '#4a3e36'); r(x + w - 9, t, 6, 3, '#e8e4dc'); line(x + w - 10, t, x + w - 7, t + 5, '#3e322a', 2); line(x + w - 2, t, x + w - 5, t + 5, '#3e322a', 2);
    r(x + w - 6, t + 3, 1, th - 3, '#b8bcc4'); for (let i = 0; i < th - 3; i += 2) p(x + w - 6, t + 3 + i, '#ffffff'); r(x + 4, t + 7, 5, 1, '#141010'); r(x + 4, t + 4, 1, 3, 'rgba(255,255,255,.18)'); r(x + 12, t + 2, 1, 4, 'rgba(255,255,255,.14)'); r(x, bot - 2, w, 2, '#181210'); break;
  case 'poncho': { const pt = t - 1; r(x - 2, pt, w + 4, bot - pt + 1, col); r(x - 2, pt, w + 4, 1, L(col, .2)); r(x - 2, pt + 1, 3, bot - pt, D(col, .22)); r(x - 2, bot - 5, w + 4, 3, '#141414'); for (let i = 0; i < w + 4; i += 4){ p(x - 1 + i, bot - 4, '#e8e4dc'); p(x + i, bot - 5, col); p(x + i, bot - 3, col); }
    r(x - 2, pt + 3, w + 4, 1, '#141414'); for (let i = 0; i < w + 4; i += 2) p(x - 2 + i, bot + 1, i % 4 ? col : D(col, .3)); r(x + w - 9, pt, 6, 2, '#141414'); for (let i = 0; i < 6; i++) p(x + 2 + i*3, pt + 6 + (i % 2)*3, D(col, .12)); break; }
  case 'fabrica': base(col); r(x - 1, t - 1, 9, 3, D(col, .12)); r(x - 1, t - 1, 9, 1, L(col, .1)); r(x + w - 7, t + 1, 1, 6, '#e8e4dc'); r(x + w - 4, t + 1, 1, 5, '#e8e4dc'); p(x + w - 7, t + 7, '#c8c4bc'); p(x + w - 4, t + 6, '#c8c4bc');
    r(x + 8, t + 7, 10, 5, D(col, .1)); r(x + 8, t + 7, 10, 1, D(col, .25)); r(x + 8, t + 7, 1, 5, D(col, .25)); r(x, bot - 2, w, 2, D(col, .18)); for (let i = 0; i < w; i += 2) p(x + i, bot - 2, D(col, .28)); r(x + 11, t + 2, 4, 3, '#e8e4dc'); r(x + 12, t + 3, 2, 1, '#c8282a'); break;
  case 'hawaiana': base(col, false); for (let i = 0; i < 7; i++){ const fx = x + 3 + (i*7) % (w - 4), fy = t + 2 + (i*5) % (th - 3); r(fx - 1, fy + 2, 3, 1, '#2a8a3a'); p(fx + 2, fy + 1, '#3aa84a'); flower(fx, fy, i % 3 ? '#f05a6a' : '#f8e06a', '#f8d040'); }
    r(x + w - 8, t, 5, 3, '#d6a07c'); line(x + w - 8, t, x + w - 6, t + 4, D(col, .3)); line(x + w - 3, t, x + w - 5, t + 4, D(col, .3)); for (let i = 0; i < 3; i++) p(x + w - 5, t + 6 + i*3, '#f4f0e8'); break;
  case 'smoking': base(col, false); r(x + w - 8, t, 5, th, '#f4f4f0'); for (let i = 0; i < th; i += 3) p(x + w - 6, t + 2 + i, '#c8c8c4'); line(x + w - 10, t, x + w - 8, t + th - 3, '#2e2e36', 2); line(x + w - 1, t, x + w - 3, t + 5, '#2e2e36', 2);
    r(x + w - 9, t, 7, 2, '#0a0a0c'); r(x + w - 7, t, 3, 2, '#2a2a30'); r(x + 3, t + 3, 4, 2, '#f4f4f0'); p(x + 4, t + 3, '#c82a3a'); r(x + 2, t + 9, 6, 1, '#0a0a0c'); r(x + 3, t + 1, 1, th - 2, 'rgba(255,255,255,.1)'); break;
  case 'overol': base('#ecece6', false); const dn = col; r(x + 2, t + 4, w - 3, th - 4, dn); r(x + 2, t + 4, w - 3, 1, L(dn, .2)); r(x + 4, t, 2, 5, dn); r(x + w - 4, t, 2, 5, dn); p(x + 4, t + 4, '#e8c040'); p(x + w - 4, t + 4, '#e8c040'); r(x + 7, t + 6, 7, 5, D(dn, .12)); r(x + 7, t + 6, 7, 1, '#e8c040');
    for (let i = 0; i < 7; i++) p(x + 3 + (i*5) % (w - 4), t + 5 + (i*3) % (th - 5), D(dn, .2)); el(x + 6, t + 13, 2, 1.4, 'rgba(20,16,12,.55)'); el(x + 15, t + 9, 1.5, 1, 'rgba(20,16,12,.5)'); r(x + 2, y + h - 4, w - 3, 4, dn); r(x + 2, y + h - 1, w - 3, 1, D(dn, .3)); for (let i = 0; i < w - 3; i += 2) p(x + 2 + i, y + h - 4, D(dn, .15)); break;
  case 'sweater': knit(x, t, w, th, col); r(x, t, w, 1, L(col, .2)); r(x, t + 3, w, 4, '#1e6a2a'); for (let i = 0; i < w; i += 4){ p(x + i + 1, t + 4, '#ffffff'); p(x + i, t + 5, '#ffffff'); p(x + i + 2, t + 5, '#ffffff'); p(x + i + 1, t + 6, '#ffffff'); }
    for (let i = 0; i < w; i += 2) p(x + i, t + 2, '#ffffff'), p(x + i + 1, t + 7, '#ffffff'); const tx = x + 12, ty = t + 8; for (let i = 0; i < 5; i++) r(tx - i, ty + i, i*2 + 1, 1, '#2a8a3a'); p(tx, ty - 1, '#f0d040'); p(tx - 2, ty + 3, '#f04a4a'); p(tx + 2, ty + 2, '#3ac0e0'); r(tx, ty + 5, 1, 1, '#6a4a2a'); r(x, bot - 2, w, 2, '#1e6a2a'); for (let i = 0; i < w; i += 2) p(x + i, bot - 2, '#ffffff'); break;
  case 'santa': base(col, false); r(x, t, w, 2, '#f4f2ee'); r(x + w - 6, t, 3, th, '#f4f2ee'); for (let i = 0; i < th; i++) p(x + w - 6 + (i % 2)*2, t + i, '#ffffff'); r(x, t + 9, w, 3, '#141414'); r(x + w - 9, t + 8, 5, 5, '#e8c040'); r(x + w - 8, t + 9, 3, 3, '#141414'); r(x, bot - 2, w, 2, '#f4f2ee'); r(x + 9, bot - 2, 1, 2, D(col, .4));
    for (let i = 0; i < w; i += 2) p(x + i, bot - 2, '#d8d4ce'); r(x + 1, t + 3, 1, 5, L(col, .15)); break;
  case 'esqueleto': { base(col, false); const bc = '#ecead8', sx = x + w - 6; r(sx, t + 1, 2, 9, bc); for (let i = 0; i < 4; i++){ const ry = t + 2 + i*2; line(sx - 1, ry, x + 2, ry + 1, bc); line(sx + 2, ry, x + w - 1, ry, bc); } r(x + 6, t + 11, 9, 2, bc); r(x + 5, t + 13, 3, 2, bc); r(x + 13, t + 13, 3, 2, bc); p(x + 10, t + 12, col);
    r(x + 5, t + 15, 2, th - 15, bc); r(x + 13, t + 15, 2, th - 15, bc); p(x + 5, bot - 1, A.D(bc, .2)); for (let i = 0; i < 6; i++) p(x + 2 + (i*7) % (w - 3), t + 1 + (i*4) % th, '#2a2a2e'); break; }
  case 'chaleco_pascua': base('#f4f2ee', false); r(x, t, w - 9, th, col); r(x + w - 3, t, 3, th, col); r(x, t, w, 1, L(col, .25)); r(x, t + 1, 3, th - 1, D(col, .2)); const eg = [['#f8d0e0','#e06aa0'],['#c8f0d8','#3ab06a'],['#fff0b0','#e0a020'],['#c8e0ff','#3a7ad8']];
    for (let i = 0; i < 4; i++){ const ex2 = x + 3 + (i % 2)*5, ey2 = t + 3 + (i >> 1)*6; el(ex2, ey2, 1.6, 2.2, eg[i][0]); p(ex2 - 1, ey2, eg[i][1]); p(ex2, ey2 - 1, eg[i][1]); p(ex2, ey2 + 1, eg[i][1]); } for (let i = 0; i < 4; i++) p(x + w - 9, t + 2 + i*3, '#e8c040'); break;
  case 'januca': { knit(x, t, w, th, col); r(x, t, w, 1, L(col, .2)); r(x, t + 2, w, 1, '#e8ecf4'); r(x, t + 9, w, 1, '#e8ecf4'); for (let i = 2; i < w; i += 6) davidStar(x + i, bot - 3, '#e8ecf4'); const mx = x + 10, my = t + 7;
    r(mx - 6, my, 13, 1, '#e8c040'); for (let i = 0; i < 9; i++){ const cx2 = mx - 6 + Math.round(i*1.5), tall = i === 4 ? 4 : 3; r(cx2, my - tall, 1, tall, i === 4 ? '#f0f0f4' : '#d8dce4'); p(cx2, my - tall - 1, b ? '#ffd040' : '#ff9a20'); } r(mx, my + 1, 1, 2, '#e8c040'); r(mx - 2, my + 3, 5, 1, '#e8c040'); break; }
  case 'lentejuelas': base('#141414', false); r(x + w - 8, t, 5, th, '#141414'); for (let j = 0; j < th; j++) for (let i = 0; i < w; i++){ if (i > w - 9 && i < w - 3) continue; const v = hsh(i, j + (b ? 3 : 0), 5); p(x + i, t + j, v > .93 ? '#ffffff' : v > .7 ? '#f8e070' : v > .35 ? col : D(col, .25)); }
    line(x + w - 10, t, x + w - 8, t + th - 2, '#8a6a20', 2); line(x + w - 1, t, x + w - 3, t + 5, '#8a6a20', 2); r(x + w - 7, t, 3, 2, '#e8e4dc'); break;
  case 'lederhosen': { base('#e8eef4', false); for (let j = 0; j < 10; j++) for (let i = 0; i < w; i++) if ((i % 4 < 2) !== (j % 4 < 2)) p(x + i, t + j, '#b8cce0'); const lc = col; r(x, t + 10, w, th - 10, lc); r(x, t + 10, w, 1, L(lc, .2)); r(x, t + 10, 3, th - 10, D(lc, .2)); r(x + 4, t, 2, 11, lc); r(x + w - 5, t, 2, 11, lc); r(x + 4, t + 4, w - 7, 2, lc);
    r(x + 8, t + 4, 5, 2, '#3a7a3a'); p(x + 10, t + 4, '#e8c040'); p(x + 9, t + 5, '#f0f0f0'); p(x + 11, t + 5, '#f0f0f0'); r(x + 9, y + h - 3, 1, 3, D(lc, .35)); for (let i = 0; i < w; i += 3) p(x + i, y + h - 2, D(lc, .2)); r(x + 2, t + 12, 4, 3, D(lc, .15)); break; }
  case 'chaleco_trebol': base('#f4f2ee', false); r(x, t, w - 8, th, col); r(x + w - 3, t, 3, th, col); r(x, t, w, 1, L(col, .25)); r(x, t + 1, 3, th - 1, D(col, .2)); for (let i = 0; i < 4; i++) p(x + w - 8, t + 2 + i*3, '#e8c040'); r(x + w - 7, t, 3, 2, col);
    for (let i = 0; i < 3; i++){ const sx = x + 4 + i*4, sy = t + 4 + (i % 2)*5; p(sx, sy - 1, '#7ae08a'); p(sx - 1, sy, '#7ae08a'); p(sx + 1, sy, '#7ae08a'); p(sx, sy + 1, '#1e5a2a'); } break;
  case 'arlequin': { const C = ['#c8282a','#141414','#e8c040','#2a5ad8']; for (let j = 0; j < th; j++) for (let i = 0; i < w; i++){ const u = i + j, v = i - j + 40, k = (Math.floor(u/4) + Math.floor(v/4)) % 2, kk = (Math.floor(u/4) % 2)*2 + k; p(x + i, t + j, (u % 4 === 0 || v % 4 === 0) ? '#e8c040' : C[kk % 4]); }
    r(x - 1, t - 1, w + 2, 2, '#f4f2ee'); for (let i = 0; i < w + 2; i += 2) p(x - 1 + i, t + 1, '#d8d4ce'); r(x, t + 1, 3, th - 1, 'rgba(0,0,0,.2)'); break; }
  case 'tang': { base(col, false); for (let i = 0; i < 5; i++){ const cx2 = x + 3 + (i*5) % (w - 4), cy2 = t + 3 + (i*4) % (th - 4); el(cx2, cy2, 1.8, 1.8, '#d8a830'); p(cx2, cy2, col); p(cx2 - 1, cy2 + 1, '#f0d070'); } r(x + w - 9, t - 1, 8, 2, col); r(x + w - 9, t - 1, 8, 1, '#e8c040');
    line(x + w - 3, t + 1, x + w - 8, t + th - 2, '#e8c040'); for (let i = 0; i < 4; i++){ const by = t + 3 + i*3, bx = x + w - 4 - Math.round(i*1.2); r(bx - 1, by, 3, 1, '#f0d070'); p(bx + 1, by + 1, '#c89020'); } r(x, bot - 1, w, 1, '#e8c040'); break; }
  case 'chofer': base(col); r(x + w - 9, t, 7, 2, '#f4f6f8'); r(x + w - 6, t + 1, 2, th - 3, '#1e2a4a'); p(x + w - 6, t + 1, '#2e3a6a'); r(x + w - 7, t + th - 3, 4, 1, '#1e2a4a'); r(x + 3, t + 3, 5, 4, D(col, .1)); r(x + 3, t + 3, 5, 1, D(col, .25)); p(x + 4, t + 2, '#2a5ad8'); r(x + 5, t + 2, 1, 3, '#c8282a');
    for (let i = 0; i < 3; i++) p(x + w - 3, t + 3 + i*3, '#f4f6f8'); r(x - 1, t, 4, 2, '#1e2a4a'); break;
  case 'club': { base('#f4f6f8', false); for (let j = 0; j < th; j++){ const bx = x + w - 4 - Math.round(j*(w - 6)/th); r(bx - 2, t + j, 5, 1, j < 1 ? L(col, .2) : col); } r(x + w - 9, t, 7, 2, col); r(x + w - 8, t + 1, 5, 1, D(col, .3)); r(x + 3, t + 3, 3, 3, '#141414'); p(x + 4, t + 4, '#e8c040');
    r(x, bot - 1, w, 1, D('#f4f6f8', .15)); for (let i = 0; i < w; i += 3) p(x + i, bot - 1, col); break; }
  case 'inflable': base(col, false); for (let j = t + 2; j < bot; j += 3){ r(x, j, w, 1, D(col, .28)); for (let i = 0; i < w; i += 5) p(x + i + 2, j - 1, L(col, .18)); } r(x + w - 6, t, 1, th, '#c8ccd4'); r(x + w - 9, t - 1, 8, 3, '#1a1a1e'); r(x + w - 9, t - 1, 8, 1, '#3a3a40'); p(x + w - 6, t + 3, '#ffffff'); r(x, bot - 1, w, 1, '#1a1a1e'); break;
  case 'trajeesp': base(col, false); for (let i = 0; i < 10; i++) p(x + 2 + (i*7) % (w - 3), t + 2 + (i*5) % (th - 3), D(col, .1)); r(x + w - 12, t + 3, 9, 6, '#3a4a5a'); r(x + w - 12, t + 3, 9, 1, '#5a6a7a'); p(x + w - 10, t + 5, '#f04a4a'); p(x + w - 8, t + 5, '#3ae07a'); p(x + w - 6, t + 5, '#f0d040'); r(x + w - 11, t + 7, 6, 1, '#7ac8f0');
    r(x + 2, t + 3, 5, 3, '#75b8f0'); r(x + 2, t + 4, 5, 1, '#f4f6f8'); p(x + 4, t + 4, '#e8c040'); r(x, t + th - 9, w, 2, '#8a8e98'); r(x, t + th - 9, w, 1, '#c8ccd4'); r(x + 8, t + th - 9, 3, 2, '#e8c040'); r(x, t - 1, w, 2, '#c8ccd4'); for (let i = 0; i < w; i += 3) p(x + i, t, '#8a8e98'); break;
  case 'tunica': base(col, false); for (let i = 0; i < 8; i++) p(x + 3 + (i*7) % (w - 4), t + 4 + (i*5) % (th - 5), L(col, .15)); r(x + w - 6, t, 2, th, '#e8c040'); r(x + w - 6, t, 1, th, '#f8e070'); r(x - 1, t - 1, w + 2, 4, '#f4f2ee');
    for (let i = 0; i < w + 2; i += 3) p(x - 1 + i, t + (i % 2) + 1, '#141414'); r(x, bot - 2, w, 2, '#f4f2ee'); for (let i = 1; i < w; i += 4) p(x + i, bot - 1, '#141414'); r(x + 4, t + 6, 3, 3, '#e8c040'); p(x + 5, t + 7, '#c82a3a'); break;
  case 'safari': base(col); for (const px2 of [x + 3, x + w - 12]){ r(px2, t + 3, 5, 5, D(col, .1)); r(px2, t + 3, 5, 2, D(col, .2)); p(px2 + 2, t + 4, '#5a3a22'); } for (let i = 0; i < 4; i++) p(x + w - 5, t + 2 + i*3, '#5a3a22'); r(x + w - 8, t, 6, 2, L(col, .15)); line(x + w - 8, t, x + w - 6, t + 3, D(col, .3));
    r(x, bot - 3, w, 2, '#5a3a22'); r(x + 8, bot - 3, 3, 2, '#c8a040'); r(x + 2, t + 1, 2, 1, '#6a7a3a'); break;
  case 'buzo': base(col, false); r(x - 2, t - 2, 9, 4, D(col, .18)); r(x - 2, t - 2, 9, 1, L(col, .12)); r(x - 2, t + 1, 2, 3, D(col, .3)); r(x + w - 7, t + 1, 1, 6, '#f4f2ee'); r(x + w - 4, t + 1, 1, 5, '#f4f2ee'); p(x + w - 7, t + 7, '#d8d4ce'); p(x + w - 4, t + 6, '#d8d4ce');
    r(x + 4, bot - 7, w - 8, 5, D(col, .12)); r(x + 4, bot - 7, w - 8, 1, D(col, .3)); r(x + 4, bot - 7, 1, 5, D(col, .3)); r(x + w - 5, bot - 7, 1, 5, D(col, .3)); r(x, bot - 2, w, 2, D(col, .2)); for (let i = 0; i < w; i += 2) p(x + i, bot - 2, D(col, .3)); r(x + 8, t + 3, 5, 3, '#f0d040'); p(x + 10, t + 4, col); break;
  case 'granadero': base(col, false); r(x + w - 9, t, 6, th, '#c8282a'); r(x + w - 9, t, 6, 1, '#e04a4a'); for (let i = 0; i < 4; i++){ p(x + w - 8, t + 2 + i*3, '#e8c040'); p(x + w - 5, t + 2 + i*3, '#e8c040'); } r(x + w - 10, t - 1, 9, 2, '#c8282a'); r(x + w - 10, t - 1, 9, 1, '#e8c040');
    line(x + 1, t + 1, x + w - 10, t + th - 2, '#f4f2ee', 2); r(x - 1, t, 4, 2, '#e8c040'); for (let i = 0; i < 3; i++) p(x - 1 + i, t + 2, '#c8a020'); r(x, bot - 2, w, 2, '#f4f2ee'); break;
  case 'tunicabruja': base(col, false); for (let i = 0; i < 6; i++) star(x + 3 + (i*7) % (w - 4), t + 4 + (i*6) % (th - 8), '#8a6ad8'); r(x, t + 9, w, 2, '#7a3a9a'); r(x + 8, t + 9, 3, 2, '#e8c040'); for (let i = 0; i < w; i += 3){ p(x + i, bot, D(col, .2)); p(x + i + 1, bot + 1, D(col, .3)); }
    r(x + w - 9, t - 1, 8, 2, '#141018'); r(x + w - 6, t + 1, 2, 2, '#7a3a9a'); break;
  case 'peregrinor': base(col, false); r(x + w - 12, t - 1, 11, 4, '#f4f2ee'); r(x + w - 12, t + 2, 11, 1, '#d8d4ce'); r(x + w - 7, t + 3, 1, 2, '#d8d4ce'); for (let i = 0; i < 3; i++) p(x + w - 4, t + 5 + i*3, '#8a8a8a');
    r(x, bot - 5, w, 3, '#3a2a1a'); r(x, bot - 5, w, 1, '#5a4a32'); r(x + w - 10, bot - 6, 5, 5, '#c8a040'); r(x + w - 9, bot - 5, 3, 3, '#3a2a1a'); r(x + 2, t + 4, 1, th - 8, 'rgba(255,255,255,.08)'); break;
  case 'corazonesr': base(col); for (let i = 0; i < 8; i++){ const hx = x + 3 + (i*7) % (w - 5), hy = t + 3 + (i*5) % (th - 4); p(hx, hy, '#e0304a'); p(hx + 2, hy, '#e0304a'); r(hx, hy + 1, 3, 1, '#e0304a'); p(hx + 1, hy + 2, '#a81830'); }
    r(x + w - 9, t, 7, 2, '#f4f2ee'); line(x + w - 9, t, x + w - 6, t + 3, '#e8a0b4'); line(x + w - 2, t, x + w - 5, t + 3, '#e8a0b4'); for (let i = 0; i < 3; i++) p(x + w - 5, t + 5 + i*3, '#f4f2ee'); break;
  case 'charro': base(col, false); for (let i = 0; i < th - 2; i += 2){ p(x + w - 9, t + 2 + i, '#d8dce4'); p(x + w - 3, t + 2 + i, '#d8dce4'); } r(x + w - 8, t, 4, 3, '#f4f2ee'); r(x + w - 8, t + 2, 4, 1, '#c82a2a');
    for (let i = 0; i < 3; i++) flower(x + 4 + i*3, t + 4 + (i % 2)*3, i % 2 ? '#f0901e' : '#e83a8a', '#f0d040'); r(x + 3, t + 9, 10, 1, '#3a6a2a'); r(x, bot - 2, w, 1, '#c8ccd4'); break;
  }
  pants(); }

// ======================= ACCESORIOS =======================
// atrás del cuerpo (se dibuja antes que el cuerpo)
function accBack(api, a, c){ A = api; const {r, p, L, D} = A, {x, y, w, h, b} = c;
  switch (a.id){
  case 'capa': { const col = a.col, ly = y + h + 1, k = b ? 1 : 0; for (let j = y + 11; j <= ly; j++){ const f = (j - y - 11)/(ly - y - 11), wl = Math.round(3 + f*6 + (j % 3 === 0 ? k : 0)); r(x - wl, j, wl + 3, 1, f > .85 && (j + k) % 2 ? D(col, .2) : col); p(x - wl, j, D(col, .35)); if (f > .15) p(x - wl + 2, j, L(col, .12)); }
    r(x - 2, y + 11, 3, ly - y - 11, '#c8a040'); r(x - 1, y + 11, 1, ly - y - 11, '#e8c860'); break; }
  case 'bandera': { const px = x - 2, top = y - 14; r(px, top, 1, y + h - top, '#8a8e94'); p(px, top - 1, '#e8c040'); r(px - 1, top - 2, 3, 1, '#e8c040'); const fw = 12, fh = 9;
    for (let j = 0; j < fh; j++) for (let i = 1; i <= fw; i++){ const wy = Math.round(Math.sin(i*.55 + (b ? 1.4 : 0))*1.1*(i/fw)), band = j < 3 ? 0 : j < 6 ? 1 : 2, cl = band === 1 ? '#f4f6f8' : '#75b8f0'; p(px - i, top + j + wy, (i + j) % 5 === 0 ? D(cl, .06) : cl); }
    const sx = px - 6, sy = top + 4 + Math.round(Math.sin(6*.55 + (b ? 1.4 : 0))*.66); p(sx, sy, '#e8a020'); p(sx - 1, sy, '#f0c040'); p(sx + 1, sy, '#f0c040'); p(sx, sy - 1, '#f0c040'); p(sx, sy + 1, '#f0c040'); break; }
  case 'mochila': { const bx = x - 9, by = y + 9, bw = 10, bh = h - 10; r(bx, by, bw, bh, '#4a6a3a'); r(bx, by, bw, 1, L('#4a6a3a', .25)); r(bx, by + 1, 2, bh - 1, D('#4a6a3a', .25)); r(bx - 1, by + 7, 4, 7, '#3a5a2e'); r(bx - 1, by + 7, 4, 1, L('#3a5a2e', .2)); r(bx + 3, by + 3, 6, 1, '#e86a1e'); r(bx + 3, by + 9, 6, 1, '#e86a1e');
    el(bx + 5, by - 2, 6, 2.2, '#2a6ab0'); r(bx, by - 3, 11, 1, L('#2a6ab0', .3)); r(bx + 2, by - 4, 1, 5, '#141414'); r(bx + 8, by - 4, 1, 5, '#141414'); el(bx + 9, by + bh - 4, 1.4, 2, '#c8ccd4'); p(bx + 9, by + bh - 4, '#4a6a3a'); break; }
  case 'vianda': { const vx = x - 8, vy = y + h - 13; r(vx, vy, 8, 6, '#a8acb4'); r(vx, vy, 8, 1, '#d8dce4'); r(vx, vy + 2, 8, 1, '#8a8e94'); r(vx, vy + 1, 1, 5, '#8a8e94'); r(vx + 2, vy - 2, 4, 1, '#5a5e64'); p(vx + 2, vy - 1, '#5a5e64'); p(vx + 5, vy - 1, '#5a5e64'); p(vx + 6, vy + 4, '#c8282a'); r(vx + 1, vy + 6, 7, 1, 'rgba(0,0,0,.25)'); break; }
  case 'termo': { const tx = x - 6, ty = y + h - 17; r(tx, ty, 5, 13, a.col); r(tx, ty, 5, 1, L(a.col, .3)); r(tx, ty + 1, 1, 12, D(a.col, .25)); r(tx + 3, ty + 2, 1, 9, L(a.col, .2)); r(tx - 1, ty - 3, 7, 3, '#1a1a1e'); r(tx - 1, ty - 3, 7, 1, '#3a3a40'); r(tx + 1, ty - 4, 3, 1, '#8a8e94'); r(tx, ty + 9, 5, 1, '#e8c040'); r(tx, ty + 12, 5, 1, D(a.col, .35)); break; }
  case 'tanque': { const kx = x - 8, ky = y + 9, kh = h - 11; r(kx, ky, 6, kh, '#c8ccd4'); r(kx, ky, 6, 1, '#f0f2f4'); r(kx, ky + 1, 1, kh - 1, '#8a8e98'); r(kx + 4, ky + 2, 1, kh - 4, '#eef0f4'); r(kx + 1, ky - 3, 4, 3, '#3a3a40'); r(kx + 2, ky - 4, 2, 1, '#8a8e94'); r(kx, ky + 5, 6, 2, '#2a5ad8'); p(kx + 2, ky + 5, '#f4f6f8');
    line(kx + 3, ky - 4, x + 2, y + 6, '#3a3a40'); line(kx + 3, ky - 4, x + 2, y + 6, '#3a3a40'); break; }
  case 'regalos': { const sx = x - 6, sy = y + 10; el(sx, sy + 6, 6, 7.5, '#8a5a2e'); el(sx - 1.5, sy + 4, 3, 4, '#a8743e'); for (let i = 0; i < 6; i++) p(sx - 4 + i*1.6 | 0, sy + 9 + (i % 2), '#6a4220'); r(sx - 2, sy - 3, 5, 2, '#5a3a1a');
    r(sx - 5, sy - 4, 5, 4, '#2a8a3a'); r(sx - 3, sy - 4, 1, 4, '#e8c040'); r(sx + 1, sy - 6, 5, 5, '#c8282a'); r(sx + 3, sy - 6, 1, 5, '#f4f2ee'); r(sx + 1, sy - 4, 5, 1, '#f4f2ee'); p(sx + 2, sy - 7, '#f4f2ee'); p(sx + 4, sy - 7, '#f4f2ee'); break; }
  case 'balde': { const kx = x - 7, ky = y + h - 10; for (let i = 0; i < 7; i++) p(kx - 2 + i, ky - 4 + (i === 0 || i === 6 ? 2 : i === 1 || i === 5 ? 0 : -1), '#2a2a2a'); el(kx + 1, ky + 3, 5, 4.2, '#e8781e'); el(kx - 1, ky + 2, 2, 2, '#f8a04a'); r(kx - 4, ky - 1, 10, 1, '#c85a10');
    p(kx - 1, ky + 2, '#2a1a0a'); p(kx + 2, ky + 2, '#2a1a0a'); r(kx - 1, ky + 4, 4, 1, '#2a1a0a'); p(kx, ky + 5, '#2a1a0a'); p(kx - 3, ky - 2, '#f04a9a'); p(kx, ky - 2, '#3ac0e0'); p(kx + 3, ky - 2, '#f0d040'); break; }
  case 'escoba': { const sx = x + 4, sy = y + h + 1, ex2 = x - 9, ey2 = y - 9; line(sx, sy, ex2, ey2, '#8a5a2e', 2); line(sx, sy, ex2, ey2, '#8a5a2e'); p(ex2, ey2 - 1, '#5a3a1a');
    for (let i = 0; i < 7; i++) line(sx - 1, sy - 2, sx + 2 + i - 3, sy + 5, i % 2 ? '#c8a040' : '#e8c860'); r(sx - 3, sy - 3, 5, 2, '#7a3a9a'); break; }
  case 'pretzel': { const px2 = x - 7, py2 = y + h - 12, C = '#a8642a', H = '#c88a4a'; const pts = [[0,3],[1,1],[3,0],[5,1],[6,3],[5,5],[3,6],[1,5],[0,3],[2,7],[4,9],[6,7],[8,5],[7,3],[5,3]]; for (const [ax, ay] of [[0,0],[6,0]]) for (let i = 0; i < 9; i++){ const t2 = i/8*6.283; p(Math.round(px2 + ax + 3 + Math.cos(t2)*3), Math.round(py2 + ay + 3 + Math.sin(t2)*3), i % 3 ? C : H); }
    line(px2 + 1, py2 + 5, px2 + 9, py2 + 10, C, 2); line(px2 + 11, py2 + 5, px2 + 3, py2 + 10, C, 2); for (let i = 0; i < 6; i++) p(px2 + 2 + i*2, py2 + 2 + (i % 3)*3, '#f4f2ee'); break; }
  case 'olla': { const kx = x - 7, ky = y + h - 9; el(kx, ky + 3, 5, 4, '#1a1a1e'); el(kx - 1.5, ky + 2, 2, 2, '#3a3a40'); r(kx - 5, ky - 1, 11, 2, '#2a2a30'); r(kx - 5, ky - 1, 11, 1, '#4a4a52');
    for (let i = 0; i < 9; i++){ const cx2 = kx - 4 + i, cy2 = ky - 2 - Math.round(Math.sin(i/8*3.14)*3) - (i % 2); r(cx2, cy2, 2, 1, i % 3 ? '#e8c040' : '#f8e070'); p(cx2, cy2 + 1, '#c89020'); } p(kx + 6, ky + 6, '#1a1a1e'); p(kx - 6, ky + 6, '#1a1a1e'); break; }
  case 'cuerno': { const kx = x - 10, ky = y + h - 12; for (let i = 0; i < 10; i++){ const rr = 1 + i*.38, cx2 = kx + 12 - i, cy2 = ky + 4 + Math.round(Math.sin(i*.35)*1.5); for (let j = -Math.ceil(rr); j <= Math.ceil(rr); j++) p(cx2, cy2 + j, (i + j) % 2 ? '#c8a060' : '#a8783a'); }
    el(kx + 1, ky + 3, 1.6, 1.6, '#c8282a'); el(kx + 2, ky + 6, 1.4, 1.4, '#f0d040'); el(kx, ky + 7, 1.2, 1.4, '#7a3a9a'); p(kx + 1, ky + 1, '#3a8a2a'); el(kx - 1, ky + 4, 1.2, 1.2, '#e8781e'); break; }
  case 'mate': { const mx = x - 5, my = y + h - 11; el(mx, my + 4, 3.6, 4.2, '#7a4a2a'); el(mx - .8, my + 3, 2, 2.6, '#9a6a3e'); r(mx - 3, my, 7, 2, '#c8ccd4'); r(mx - 3, my, 7, 1, '#f0f2f4'); r(mx - 2, my - 1, 5, 1, '#5a8a2a'); p(mx - 1, my - 2, '#7aa83a');
    line(mx + 1, my - 1, mx + 3, my - 8, '#d8dce4'); p(mx + 3, my - 8, '#a8acb4'); p(mx + 4, my - 9, '#a8acb4'); for (let i = 0; i < 4; i++) p(mx - 2 + i*2, my + 5, '#5a3418'); break; }
  case 'farol': { line(x - 1, y + 13, x - 9, y - 6, '#8a6a3a'); const lx = x - 9, ly = y - 4 + (b ? 0 : 1); r(lx, ly - 1, 1, 2, '#2a2a2a'); el(lx, ly + 5, 4.2, 4.4, '#d8282a'); for (let i = -3; i <= 3; i += 2) r(lx + i, ly + 2, 1, 7, '#a8141a'); el(lx, ly + 5, 1.6, 2.8, '#f86a3a');
    r(lx - 2, ly + 1, 5, 1, '#e8c040'); r(lx - 2, ly + 9, 5, 1, '#e8c040'); r(lx, ly + 10, 1, 3, '#e8c040'); p(lx - 1, ly + 12, '#d8282a'); p(lx + 1, ly + 12, '#d8282a'); break; }
  case 'globo': { const gx = x - 12, gy = y - 17 + (b ? 0 : 1); for (let i = 0; i < 26; i++){ const t2 = i/25; p(Math.round(gx + 4 + (x - 1 - gx - 4)*t2 + Math.sin(t2*6)*1.2), Math.round(gy + 9 + (y + 12 - gy - 9)*t2), '#e8e4dc'); }
    const P = ['.###.###.','#########','#########','#########','.#######.','..#####..','...###...','....#....']; P.forEach((row, j) => [...row].forEach((q, i) => { if (q === '#') p(gx + i, gy + j, j < 2 && i < 4 ? L(a.col, .25) : i > 5 || j > 4 ? D(a.col, .2) : a.col); })); r(gx + 1, gy + 1, 2, 1, '#ffffff'); p(gx + 1, gy + 2, '#ffd8e0'); break; }
  case 'canasta': { const kx = x - 7, ky = y + h - 10; for (let i = 0; i < 6; i++) p(kx + 1 + i, ky - 3 + (i === 0 || i === 5 ? 2 : i === 1 || i === 4 ? 0 : -1), '#a8783a'); el(kx + 1, ky + 1, 1.4, 1.8, '#f8b0d0'); el(kx + 4, ky, 1.4, 1.8, '#b8e8f8'); el(kx + 6, ky + 1, 1.4, 1.8, '#f8e890'); r(kx - 1, ky + 1, 10, 1, '#6aba4a');
    for (let j = 0; j < 5; j++) for (let i = 0; i < 9; i++) p(kx - 1 + i + (j > 3 ? (i < 1 || i > 7 ? 1 : 0) : 0), ky + 2 + j, (i + j) % 2 ? '#c89a52' : '#a8783a'); break; }
  } }
// adelante del cuerpo (después de la cara y la ropa)
function accFront(api, a, c){ A = api; const {r, p, L, D} = A, {id, x, y, w, h, ex, ey, b} = c;
  switch (a.id){
  case 'escarapela': { const cx = x + w - 15, cy = y + 16; r(cx - 1, cy + 2, 1, 4, '#75b8f0'); r(cx + 1, cy + 2, 1, 4, '#f4f6f8'); p(cx - 1, cy + 6, '#4a98d8'); el(cx, cy, 2.6, 2.6, '#75b8f0'); el(cx, cy, 1.6, 1.6, '#f4f6f8'); p(cx, cy, '#75b8f0'); p(cx - 2, cy - 1, '#a8d8ff'); break; }
  case 'soldar': r(x, ey, ex - x - 2, 1, '#1a1a1a'); r(x + 3, ey - 1, 3, 3, '#2a2a2a'); r(ex - 2, ey - 2, 7, 5, '#1a1a1a'); r(ex - 1, ey - 1, 5, 3, '#2a6a4a'); r(ex - 1, ey - 1, 2, 1, '#7ae0b0'); p(ex + 3, ey + 1, '#1a4a3a'); r(ex - 2, ey - 2, 7, 1, '#3a3a3a'); break;
  case 'aviador': r(x + 2, ey - 1, ex - x - 3, 1, '#c8a040'); r(ex - 2, ey - 2, 6, 1, '#e8c860'); r(ex - 2, ey - 1, 1, 4, '#c8a040'); r(ex + 3, ey - 1, 1, 3, '#c8a040'); r(ex - 1, ey - 1, 4, 2, '#3a2a1e'); r(ex - 1, ey + 1, 4, 1, '#6a4a2a'); r(ex, ey + 2, 2, 1, '#8a6a3a'); p(ex, ey - 1, '#a8a8a8'); r(ex - 2, ey + 3, 1, 1, '#c8a040'); break;
  case 'estrella': { r(x + 2, ey, ex - x - 3, 1, '#d83a9a'); const sx = ex + 1, sy = ey + 1; for (const [dx, dy] of [[0,-3],[-1,-2],[0,-2],[1,-2],[-3,-1],[-2,-1],[-1,-1],[0,-1],[1,-1],[2,-1],[3,-1],[-2,0],[-1,0],[0,0],[1,0],[2,0],[-2,1],[-1,1],[1,1],[2,1],[-3,2],[-2,2],[2,2],[3,2]]) p(sx + dx, sy + dy, (dx + dy + (b ? 1 : 0)) % 3 === 0 ? '#fff6c0' : '#f0c83a');
    p(sx, sy, '#3a1a4a'); p(sx - 1, sy, '#4a2a6a'); p(sx + 1, sy - 1, '#ffffff'); break; }
  case 'guiat': { const gx = x + 3, gy = y + 14; r(gx, gy, 5, 7, '#e8c040'); r(gx, gy, 5, 1, '#f8e070'); r(gx, gy + 2, 5, 1, '#c8282a'); r(gx + 1, gy + 4, 3, 1, '#2a2a30'); p(gx + 1, gy + 5, '#2a2a30'); p(gx + 3, gy + 5, '#2a2a30'); r(gx - 1, gy + 3, 7, 1, 'rgba(0,0,0,.25)'); break; }
  case 'monoculo': { for (let k = 0; k < 10; k++){ const a2 = k/10*6.283; p(Math.round(ex + .5 + Math.cos(a2)*2.4), Math.round(ey + .5 + Math.sin(a2)*2.4), k < 4 ? '#f8e070' : '#c8a020'); } p(ex + 1, ey - 1, 'rgba(255,255,255,.7)');
    for (let i = 0; i < 9; i++) p(ex + 1 - Math.round(i*.5), ey + 3 + i, i % 2 ? '#c8a020' : '#e8c040'); break; }
  case 'camara': { line(x + 3, y + 12, x + w - 8, y + 16, '#2a2a30'); line(x + w - 2, y + 12, x + w - 6, y + 16, '#2a2a30'); const cx2 = x + w - 13, cy2 = y + 16; r(cx2, cy2, 10, 6, '#1a1a1e'); r(cx2, cy2, 10, 1, '#3a3a40'); r(cx2 + 1, cy2 - 1, 3, 1, '#3a3a40');
    el(cx2 + 6, cy2 + 3, 2.4, 2.4, '#5a5e64'); el(cx2 + 6, cy2 + 3, 1.4, 1.4, '#2a4a6a'); p(cx2 + 5, cy2 + 2, '#a8d8ff'); r(cx2 + 1, cy2 + 2, 2, 1, '#c8282a'); p(cx2 + 8, cy2 - 1, '#e8e8e8'); break; }
  case 'antifaz': { r(ex - 4, ey - 2, 9, 5, '#7a2a9a'); r(ex - 4, ey - 2, 9, 1, '#e8c040'); r(ex - 4, ey + 2, 9, 1, '#e8c040'); r(ex - 5, ey - 1, 1, 3, '#e8c040'); for (let i = 0; i < 4; i++) p(ex - 3 + i*2, ey - 1 + (i % 2)*2, '#e8c040'); r(ex, ey, 3, 2, '#f4efe4'); r(ex + 1, ey, 2, 2, '#3a2414'); p(ex + 2, ey, '#0e0806'); r(x + 2, ey, ex - x - 6, 1, '#4a1a5a');
    const fx = ex - 6; for (let i = 0; i < 7; i++){ p(fx - Math.round(i*.4), ey - 3 - i, i > 4 ? '#f0d040' : '#a04ae0'); p(fx + 1 - Math.round(i*.4), ey - 3 - i, i > 4 ? '#fff0a0' : '#c87af0'); } for (let i = 0; i < 5; i++) p(fx - 2 - Math.round(i*.6), ey - 2 - i, '#3ac0e0'); break; }
  case 'catrina': { const fx = x + w - 11; for (let j = y + 2; j < y + 12; j++) for (let i = fx; i < x + w; i++) if (!(i >= ex - 1 && i <= ex + 3 && j >= ey - 1 && j <= ey + 2)) p(i, j, j < y + 4 ? 'rgba(244,240,234,.75)' : '#f4f0ea');
    for (let k = 0; k < 8; k++){ const a2 = k/8*6.283; p(Math.round(ex + 1 + Math.cos(a2)*3.2), Math.round(ey + .5 + Math.sin(a2)*3), '#141414'); } for (let k = 0; k < 6; k++){ const a2 = k/6*6.283 + .3; p(Math.round(ex + 1 + Math.cos(a2)*4.6), Math.round(ey + .5 + Math.sin(a2)*4.2), ['#e83a8a','#3ac0e0','#f0901e'][k % 3]); }
    r(x + w - 1, ey + 3, 1, 2, '#141414'); r(x + w - 8, y + 10, 8, 1, '#141414'); for (let i = 0; i < 4; i++) p(x + w - 7 + i*2, y + 9 + (i % 2)*2, '#141414'); p(fx + 1, y + 3, '#e83a8a'); p(fx + 2, y + 2, '#f0901e'); break; }
  case 'auriculares': { const hx2 = x + 6; for (let i = -1; i < w - 3; i++){ const yy = y - 2 - Math.round(Math.sin((i + 1)/(w - 2)*3.14)*2); p(x + 1 + i, yy, '#2a2a30'); p(x + 1 + i, yy + 1, '#4a4a52'); } r(hx2, y + 3, 5, 7, '#2a2a30'); r(hx2 + 1, y + 4, 3, 5, '#1a1a1e'); r(hx2, y + 3, 5, 1, '#5a5a62'); r(hx2 + 1, y + 6, 3, 1, '#e83a3a'); line(hx2 + 2, y + 10, hx2 - 2, y + 18, '#1a1a1e'); break; }
  case 'bufanda': case 'bufjanuca': { const C = a.id === 'bufanda' ? ['#75b8f0','#f4f6f8'] : ['#2a4a9a','#d8dce4'], ny = y + 10; for (let i = 0; i < w + 1; i++) for (let j = 0; j < 3; j++) p(x + i, ny + j, Math.floor(i/3) % 2 ? C[1] : C[0]); r(x, ny, w + 1, 1, 'rgba(255,255,255,.25)');
    const hx2 = x + w - 4; for (let j = 0; j < 8; j++) r(hx2, ny + 3 + j, 3, 1, Math.floor(j/2) % 2 ? C[1] : C[0]); for (let i = 0; i < 3; i++) p(hx2 + i, ny + 11 + (i % 2), C[0]); const k = b ? 1 : 0; for (let i = 0; i < 5; i++) r(x - 2 - i, ny + 1 + Math.round(i*.6) + (i > 2 ? k : 0), 1, 2, Math.floor(i/2) % 2 ? C[1] : C[0]);
    if (a.id === 'bufjanuca') davidStar(hx2 + 1, ny + 7, '#e8ecf4'); break; }
  case 'guirnalda': { const C = ['#f04a4a','#f0d040','#3ac0e0','#7ae08a','#e06ae0']; let k = 0; for (let i = 0; i <= w; i++){ const yy = y + 13 + Math.round(i*.45) + Math.round(Math.sin(i*.8)); p(x + i, yy, '#1e4a1e'); if (i % 4 === 1){ const on = (k + (b ? 1 : 0)) % 2 === 0, cl = C[k % 5]; r(x + i, yy + 1, 2, 2, on ? A.L(cl, .25) : A.D(cl, .35)); k++; } }
    for (let i = 0; i <= w; i++){ const yy = y + 19 + Math.round((w - i)*.3) + Math.round(Math.sin(i*.7)); p(x + i, yy, '#1e4a1e'); if (i % 5 === 3){ const on = (k + (b ? 0 : 1)) % 2 === 0, cl = C[k % 5]; r(x + i, yy + 1, 2, 2, on ? A.L(cl, .25) : A.D(cl, .35)); k++; } } break; }

  } }
const BACK = new Set(['capa','bandera','mochila','mate','farol','globo','canasta','vianda','termo','tanque','regalos','balde','escoba','pretzel','olla','cuerno']);

// ======================= ACABADOS DE ARMA =======================
// u, v en píxeles del arma (≈ 40 x 14); devuelve [r,g,b]. metal = parte de metal (no madera ni negro)
const SK = {
  oxido:(u, v, m) => { const n = fbm(u*.35, v*.35, 3), pit = hsh(Math.floor(u*2), Math.floor(v*2), 9) > .9; let c = mix([118,120,124], [150,74,30], Math.min(1, Math.max(0, (n - .38)*2.6))); if (n > .62) c = mix(c, [196,110,44], (n - .62)*2.5); if (pit) c = c.map(q => q*.55); const drip = fbm(u*.9, v*.12, 4) > .7 && n > .45; return drip ? mix(c, [90,40,16], .5) : c; },
  filete:(u, v) => { let c = [16,14,16]; const sw = Math.sin(u*.75 + Math.sin(v*.9)*1.8) + Math.cos(v*1.3 - u*.3); const band = Math.abs(sw); if (band < .16) c = [232,64,96]; else if (band < .3) c = [240,200,60]; else if (Math.abs(sw - 1.1) < .12) c = [60,190,110]; else if (Math.abs(sw + 1.1) < .12) c = [90,170,240];
    if (Math.abs(v - 1.2) < .22 || Math.abs((u % 9) - 4.5) < .08) c = [230,200,120]; const curl = Math.hypot(((u + 2) % 8) - 4, ((v + 1) % 6) - 3); if (Math.abs(curl - 2) < .22) c = [250,250,240]; return c; },
  quiniela:(u, v) => { const g = .5 + .5*Math.sin(u*.3 + v*.2); let c = mix([170,120,30], [250,220,110], g); const scroll = Math.abs(Math.sin(u*1.1 + Math.sin(v*1.6)*2) * Math.cos(v*1.4 + u*.2)); if (scroll < .1) c = c.map(q => q*.55); if (scroll > .96) c = mix(c, [255,250,220], .6); return c; },
  selva:(u, v) => { const n = fbm(u*.22, v*.22, 11, 3), n2 = fbm(u*.3 + 9, v*.3, 12, 3); return n > .62 ? [40,34,22] : n2 > .6 ? [110,86,52] : n > .45 ? [70,92,44] : [128,138,82]; },
  digital:(u, v) => { const qx = Math.floor(u/1.25), qy = Math.floor(v/1.25), n = fbm(qx*.25, qy*.25, 21, 3); return n > .64 ? [40,46,56] : n > .52 ? [70,90,120] : n > .4 ? [120,128,138] : [184,190,196]; },
  tigre:(u, v) => { const s = Math.sin(u*.9 + Math.sin(v*.5 + u*.13)*2.2 + fbm(u*.4, v*.4, 31)*3); return s > .55 ? [22,18,14] : mix([236,140,30], [250,190,70], .5 + .5*Math.sin(v*.6)); },
  fade:(u, v, m, nu, nv) => { const t = Math.max(0, Math.min(1, nu*.9 + nv*.15)); return t < .5 ? mix([250,220,90], [236,90,180], t*2) : mix([236,90,180], [110,80,220], (t - .5)*2); },
  templado:(u, v) => { const n = fbm(u*.25, v*.25, 41), n2 = fbm(u*.5 + 3, v*.5, 42); let c = n > .55 ? mix([40,70,170], [70,40,140], n2) : n > .42 ? mix([200,160,70], [230,200,110], n2) : mix([150,150,156], [190,190,196], n2); return c; },
  carbono:(u, v) => { const cx = Math.floor(u), cy = Math.floor(v), weave = (Math.floor(cx/2) + Math.floor(cy/2)) % 2, f = weave ? (u % 1) : (v % 1); return mix([26,28,34], [118,124,136], Math.pow(Math.sin(f*3.14), 2)); },
  hielo:(u, v) => { const n = fbm(u*.3, v*.3, 51); let c = mix([150,200,236], [230,244,252], n); const cr = Math.abs(fbm(u*.6, v*.6, 52) - .5); if (cr < .025) c = [255,255,255]; else if (cr < .05) c = [120,170,220]; return c; },
  llamas:(u, v, m, nu) => { const f = nu*1.1, h2 = fbm(u*.25, v*.6 - u*.1, 61)*1.4 - f*.9 + .35; return h2 > .75 ? [255,240,150] : h2 > .55 ? [250,170,40] : h2 > .38 ? [220,70,20] : h2 > .3 ? [120,24,10] : [18,14,16]; },
  cyber:(u, v) => { const bx = Math.floor(u/5), by = Math.floor(v/4), k = hsh(bx, by, 71); let c = k > .7 ? [240,130,40] : k > .35 ? [236,236,232] : [26,26,30]; if (Math.abs(u % 5) < .2 || Math.abs(v % 4) < .2) c = [20,20,24]; if (k > .85 && (u % 5) > 3.8) c = [240,240,240]; return c; },
  damasco:(u, v) => { const w = Math.sin(v*2.2 + Math.sin(u*.45)*2.4 + fbm(u*.3, v*.3, 81)*2.6); return mix([84,86,92], [196,198,204], .5 + .5*w); },
  neon:(u, v) => { let c = [18,16,24]; const n = fbm(u*.4, v*.4, 91); if (n > .66) c = [60,240,170]; else if (n > .6) c = [40,140,110]; const s = Math.abs(Math.sin(u*.5 - v*1.4 + fbm(u*.2, v*.2, 92)*4)); if (s < .07) c = [240,60,200]; if (hsh(Math.floor(u*2), Math.floor(v*2), 93) > .985) c = [255,255,120]; return c; },
  marmol:(u, v) => { const w = Math.abs(Math.sin(u*.35 + fbm(u*.25, v*.25, 101)*6)); let c = mix([236,232,224], [250,248,244], fbm(u*.5, v*.5, 102)); if (w < .06) c = [120,118,124]; else if (w < .1) c = [200,170,90]; return c; },
  baston:(u, v) => { const s = ((u + v*1.1) % 6 + 6) % 6; let c = s < 3 ? [226,40,40] : [248,246,240]; if (s > 2.6 && s < 3) c = [180,20,30]; const h2 = Math.hypot(((u + 3) % 13) - 6.5, ((v % 9) + 9) % 9 - 4.5); if (h2 < 1.2) c = [40,140,60]; if (h2 < .5) c = [220,30,40]; return c; },
  calabazas:(u, v) => { let c = [18,14,20]; const cx = ((u % 12) + 12) % 12 - 6, cy = ((v + (Math.floor(u/12) % 2 ? 4 : 0)) % 8 + 8) % 8 - 4; if (cx*cx/9 + cy*cy/5 < 1) c = Math.abs(cx) < .4 || Math.abs(Math.abs(cx) - 1.6) < .3 ? [200,90,20] : [240,130,30]; if (cx*cx/9 + cy*cy/5 < .25 && cy < 0 && Math.abs(cx) > .5) c = [255,230,90];
    const bx = ((u + 6) % 12) - 6, by = ((v + 4) % 8 + 8) % 8 - 4; if (Math.abs(by + Math.abs(bx)*.35) < .5 && Math.abs(bx) < 2.6) c = [70,50,90]; const web = Math.abs(Math.sin(Math.atan2(v, u)*8)); if (u < 7 && v < 7 && (web < .1 || Math.abs(Math.hypot(u, v) % 2.5) < .15)) c = [190,190,196]; return c; },
  huevo:(u, v) => { const band = Math.floor((v + Math.abs(((u % 4) + 4) % 4 - 2)*.9)/2.2) % 4; let c = [[248,200,220],[190,236,200],[252,236,160],[190,214,252]][band]; if (hsh(Math.floor(u*1.5), Math.floor(v*1.5), 111) > .9) c = [255,255,255]; return c; },
  januca_a:(u, v) => { let c = mix([30,56,140], [50,90,190], .5 + .5*Math.sin(u*.2 + v*.4)); const sx = ((u % 8) + 8) % 8 - 4, sy = ((v % 7) + 7) % 7 - 3.5; const t1 = sy > -2.2 && Math.abs(sx) < (sy + 2.2)*.6 && sy < 1.4, t2 = sy < 2.2 && Math.abs(sx) < (2.2 - sy)*.6 && sy > -1.4; if ((t1 || t2) && !(t1 && t2 && Math.abs(sx) < 1 && Math.abs(sy) < .8)) c = [220,226,236];
    if (hsh(Math.floor(u*2), Math.floor(v*2), 121) > .975) c = [255,255,255]; return c; },
  confeti:(u, v) => { let c = mix([16,20,56], [30,36,90], v/14); const bursts = [[5,3,[250,90,90]],[16,8,[90,220,250]],[28,3,[250,220,80]],[10,11,[200,110,250]],[38,8,[120,250,120]]]; for (const [bx, by, bc] of bursts){ const d = Math.hypot(u - bx, v - by), a = Math.atan2(v - by, u - bx); if (d < 4.5 && Math.abs(Math.sin(a*6)) < .2 + (4.5 - d)*.05) c = d < 1 ? [255,255,240] : bc; }
    if (hsh(Math.floor(u*2), Math.floor(v*2), 131) > .97) c = [255,255,255]; return c; },
  enamorado:(u, v) => { let c = mix([244,150,176], [250,190,206], fbm(u*.3, v*.3, 141)); const hxx = ((u % 7) + 7) % 7 - 3.5, hyy = ((v + Math.floor(u/7)*2) % 6 + 6) % 6 - 3; const H = (q, w2) => { const x2 = q/1.6, y2 = -w2/1.6 + .3; return Math.pow(x2*x2 + y2*y2 - 1, 3) - x2*x2*y2*y2*y2 < 0; }; if (H(hxx, hyy)) c = hyy < -1 ? [250,90,120] : [220,40,80]; return c; },
  calaveritas:(u, v) => { let c = [18,16,18]; const cx = ((u % 10) + 10) % 10 - 5, cy = ((v + (Math.floor(u/10) % 2 ? 4 : 0)) % 8 + 8) % 8 - 4; if (cx*cx/5 + cy*cy/4.5 < 1 && cy < 1.2) c = [244,240,232]; if (Math.abs(cx) < 1.5 && cy > .8 && cy < 2.2) c = Math.abs(cx % 1) < .3 ? [40,30,30] : [244,240,232]; if ((Math.abs(cx - 1) < .6 || Math.abs(cx + 1) < .6) && Math.abs(cy + .3) < .6) c = [240,60,120]; if (Math.abs(cx) < .3 && Math.abs(cy - .6) < .3) c = [30,20,20];
    const fx = ((u + 5) % 10) - 5, fy = ((v + 4) % 8 + 8) % 8 - 4; const fd = Math.hypot(fx, fy); if (fd < 2 && Math.abs(Math.sin(Math.atan2(fy, fx)*5)) > .3) c = fd < .7 ? [140,60,10] : [240,150,30]; return c; },
  arlequin_a:(u, v) => { const a2 = u + v*1.4, b2 = u - v*1.4 + 60, k = (Math.floor(a2/4) + Math.floor(b2/4)) % 2, kk = Math.floor(a2/4) % 2; if (((a2 % 4) + 4) % 4 < .35 || ((b2 % 4) + 4) % 4 < .35) return [232,196,64]; return [[200,40,42],[22,22,26],[40,90,216],[22,22,26]][(kk*2 + k) % 4]; },
  trebol_a:(u, v) => { let c = mix([30,120,52], [50,160,70], fbm(u*.3, v*.3, 151)); const sx = ((u % 7) + 7) % 7 - 3.5, sy = ((v + Math.floor(u/7)*3) % 7 + 7) % 7 - 3.5; for (const [ox, oy] of [[0,-1],[-.9,.5],[.9,.5]]) if (Math.hypot(sx - ox, sy - oy) < .85) c = [150,240,140]; if (Math.abs(sx - .3) < .2 && sy > .8 && sy < 2.2) c = [20,80,30];
    if (Math.hypot(((u + 3.5) % 14) - 7, ((v + 2) % 9) - 4.5) < 1.3) c = [240,200,60]; return c; },
  dragon:(u, v) => { let c = mix([150,12,22], [200,24,32], fbm(u*.4, v*.4, 161)); const sx = ((u % 2.4) + 2.4) % 2.4, sy = ((v + (Math.floor(u/2.4) % 2)*1.2) % 2.4 + 2.4) % 2.4; const sc = Math.hypot(sx - 1.2, sy - .2); if (Math.abs(sc - 1.1) < .14 && v > 3) c = [236,190,70];
    const cl = Math.abs(Math.sin(u*.45) * 1.4 + 1.6 - v); if (v < 3.5 && cl < .4) c = [250,214,100]; if (v < 3.5 && Math.abs(cl - 1) < .2) c = [200,140,40]; return c; },
  mundial:(u, v, m, nu, nv) => { const st = Math.floor(u/3) % 2 ? [250,250,252] : [116,184,240]; let c = st; const sx = (nu - .3)*36, sy = (nv - .35)*12; for (let i = 0; i < 3; i++){ const dx = sx - i*3.4, d = Math.hypot(dx, sy); const a = Math.atan2(sy, dx), rr = 1.3*(.6 + .4*Math.cos(a*5)); if (d < rr) c = [236,196,60]; } return c; }
};
// pinta un arma ya dibujada (base) con el patrón: grey = mismo dibujo con el metal gris (para saber qué es metal y su sombreado)
function skinGun(base, grey, skinId, F){ const W = base.width, H = base.height, fn = SK[skinId]; if (!fn) return base; const bd = base.getContext('2d').getImageData(0, 0, W, H).data, gd = grey.getContext('2d').getImageData(0, 0, W, H).data;
  const o = document.createElement('canvas'); o.width = W*F; o.height = H*F; const ox = o.getContext('2d'), im = ox.createImageData(W*F, H*F), d = im.data;
  let X0 = W, X1 = 0, Y0 = H, Y1 = 0; for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) if (bd[(j*W + i)*4 + 3]){ X0 = Math.min(X0, i); X1 = Math.max(X1, i); Y0 = Math.min(Y0, j); Y1 = Math.max(Y1, j); }
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++){ const k = (j*W + i)*4; if (!bd[k + 3]) continue; const R0 = bd[k], G0 = bd[k + 1], B0 = bd[k + 2], outl = R0 === 16 && G0 === 12 && B0 === 12, metal = gd[k] !== R0 || gd[k + 1] !== G0 || gd[k + 2] !== B0;
    const lum = (0.3*R0 + 0.59*G0 + 0.11*B0), gl = (0.3*gd[k] + 0.59*gd[k + 1] + 0.11*gd[k + 2]); let sh = metal ? gl/128 : .62 + lum/255*.75; sh = Math.max(.42, Math.min(1.45, sh));
    for (let b = 0; b < F; b++) for (let a = 0; a < F; a++){ const q = ((j*F + b)*W*F + i*F + a)*4; if (outl){ d[q] = 16; d[q + 1] = 12; d[q + 2] = 12; d[q + 3] = 255; continue; }
      const U = i + (a + .5)/F, V = j + (b + .5)/F; let c = fn(U - X0, V - Y0, metal, (U - X0)/(X1 - X0 + 1), (V - Y0)/(Y1 - Y0 + 1)); c = c.map(v => v*(metal ? 1 : .86)*sh); if (sh > 1.18) c = c.map(v => v + (255 - v)*(sh - 1.18)*1.1);
      d[q] = Math.max(0, Math.min(255, c[0])); d[q + 1] = Math.max(0, Math.min(255, c[1])); d[q + 2] = Math.max(0, Math.min(255, c[2])); d[q + 3] = 255; } }
  ox.putImageData(im, 0, 0); return o; }
return {hat, hatTop, hairUnder, ropa, ropaInfo:id => ROPA_INFO[id] || {}, accBack, accFront, isBack:id => BACK.has(id), skinGun, TOP:new Set(['espacial','calabaza','peluca']), REPLACES_FACE:new Set([])};
})();
