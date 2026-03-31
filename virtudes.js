/* ═══════════════════════════════════════════════════
   24 VIRTUDES — datos y navegación compartida
   ═══════════════════════════════════════════════════ */

const VIRTUDES = [
  {
    id:"sabiduria", roman:"I", name:"La Sabiduría",
    verse:"Si alguno de vosotros tiene falta de sabiduría, pídala a Dios, el cual da a todos abundantemente y sin reproche, y le será dada.",
    ref:"Santiago 1:5", refCode:"James+1%3A5",
    desc:"La sabiduría bíblica no es la acumulación de conocimiento ni la capacidad de razonar con brillantez. Es el arte de vivir bien delante de Dios: discernir lo que importa, tomar decisiones alineadas con Su voluntad, y caminar con integridad en lo cotidiano. La Escritura la presenta no como un logro humano, sino como un don que se pide y se recibe. Toda sabiduría verdadera comienza con el reconocimiento de que no lo sabemos todo — y que Aquel que sí lo sabe, da generosamente a quien pide con fe.",
    refs:[{t:"1 Corintios 1:30",c:"1+Corinthians+1%3A30"},{t:"Colosenses 2:3",c:"Colossians+2%3A3"},{t:"Proverbios 9:10",c:"Proverbs+9%3A10"},{t:"Mateo 7:24",c:"Matthew+7%3A24"}],
    preguntas:["¿Estoy buscando sabiduría en la Palabra de Dios, o solo en mis propias opiniones?","¿Hay una decisión importante que necesito iluminar con oración antes de tomarla?","¿Comparto la sabiduría que he recibido, o la guardo solo para mí?","¿Tengo la humildad real de reconocer que hay áreas en las que no sé y necesito ayuda?","¿Hay algo que sé que es sabio hacer, pero que estoy postergando? ¿Por qué?"],
    oracion:"Señor Dios, reconozco que no tengo la sabiduría que necesito para vivir bien. Vengo a ti con las manos vacías y el corazón abierto. Dame la sabiduría que solo viene de ti: la que construye, la que discerne, la que camina con humildad. Ilumina mis decisiones con tu Palabra. Que no confíe en mi propio entendimiento, sino que en todos mis caminos te reconozca, y tú endereces mis sendas. Amén."
  },
  {
    id:"gratitud", roman:"II", name:"La Gratitud",
    verse:"Dad gracias en todo, porque esta es la voluntad de Dios para con vosotros en Cristo Jesús.",
    ref:"1 Tesalonicenses 5:18", refCode:"1+Thessalonians+5%3A18",
    desc:"La gratitud es una postura del corazón que reconoce la dependencia de lo recibido y la bondad del que da. Pablo no dice que demos gracias por todo — dice que demos gracias en todo. La diferencia es enorme: no se trata de agradecer el sufrimiento en sí mismo, sino de mantener un corazón agradecido incluso en medio de él. La gratitud rompe la ilusión de la autosuficiencia. Quien agradece genuinamente no puede creer que todo lo que tiene es solo fruto de su propio esfuerzo.",
    refs:[{t:"Colosenses 3:15-17",c:"Colossians+3%3A15"},{t:"Filipenses 4:6",c:"Philippians+4%3A6"},{t:"Salmo 100:4-5",c:"Psalm+100%3A4"},{t:"Lucas 17:15-16",c:"Luke+17%3A15"}],
    preguntas:["¿Por qué cosas concretas en mi vida no he dado gracias últimamente?","¿Reconozco los dones de Dios incluso cuando vienen de formas que no esperaba?","¿Mi gratitud se limita a los momentos buenos, o puedo mantenerla también en los difíciles?","¿Hay personas en mi vida a quienes debo agradecer y aún no lo he hecho?","¿Comienzo y termino mis días con algún gesto de gratitud consciente?"],
    oracion:"Padre, perdóname por los días que pasé sin levantar la vista para reconocerte. Mis manos están llenas de lo que tú pusiste en ellas, y muchas veces ni lo noté. Hoy quiero decirte gracias: por la vida, por tu presencia, por cada don visible e invisible. Enséñame a vivir con un corazón agradecido, que no da nada por sentado y que te ve en lo cotidiano. Que la gratitud sea el tono permanente de mi vida. Amén."
  },
  {
    id:"amor", roman:"III", name:"El Amor",
    verse:"Un mandamiento nuevo os doy: que os améis unos a otros; como yo os he amado, que también os améis unos a otros.",
    ref:"Juan 13:34", refCode:"John+13%3A34",
    desc:"El amor que el Nuevo Testamento proclama no es sentimental ni teórico. Tiene un modelo concreto: Cristo mismo. «Como yo os he amado» cambia todo. No un amor según mis posibilidades, mi estado de ánimo, o lo que me parece razonable. Un amor a la medida de la entrega de Jesús. El amor cristiano no espera condiciones ni mérito en el otro. Primera de Corintios 13 lo describe no como un sentimiento sino como una práctica: paciencia, bondad, no llevar cuenta del mal.",
    refs:[{t:"1 Corintios 13:4-7",c:"1+Corinthians+13%3A4"},{t:"1 Juan 4:8",c:"1+John+4%3A8"},{t:"Romanos 8:38-39",c:"Romans+8%3A38"},{t:"Juan 3:16",c:"John+3%3A16"}],
    preguntas:["¿Mi amor hacia otros está condicionado, o puedo amar incluso cuando no me conviene?","¿Hay alguien a quien me resulta especialmente difícil amar hoy? ¿Qué hay detrás?","¿Permito que otros me amen, o me cuesta recibir amor?","¿Amo a las personas en sí mismas, o amo lo que me dan o representan?","¿En qué aspecto concreto mi amor debería parecerse más al amor de Cristo?"],
    oracion:"Señor Jesús, enséñame a amar como tú amaste. No del modo fácil, el que sale cuando todo va bien, sino el amor que permanece cuando es costoso. Derrama tu amor en mi corazón por medio del Espíritu Santo. Que no ame de palabra ni de lengua, sino de hecho y en verdad. Transforma mi corazón para que el amor que yo dé tenga la marca de lo que tú hiciste por mí. Amén."
  },
  {
    id:"justicia", roman:"IV", name:"La Justicia",
    verse:"Bienaventurados los que tienen hambre y sed de justicia, porque ellos serán saciados.",
    ref:"Mateo 5:6", refCode:"Matthew+5%3A6",
    desc:"Jesús no felicita a los que tienen la justicia resuelta, sino a los que tienen hambre de ella. Esa hambre es ya una postura espiritual: el reconocimiento de que el mundo no es como debería ser, y el anhelo genuino de que las cosas se alineen con el orden de Dios. La justicia bíblica es relacional: se trata de que cada persona reciba lo que le corresponde como imagen de Dios, de que los débiles sean protegidos, de que la verdad prevalezca.",
    refs:[{t:"Miqueas 6:8",c:"Micah+6%3A8"},{t:"Mateo 6:33",c:"Matthew+6%3A33"},{t:"Lucas 18:1-8",c:"Luke+18%3A1"},{t:"Romanos 3:21-22",c:"Romans+3%3A21"}],
    preguntas:["¿Soy justo con los demás de la misma manera que exijo que sean justos conmigo?","¿Hay alguna situación donde estoy evadiendo hacer lo justo?","¿Defiendo a quienes no pueden defenderse solos, o miro para otro lado?","¿Confío en que la justicia de Dios actúa incluso cuando yo no la veo?","¿Exijo justicia para mí mismo pero la niego de alguna forma a otros?"],
    oracion:"Dios justo, aviva en mí el hambre y la sed de justicia. Perdóname por las veces que miré para otro lado cuando debí actuar. Dame valor para defender lo que es recto aunque me cueste. Confío en que tú eres el juez de toda la tierra y que harás lo que es correcto. Que ese conocimiento me libre del cinismo y me impulse a actuar con fidelidad en el pequeño espacio donde puedo. Amén."
  },
  {
    id:"humildad", roman:"V", name:"La Humildad",
    verse:"Nada hagáis por contienda o por vanagloria; antes bien con humildad, estimando cada uno a los demás como superiores a él mismo.",
    ref:"Filipenses 2:3", refCode:"Philippians+2%3A3",
    desc:"La humildad cristiana no es baja autoestima ni autodestrucción. Es la claridad de verse a uno mismo con honestidad: con los dones que se tienen y con los límites que también se tienen. Quien es humilde no necesita demostrar nada ni ganar cada conversación. Pablo ancla la humildad en el ejemplo de Cristo: el Hijo de Dios se vació a sí mismo. La verdadera grandeza en el reino de Dios está íntimamente ligada a la disposición de hacerse pequeño.",
    refs:[{t:"Filipenses 2:5-8",c:"Philippians+2%3A5"},{t:"Mateo 23:12",c:"Matthew+23%3A12"},{t:"1 Pedro 5:5-6",c:"1+Peter+5%3A5"},{t:"Santiago 4:10",c:"James+4%3A10"}],
    preguntas:["¿Puedo reconocer mis errores y pedir perdón sin demasiadas excusas?","¿Hay alguien a quien me cuesta reconocerle sus virtudes o logros? ¿Por qué?","¿Sirvo en silencio, o necesito ser visto para encontrar sentido en lo que hago?","¿Me incomoda que otros sean más reconocidos o exitosos que yo?","¿Cómo me relaciono con la crítica? ¿La recibo como información o como amenaza?"],
    oracion:"Señor, enséñame la humildad que no es performance sino postura del alma. La que no necesita demostrar ni convencer. Quiero ser como Cristo, que siendo el más grande eligió el lugar más bajo. Libérame de la necesidad de ser reconocido, de tener siempre la razón. Que pueda estimar genuinamente a los demás y encontrar ahí no pérdida, sino libertad. Amén."
  },
  {
    id:"creacion", roman:"VI", name:"La Creación",
    verse:"Porque en él fueron creadas todas las cosas... todo fue creado por medio de él y para él.",
    ref:"Colosenses 1:16", refCode:"Colossians+1%3A16",
    desc:"La creación no es el escenario de la historia de salvación: es parte de ella. El Nuevo Testamento revela que Cristo es el agente y el destino de todo lo creado. Esto transforma radicalmente la relación del creyente con el mundo natural: la creación no es un recurso a explotar, sino la obra de Dios sostenida en Cristo. Contemplar la creación es una forma de conocer al Creador. Cuidarla es parte de la obediencia. Maravillarse ante ella es una postura teológica, no sentimental.",
    refs:[{t:"Juan 1:3",c:"John+1%3A3"},{t:"Romanos 1:20",c:"Romans+1%3A20"},{t:"Mateo 6:26-30",c:"Matthew+6%3A26"},{t:"Apocalipsis 4:11",c:"Revelation+4%3A11"}],
    preguntas:["¿Trato la creación con el cuidado que merece algo que viene de Dios?","¿Cuándo fue la última vez que algo en la naturaleza me llevó genuinamente a adorar?","¿Me veo como parte de la creación o separado y por encima de ella?","¿Hay formas concretas en que estoy descuidando el entorno que Dios creó?","¿Escucho a Dios hablarme a través de lo que creó, o solo lo busco en palabras?"],
    oracion:"Dios Creador, me detengo hoy ante la inmensidad de lo que hiciste. Todo existe en Cristo, por Cristo y para Cristo. Perdóname por las veces que traté tu creación como un recurso y no como un don. Abre mis ojos para maravillarme, para ver tu mano en lo cotidiano. Que cuide lo que creaste como quien cuida algo sagrado. Amén."
  },
  {
    id:"sagrado", roman:"VII", name:"Lo Sagrado",
    verse:"¿No sabéis que sois templo de Dios, y que el Espíritu de Dios mora en vosotros?",
    ref:"1 Corintios 3:16", refCode:"1+Corinthians+3%3A16",
    desc:"Lo sagrado no es un departamento especial de la vida, separado de lo cotidiano por una pared invisible. La gran afirmación del Nuevo Testamento es que el Espíritu de Dios habita en personas concretas, con cuerpos, historia y rutinas. Eso convierte cada momento en potencialmente sagrado. Reconocer lo sagrado es desarrollar la capacidad de detenerse, de notar, de responder con reverencia ante lo que Dios toca.",
    refs:[{t:"1 Pedro 2:9",c:"1+Peter+2%3A9"},{t:"Hebreos 10:19-22",c:"Hebrews+10%3A19"},{t:"Juan 2:13-17",c:"John+2%3A13"},{t:"Apocalipsis 21:3",c:"Revelation+21%3A3"}],
    preguntas:["¿Trato mi cuerpo, mi mente y mis relaciones como morada del Espíritu?","¿Hay algo en mi vida que he permitido que se profane sin actuar?","¿Soy capaz de reconocer la presencia de Dios en los momentos cotidianos?","¿Dedico tiempo y espacio deliberados a lo sagrado, o siempre queda para después?","¿Qué significaría en la práctica concreta tratar este día como sagrado?"],
    oracion:"Espíritu Santo, gracias por habitar en mí. Eso me asombra y me responsabiliza. Perdóname por las veces que traté lo que tú tocas con indiferencia. Quiero aprender a vivir consciente de tu presencia: en lo que digo, en lo que miro, en cómo trato mi cuerpo y a los demás. Que toda mi vida sea un espacio donde tú te sientas en casa. Amén."
  },
  {
    id:"templanza", roman:"VIII", name:"La Templanza",
    verse:"Mas el fruto del Espíritu es amor, gozo, paz, paciencia, benignidad, bondad, fe, mansedumbre, templanza.",
    ref:"Gálatas 5:22-23", refCode:"Galatians+5%3A22",
    desc:"La templanza — dominio propio — es la virtud del equilibrio. No la represión de los deseos, sino su integración bajo la guía del Espíritu. Pablo la ubica al final de la lista del fruto del Espíritu: sin ella, las otras virtudes se desequilibran. El amor sin templanza se convierte en obsesión; el celo sin templanza en fanatismo. El dominio propio es fruto del Espíritu, que actúa desde adentro, ordenando lo que el pecado desordena.",
    refs:[{t:"1 Corintios 9:25-27",c:"1+Corinthians+9%3A25"},{t:"Tito 2:11-12",c:"Titus+2%3A11"},{t:"1 Pedro 5:8",c:"1+Peter+5%3A8"},{t:"Proverbios 25:28",c:"Proverbs+25%3A28"}],
    preguntas:["¿Hay algún área de mi vida donde he perdido el equilibrio y lo sé pero no actúo?","¿Qué deseo o hábito me está costando moderar en este momento?","¿Le pido al Espíritu Santo ayuda concreta para el dominio propio?","¿Qué consecuencias visibles tiene en mi vida la falta de templanza?","¿Hay algo que consumo en exceso — tiempo, atención, palabras, pantalla — que necesita revisión?"],
    oracion:"Señor, reconozco que hay áreas de mi vida que no están bien ordenadas. No puedo dominarme solo. Hoy te pido que el Espíritu Santo sea Señor también de esas zonas. Que el fruto del dominio propio crezca en mí no por esfuerzo sino por transformación real. Ayúdame a elegir bien lo pequeño, que en eso está la fidelidad. Amén."
  },
  {
    id:"verdad", roman:"IX", name:"La Verdad",
    verse:"Y conoceréis la verdad, y la verdad os hará libres.",
    ref:"Juan 8:32", refCode:"John+8%3A32",
    desc:"Jesús no solo enseñó sobre la verdad: afirmó ser la verdad (Juan 14:6). Eso convierte la búsqueda de la verdad en algo más que un ejercicio intelectual — es una búsqueda de una persona. La verdad que libera no es la información correcta en abstracto, sino el encuentro con Aquel que es verdad. Pero eso no la hace vaga ni subjetiva: la verdad tiene exigencias. Exige honestidad con uno mismo, transparencia con los demás, y disposición a recibir lo que la Palabra dice aunque incomode.",
    refs:[{t:"Juan 14:6",c:"John+14%3A6"},{t:"Juan 16:13",c:"John+16%3A13"},{t:"Efesios 4:15",c:"Ephesians+4%3A15"},{t:"Juan 17:17",c:"John+17%3A17"}],
    preguntas:["¿Hay algo que sé que es verdad pero me resisto a aceptar plenamente?","¿Soy honesto conmigo mismo sobre mis motivaciones reales?","¿Uso la verdad para liberar o para juzgar y controlar?","¿Hay algo que estoy ocultando — a Dios, a otros, o a mí mismo — que me pesa?","¿Busco activamente la verdad, incluso cuando sospecho que me va a incomodar?"],
    oracion:"Dios de verdad, hoy me pongo delante de ti sin pretensiones. Sé que ves lo que yo mismo a veces me niego a ver. Dame valor para ser honesto: contigo, con los demás y conmigo. Que el Espíritu de verdad me guíe a toda verdad, comenzando por la verdad de quién soy delante de ti. Amén."
  },
  {
    id:"paz", roman:"X", name:"La Paz",
    verse:"La paz os dejo, mi paz os doy; yo no os la doy como el mundo la da. No se turbe vuestro corazón, ni tenga miedo.",
    ref:"Juan 14:27", refCode:"John+14%3A27",
    desc:"La paz que Jesús promete no es la ausencia de conflicto ni la comodidad de las circunstancias favorables. Es algo que se puede tener en medio de la tormenta porque tiene raíces más profundas que cualquier situación exterior. Pablo la llama «la paz de Dios que sobrepasa todo entendimiento». Tiene tres dimensiones inseparables: la paz con Dios, la paz interior, y la paz con los demás. Las tres se sostienen mutuamente.",
    refs:[{t:"Filipenses 4:6-7",c:"Philippians+4%3A6"},{t:"Romanos 5:1",c:"Romans+5%3A1"},{t:"Mateo 5:9",c:"Matthew+5%3A9"},{t:"Colosenses 3:15",c:"Colossians+3%3A15"}],
    preguntas:["¿Tengo paz genuina con Dios, o hay algo que sé que necesita resolverse entre nosotros?","¿Hay una relación rota en mi vida que necesita pasos concretos hacia la paz?","¿Busco la paz del mundo o la paz de Cristo que trasciende las circunstancias?","¿Soy instrumento de paz en los ambientes donde me muevo?","¿Permito que la preocupación me robe la paz que Dios ya me dio?"],
    oracion:"Señor Jesús, tú dijiste: mi paz os doy. Hoy te tomo la palabra. Ven a mi corazón con la paz que sobrepasa el entendimiento. Guarda mi mente y mi corazón en ti. Y que esa paz que recibo no se quede en mí sino que fluya hacia quienes más la necesitan. Amén."
  },
  {
    id:"esperanza", roman:"XI", name:"La Esperanza",
    verse:"La esperanza no avergüenza; porque el amor de Dios ha sido derramado en nuestros corazones por el Espíritu Santo que nos fue dado.",
    ref:"Romanos 5:5", refCode:"Romans+5%3A5",
    desc:"La esperanza cristiana no es optimismo. El optimismo dice «todo va a salir bien». La esperanza bíblica dice «Dios es fiel aunque todo salga mal». Hebreos la llama «ancla del alma, firme y segura» — el ancla no impide las tormentas, pero mantiene el barco firme mientras duran. La esperanza cristiana es escatológica: mira hacia el cumplimiento definitivo de las promesas de Dios. Pero también es presente: actúa hoy, sostiene hoy, da sentido hoy.",
    refs:[{t:"Hebreos 6:19",c:"Hebrews+6%3A19"},{t:"Romanos 8:24-25",c:"Romans+8%3A24"},{t:"1 Pedro 1:3",c:"1+Peter+1%3A3"},{t:"Apocalipsis 21:3-5",c:"Revelation+21%3A3"}],
    preguntas:["¿En qué o en quién tengo realmente puesta mi esperanza cuando la presión aumenta?","¿Me aferro a Dios cuando todo tiembla, o busco certezas humanas primero?","¿La situación difícil que atravieso está produciendo perseverancia, o me consume?","¿Soy capaz de esperar lo que Dios prometió sin necesitar verlo todavía?","¿Transmito esperanza a quienes me rodean?"],
    oracion:"Dios de esperanza, en este momento en que las circunstancias no me dan razones para esperar, elijo anclarme en ti. Tus promesas no caducan aunque se demoren. Llena mi corazón con el gozo y la paz que vienen de creer, para que abunde en esperanza por el poder del Espíritu Santo. Amén."
  },
  {
    id:"fe", roman:"XII", name:"La Fe",
    verse:"Es, pues, la fe la certeza de lo que se espera, la convicción de lo que no se ve.",
    ref:"Hebreos 11:1", refCode:"Hebrews+11%3A1",
    desc:"La fe no es la ausencia de dudas. Es la decisión de confiar en Dios a pesar de ellas. Hebreos 11 presenta un desfile de personas que actuaron movidas por la fe — no porque tuvieran todo claro, sino porque creyeron que Dios era digno de confianza. La fe bíblica siempre produce algo: un movimiento, una acción, un riesgo tomado. Santiago es directo: la fe sin obras está muerta. La fe genuina no puede quedarse quieta.",
    refs:[{t:"Mateo 14:28-31",c:"Matthew+14%3A28"},{t:"Santiago 2:17-18",c:"James+2%3A17"},{t:"Marcos 9:23-24",c:"Mark+9%3A23"},{t:"Efesios 2:8-9",c:"Ephesians+2%3A8"}],
    preguntas:["¿Mi fe está basada en experiencias pasadas o en quién es Cristo?","¿Hay algo a lo que Dios me llama y no me atrevo porque requiere dar un paso sin ver el suelo?","¿Cuándo empiezo a hundirme, ¿a quién o a qué llamo primero?","¿Creo de verdad que Dios puede actuar en mi situación concreta de hoy?","¿Mi fe produce obras visibles y concretas en la vida cotidiana?"],
    oracion:"Señor, creo. Ayuda mi incredulidad. Hay miedos que me gritan más fuerte que tu Palabra. Hoy elijo mirarte a ti, como Pedro cuando salió de la barca. Y si empiezo a hundirme, extiende tu mano. Que mi fe no se apoye en circunstancias sino en tu carácter, que nunca cambia. Amén."
  },
  {
    id:"misericordia", roman:"XIII", name:"La Misericordia",
    verse:"Bienaventurados los misericordiosos, porque ellos alcanzarán misericordia.",
    ref:"Mateo 5:7", refCode:"Matthew+5%3A7",
    desc:"La misericordia es la virtud que se inclina. Quien la practica no puede quedarse en la comodidad de la distancia: tiene que bajar hasta donde está el que sufre. La parábola del buen samaritano lo muestra sin rodeos. La misericordia cristiana no espera que el otro se lo merezca, ni evalúa si el sufrimiento es culpa propia o ajena. Ve la necesidad y responde con lo que tiene.",
    refs:[{t:"Lucas 10:33-37",c:"Luke+10%3A33"},{t:"Miqueas 6:8",c:"Micah+6%3A8"},{t:"Mateo 25:35-36",c:"Matthew+25%3A35"},{t:"Santiago 2:13",c:"James+2%3A13"}],
    preguntas:["¿Paso de largo ante el sufrimiento ajeno para no complicarme?","¿A quién necesito 'inclinarme' esta semana — de forma concreta?","¿Doy misericordia solo a quienes me caen bien?","¿He recibido misericordia de Dios y la transmito a otros?","¿La misericordia que doy me cuesta algo real, o solo palabras amables?"],
    oracion:"Señor misericordioso, tú te inclinaste hasta mí cuando yo estaba caído. Enséñame a hacer lo mismo por otros. Perdóname por las veces que tuve la capacidad de ayudar y elegí no hacerlo. Que mi corazón se mueva con compasión genuina. Dame ojos para ver al que está caído al costado del camino. Amén."
  },
  {
    id:"perseverancia", roman:"XIV", name:"La Perseverancia",
    verse:"Corramos con paciencia la carrera que tenemos por delante, puestos los ojos en Jesús, el autor y consumador de la fe.",
    ref:"Hebreos 12:1", refCode:"Hebrews+12%3A1",
    desc:"La vida cristiana es presentada en el Nuevo Testamento con múltiples metáforas de esfuerzo sostenido: una carrera, una batalla, una construcción. La perseverancia no es terquedad: es la capacidad de mantener el rumbo cuando el cansancio, la duda o la dificultad presionan para detenerse. Hebreos apunta el secreto: poner los ojos en Jesús. No en el propio desempeño ni en los resultados, sino en Aquel que ya terminó su carrera y que sostiene a quienes todavía corren la suya.",
    refs:[{t:"Filipenses 3:14",c:"Philippians+3%3A14"},{t:"Santiago 1:3-4",c:"James+1%3A3"},{t:"2 Timoteo 4:7-8",c:"2+Timothy+4%3A7"},{t:"Romanos 5:3-4",c:"Romans+5%3A3"}],
    preguntas:["¿Hay algo a lo que estoy a punto de rendirme? ¿De qué se trata?","¿Tengo la mirada puesta en Jesús o en mis propias fuerzas?","¿La dificultad actual me está formando o me consume?","¿Qué o quién me ayuda concretamente a no abandonar?","¿Soy fuente de aliento para otros que corren su carrera y están cansados?"],
    oracion:"Señor, estoy cansado. Hay tramos de esta carrera que se sienten demasiado largos. No vengo con fuerzas: vengo a pedirte las tuyas. Que mis ojos se fijen en ti y no en mis circunstancias. Dame la gracia de dar el siguiente paso, aunque solo pueda ver ese y no los demás. Amén."
  },
  {
    id:"generosidad", roman:"XV", name:"La Generosidad",
    verse:"Cada uno dé como propuso en su corazón: no con tristeza, ni por necesidad, porque Dios ama al dador alegre.",
    ref:"2 Corintios 9:7", refCode:"2+Corinthians+9%3A7",
    desc:"La generosidad cristiana no empieza con el dinero: empieza con el corazón. Un corazón que ha recibido gratuitamente da con libertad; un corazón que todavía se cree dueño de lo que tiene, da con dolor y cálculo. Pablo dice que Dios ama al «dador alegre» — el que da no porque deba, sino porque genuinamente quiere. La generosidad abarca más que lo económico: incluye tiempo, atención, hospitalidad, palabras y presencia.",
    refs:[{t:"Lucas 21:1-4",c:"Luke+21%3A1"},{t:"Lucas 6:38",c:"Luke+6%3A38"},{t:"Hechos 2:44-45",c:"Acts+2%3A44"},{t:"Mateo 6:19-21",c:"Matthew+6%3A19"}],
    preguntas:["¿Doy por obligación, por culpa, o por amor genuino?","¿Hay algo que retengo por miedo a quedarme sin nada si lo doy?","¿Mi generosidad es visible solo cuando me conviene?","¿Doy del sobrante o doy de lo necesario, de lo que realmente me cuesta?","¿Confío en que Dios provee a quien da libremente?"],
    oracion:"Padre generoso, tú no escatimaste a tu propio Hijo. Perdóname por las manos apretadas, por el corazón calculador, por dar solo cuando soy visto. Enséñame la alegría de dar libremente. Dame la fe de quien sabe que la fuente nunca se seca. Amén."
  },
  {
    id:"perdon", roman:"XVI", name:"El Perdón",
    verse:"Antes sed benignos unos con otros, misericordiosos, perdonándoos unos a otros, como Dios también os perdonó a vosotros en Cristo.",
    ref:"Efesios 4:32", refCode:"Ephesians+4%3A32",
    desc:"El perdón es quizás la virtud más difícil y la más transformadora. No es negar el daño, no es aprobar lo que hicieron, no es reconciliación automática. Es la decisión de soltar la deuda que el otro no puede pagar. Pablo ancla el perdón en el perdón recibido: «como Dios también os perdonó en Cristo». Quien sabe cuánto se le perdonó encuentra que puede perdonar. La parábola del siervo sin misericordia advierte que el perdón no se puede embotellar: fluye o se pudre.",
    refs:[{t:"Lucas 15:20-24",c:"Luke+15%3A20"},{t:"Mateo 18:21-22",c:"Matthew+18%3A21"},{t:"Mateo 6:14-15",c:"Matthew+6%3A14"},{t:"Lucas 23:34",c:"Luke+23%3A34"}],
    preguntas:["¿Hay alguien a quien me niego a perdonar? ¿Cuánto tiempo llevo cargando ese peso?","¿He confundido el perdón con aprobar lo que hicieron?","¿Permito que Dios me perdone, o sigo cargando culpas que Él ya perdonó?","¿Mi perdón es completo o lo condicioné a que el otro cambie primero?","¿Hay alguien esperando que yo dé el primer paso?"],
    oracion:"Señor, el perdón me cuesta. Hay heridas que no se borran fácil. No puedo perdonar con mis propias fuerzas. Pero recuerdo cuánto tú me perdonaste. Hoy elijo soltar la deuda. Ayúdame a perdonar como tú perdonas: completamente, sin condiciones. Y líbrame de la carga de lo que no voy a seguir cargando. Amén."
  },
  {
    id:"obediencia", roman:"XVII", name:"La Obediencia",
    verse:"Si me amáis, guardad mis mandamientos.",
    ref:"Juan 14:15", refCode:"John+14%3A15",
    desc:"La obediencia cristiana no es esclavitud ni legalismo: es la expresión natural del amor. Jesús lo deja claro: la obediencia fluye del amor, no el amor de la obediencia. Quien ama a Cristo quiere hacer lo que a Él agrada. El modelo es el mismo Cristo: «fue obediente hasta la muerte, y muerte de cruz». Una obediencia que nació no de obligación sino de amor al Padre y a nosotros.",
    refs:[{t:"Filipenses 2:8",c:"Philippians+2%3A8"},{t:"1 Samuel 15:22",c:"1+Samuel+15%3A22"},{t:"Juan 15:10",c:"John+15%3A10"},{t:"Romanos 6:17",c:"Romans+6%3A17"}],
    preguntas:["¿Obedezco a Dios por amor a Él o principalmente por miedo?","¿Hay algo que Dios me ha pedido claramente y que sigo posponiendo?","¿Distingo entre la obediencia a Dios y la obediencia ciega a personas?","¿La obediencia en este momento me cuesta algo real y concreto?","¿Hay áreas donde todavía no he dicho 'sí' a lo que Dios me pide?"],
    oracion:"Señor, quiero obedecerte por amor, no por miedo. Pero te confieso que hay cosas que me pides que me cuestan. Fortalece mi voluntad. Que el amor que siento por ti sea más fuerte que el miedo o la comodidad. Hazme una persona de una sola pieza: que diga lo que siento y haga lo que digo. Amén."
  },
  {
    id:"paciencia", roman:"XVIII", name:"La Paciencia",
    verse:"La prueba de vuestra fe produce paciencia. Mas tenga la paciencia su obra completa, para que seáis perfectos y cabales, sin que os falte cosa alguna.",
    ref:"Santiago 1:3-4", refCode:"James+1%3A3",
    desc:"La paciencia no es resignación ni indiferencia. Es la capacidad activa de sostener el rumbo cuando los tiempos de Dios no coinciden con los propios. Santiago presenta algo paradójico: las pruebas producen paciencia, y la paciencia produce madurez. La semilla que crece debajo de la tierra antes de dar fruto es una imagen poderosa: en la oscuridad de la espera, algo está sucediendo que no se puede ver todavía.",
    refs:[{t:"Romanos 5:3-5",c:"Romans+5%3A3"},{t:"Lamentaciones 3:25-26",c:"Lamentations+3%3A25"},{t:"Salmo 27:14",c:"Psalm+27%3A14"},{t:"Hebreos 10:36",c:"Hebrews+10%3A36"}],
    preguntas:["¿Hay algo por lo que llevo tiempo esperando sin ver resultados?","¿La espera me está amargando o me está transformando?","¿Confío en que Dios trabaja incluso en el silencio?","¿Mi impaciencia con otros me impide ver lo que Dios hace en ellos?","¿Estoy dispuesto a esperar el tiempo de Dios aunque sea diferente al mío?"],
    oracion:"Señor, la espera es difícil. No entiendo tus tiempos y eso me desespera a veces. Pero tú eres bueno para los que en ti esperan. Ayúdame a confiar en que algo está creciendo debajo de la superficie aunque yo no lo vea. Dame la paciencia que no es resignación sino confianza activa. Amén."
  },
  {
    id:"solidaridad", roman:"XIX", name:"La Solidaridad",
    verse:"Sobrellevad los unos las cargas de los otros, y cumplid así la ley de Cristo.",
    ref:"Gálatas 6:2", refCode:"Galatians+6%3A2",
    desc:"La solidaridad es la virtud que convierte a un conjunto de individuos en una comunidad. El Nuevo Testamento presenta a la iglesia no como una suma de creyentes solitarios, sino como un cuerpo donde cada miembro está unido a los demás de forma real. «Si un miembro padece, todos padecen con él» (1 Corintios 12:26). La solidaridad cristiana no evalúa si el que necesita ayuda se la merece: ve la carga y se aproxima.",
    refs:[{t:"Hechos 2:44-45",c:"Acts+2%3A44"},{t:"Romanos 12:15",c:"Romans+12%3A15"},{t:"1 Corintios 12:25-26",c:"1+Corinthians+12%3A25"},{t:"Hechos 4:34",c:"Acts+4%3A34"}],
    preguntas:["¿Cargo solo con algo que debería compartir con mi comunidad?","¿Hay alguien cuya carga podría aliviar esta semana, de forma concreta?","¿Acepto ayuda cuando la necesito, o el orgullo me lo impide?","¿Me involucro en el sufrimiento ajeno o lo observo desde lejos?","¿Mi comunidad de fe practica la solidaridad real, o solo la predica?"],
    oracion:"Señor, enséñame a no caminar solo ni dejar caminar solos a los demás. Que la ley de Cristo — que es la ley del amor que se inclina — sea la ley de mi vida. Abre mis ojos para ver quién necesita que me acerque. Dame la humildad de también dejarme ayudar. Amén."
  },
  {
    id:"pureza", roman:"XX", name:"La Pureza",
    verse:"Bienaventurados los limpios de corazón, porque ellos verán a Dios.",
    ref:"Mateo 5:8", refCode:"Matthew+5%3A8",
    desc:"La pureza que Jesús bienaventura no es la perfección moral sin mancha, sino la integridad del corazón: un corazón sin doble intención, sin agenda escondida. «Ver a Dios» no es solo una promesa escatológica: es una experiencia presente. El corazón limpio ve a Dios en lo cotidiano. El corazón turbio lo pierde de vista. La pureza es integración: vivir de una sola pieza, que lo interior y lo exterior sean lo mismo.",
    refs:[{t:"Salmo 51:10",c:"Psalm+51%3A10"},{t:"Filipenses 4:8",c:"Philippians+4%3A8"},{t:"1 Timoteo 4:12",c:"1+Timothy+4%3A12"},{t:"1 Juan 3:2-3",c:"1+John+3%3A2"}],
    preguntas:["¿Qué enturbia mi corazón y le impide ver a Dios con claridad?","¿Cuido los pensamientos que habito, las imágenes que contemplo?","¿La pureza que busco nace del amor a Dios o del miedo?","¿Pido al Espíritu Santo que limpie lo que yo no puedo limpiar solo?","¿Hay coherencia entre lo que soy en privado y lo que presento en público?"],
    oracion:"Dios de santidad, crea en mí un corazón limpio. No puedo lograrlo solo. Renueva un espíritu recto dentro de mí. Que lo que pienso, miro, digo y hago apunte en una sola dirección: hacia ti. Y que ese corazón limpio pueda ver tu presencia en lo cotidiano. Amén."
  },
  {
    id:"servicio", roman:"XXI", name:"El Servicio",
    verse:"El que quiera hacerse grande entre vosotros será vuestro servidor, y el que quiera ser el primero entre vosotros será siervo de todos.",
    ref:"Marcos 10:43-44", refCode:"Mark+10%3A43",
    desc:"Jesús invirtió la lógica del poder. En el mundo, la grandeza se mide por cuántos te sirven; en el reino, por a cuántos servís. Y no lo dijo solo: lo vivió. El Hijo de Dios tomó una toalla y lavó los pies sucios de sus discípulos. Ese gesto concentra toda una filosofía: la dignidad no se pierde al servir, se revela. El servicio auténtico no busca reconocimiento.",
    refs:[{t:"Juan 13:14-15",c:"John+13%3A14"},{t:"Marcos 10:45",c:"Mark+10%3A45"},{t:"Gálatas 5:13",c:"Galatians+5%3A13"},{t:"Mateo 25:40",c:"Matthew+25%3A40"}],
    preguntas:["¿Sirvo para ser reconocido, o puedo servir en silencio cuando nadie mira?","¿A quién le lavé los pies esta semana — de forma concreta?","¿Hay personas a quienes considero, consciente o inconscientemente, indignas de mi servicio?","¿Me dejo servir por otros o solo sirvo para mantener el control?","¿El servicio que doy me cuesta algo real?"],
    oracion:"Señor que tomaste la toalla, enséñame a hacer lo mismo. Quiero servir sin escenario, sin expectativa de retorno. Perdóname por el servicio que solo doy cuando me verán. Que pueda encontrar grandeza en lo pequeño, en lo invisible, en lo que nadie agradece. Amén."
  },
  {
    id:"integridad", roman:"XXII", name:"La Integridad",
    verse:"Sea vuestro hablar: Sí, sí; No, no; porque lo que es más de esto, de mal procede.",
    ref:"Mateo 5:37", refCode:"Matthew+5%3A37",
    desc:"La integridad es la virtud de vivir de una sola pieza. Que lo que se dice en público sea lo mismo que se hace en privado. Que el «sí» sea siempre sí, y el «no» sea siempre no, sin rodeos ni juegos. Jesús va a la raíz: la necesidad de juramentos complicados viene de que no se confía en la palabra de la persona. La persona íntegra no necesita reforzar sus promesas: su historia habla por ella.",
    refs:[{t:"Proverbios 11:3",c:"Proverbs+11%3A3"},{t:"Lucas 16:10",c:"Luke+16%3A10"},{t:"2 Corintios 8:21",c:"2+Corinthians+8%3A21"},{t:"1 Tesalonicenses 2:10",c:"1+Thessalonians+2%3A10"}],
    preguntas:["¿Hay diferencia entre lo que soy en público y lo que soy en privado?","¿Cumplo mis promesas aunque me cueste más de lo que calculé?","¿Hay áreas donde vivo de manera inconsistente con los valores que declaro?","¿Mi 'sí' es siempre sí y mi 'no' siempre no?","¿Las personas más cercanas dirían que soy íntegro/a?"],
    oracion:"Señor que todo lo ves, quiero vivir de una sola pieza delante de ti. Sin actuaciones, sin dobles caras. Hoy te traigo las inconsistencias que conozco y no he querido enfrentar. Dame la gracia de la integridad: que mis palabras y mis acciones sean lo mismo. Amén."
  },
  {
    id:"alegria", roman:"XXIII", name:"La Alegría",
    verse:"Estas cosas os he hablado, para que mi gozo esté en vosotros, y vuestro gozo sea cumplido.",
    ref:"Juan 15:11", refCode:"John+15%3A11",
    desc:"La alegría cristiana no es una emoción que se produce: es un fruto que crece. Jesús habla de un gozo que es el suyo propio, trasladado a sus discípulos — su fuente no son las circunstancias favorables sino la relación con el Padre. Pablo puede escribir «estad siempre gozosos» desde una prisión no porque esté fingiendo optimismo, sino porque el gozo del que habla es independiente de lo que le rodea.",
    refs:[{t:"Filipenses 4:4",c:"Philippians+4%3A4"},{t:"Nehemías 8:10",c:"Nehemiah+8%3A10"},{t:"Romanos 15:13",c:"Romans+15%3A13"},{t:"1 Tesalonicenses 5:16",c:"1+Thessalonians+5%3A16"}],
    preguntas:["¿Confundo la alegría cristiana con la ausencia de problemas?","¿Hay gozo real en mi vida que no depende de cómo están yendo las cosas?","¿Transmito alegría a los que me rodean, o mi desánimo se contagia primero?","¿Qué me roba la alegría con más frecuencia? ¿Qué dice eso de mis apegos?","¿Celebro activamente lo que Dios hace, o me quedo más en la queja?"],
    oracion:"Señor del gozo, enséñame a alegrarme en ti. No en las circunstancias, no en los logros, sino en ti, que eres el mismo ayer, hoy y siempre. Lléname del gozo que es fruto de tu Espíritu. Que ese gozo se contagie a quienes están a mi alrededor. Amén."
  },
  {
    id:"reconciliacion", roman:"XXIV", name:"La Reconciliación",
    verse:"Todo esto proviene de Dios, quien nos reconcilió consigo mismo por Cristo, y nos dio el ministerio de la reconciliación.",
    ref:"2 Corintios 5:18", refCode:"2+Corinthians+5%3A18",
    desc:"La reconciliación es el horizonte al que apuntan todas las demás virtudes. Dios mismo se reconcilió con la humanidad a través de Cristo, y eso le da al creyente tanto el modelo como el mandato: «nos dio el ministerio de la reconciliación». La reconciliación implica atravesar lo que separó, acortar la distancia, estar dispuesto a dar el primer paso. No borra el pasado, pero lo transforma. No finge que nada pasó, pero decide que lo sucedido no tendrá la última palabra.",
    refs:[{t:"Mateo 5:23-24",c:"Matthew+5%3A23"},{t:"Romanos 5:10-11",c:"Romans+5%3A10"},{t:"Colosenses 1:20",c:"Colossians+1%3A20"},{t:"Efesios 2:14-16",c:"Ephesians+2%3A14"}],
    preguntas:["¿Hay alguna relación rota que lleva demasiado tiempo rota?","¿Estoy dispuesto a dar el primer paso aunque no sea el principal culpable?","¿He confundido la reconciliación con fingir que nada pasó?","¿Soy un agente activo de reconciliación en mi familia o comunidad?","¿He experimentado la reconciliación con Dios de manera que pueda transmitirla?"],
    oracion:"Dios de la reconciliación, tú diste el primer paso cuando yo todavía era enemigo tuyo. Ahora te pido que ese mismo poder se mueva en mis relaciones rotas. Dame el valor de dar el primer paso donde hay distancia o herida. Úsame como agente de reconciliación. Que lo que Cristo hizo por mí fluya a través de mí hacia otros. Amén."
  }
];

/* ── Helpers ──────────────────────────────────────────── */
function bgUrl(refCode) {
  return `https://www.biblegateway.com/passage/?search=${refCode}&version=RVR1960`;
}

function currentPage() {
  const path = window.location.pathname;
  const file = path.split('/').pop().replace('.html','');
  return file || 'index';
}

/* ── Construir topbar ────────────────────────────────── */
function buildTopbar(activeId) {
  const idx  = VIRTUDES.findIndex(v => v.id === activeId);
  const isHome = !activeId || activeId === 'index';
  const prev = idx > 0  ? VIRTUDES[idx-1] : null;
  const next = idx >= 0 && idx < VIRTUDES.length-1 ? VIRTUDES[idx+1] : null;

  const currentLabel = isHome
    ? '<span>PÁGINA PRINCIPAL</span>'
    : `<span>VIRTUD ${VIRTUDES[idx]?.roman || ''} &nbsp;·&nbsp;</span><span class="active-name">${VIRTUDES[idx]?.name || ''}</span>`;

  const prevHref = isHome ? null : (prev ? `${prev.id}.html` : null);
  const nextHref = isHome ? `${VIRTUDES[0].id}.html` : (next ? `${next.id}.html` : null);

  document.getElementById('topbar').innerHTML = `
    <div class="topbar-inner">
      <a class="topbar-logo" href="index.html">
        <span class="lnum">24</span>
        <span class="ltxt">
          <span>VIRTUDES</span>
          <span>LA PALABRA QUE TRANSFORMA</span>
        </span>
      </a>

      <button class="nav-selector-btn" id="selectorBtn" onclick="toggleDropdown()">
        ✦ &nbsp;ELEGIR VIRTUD
        <span class="arrow">▾</span>
      </button>

      <div class="topbar-current">${currentLabel}</div>

      <div class="topbar-nav">
        ${prevHref
          ? `<a class="nav-arrow" href="${prevHref}" title="Anterior">◀</a>`
          : `<span class="nav-arrow disabled">◀</span>`}
        ${nextHref
          ? `<a class="nav-arrow" href="${nextHref}" title="Siguiente">▶</a>`
          : `<span class="nav-arrow disabled">▶</span>`}
      </div>
    </div>

    <div class="dropdown-panel" id="dropdownPanel">
      <div class="dropdown-inner">
        <div class="dropdown-title">✦ &nbsp; SELECCIONAR VIRTUD &nbsp; ✦</div>
        <a href="index.html" class="virtud-link${isHome?' active':''}">
          <span class="vnum">✦</span> Página Principal
        </a>
        <div class="virtud-grid" style="margin-top:0.8rem">
          ${VIRTUDES.map(v =>
            `<a href="${v.id}.html" class="virtud-link${v.id===activeId?' active':''}">
              <span class="vnum">${v.roman}</span>${v.name}
            </a>`
          ).join('')}
        </div>
      </div>
    </div>
  `;
}

function toggleDropdown() {
  const btn   = document.getElementById('selectorBtn');
  const panel = document.getElementById('dropdownPanel');
  btn.classList.toggle('open');
  panel.classList.toggle('open');
}

/* Cerrar dropdown al hacer click fuera */
document.addEventListener('click', e => {
  if (!e.target.closest('#topbar')) {
    document.getElementById('selectorBtn')?.classList.remove('open');
    document.getElementById('dropdownPanel')?.classList.remove('open');
  }
});

/* Cerrar al presionar Escape */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.getElementById('selectorBtn')?.classList.remove('open');
    document.getElementById('dropdownPanel')?.classList.remove('open');
  }
});

/* ── Back to top ─────────────────────────────────────── */
function initBackTop() {
  const btn = document.getElementById('back-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, {passive:true});
}
