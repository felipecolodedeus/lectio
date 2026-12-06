/* LECTIO — Orações Eucarísticas (Missal Romano, uso no Brasil).
   Formato de cada linha: [tipo, texto]
     "c"  = Celebrante          "a"  = Assembleia (resposta)
     "k"  = palavras da consagração (Celebrante, em destaque)
     "r"  = rubrica / explicação (o que acontece)
     "mf" = Mistério da fé (aclamação memorial, com seletor)
   Para corrigir um texto, edite a linha correspondente abaixo. */
(function(){
  "use strict";
  var PAO = "Tomai, todos, e comei: isto é o meu Corpo, que será entregue por vós.";
  var CALICE = "Tomai, todos, e bebei: este é o cálice do meu Sangue, o Sangue da nova e eterna aliança, que será derramado por vós e por muitos para remissão dos pecados. Fazei isto em memória de mim.";
  var MOSTRA_PAO = ["r","O sacerdote mostra a hóstia consagrada ao povo e faz genuflexão em adoração."];
  var MOSTRA_CAL = ["r","O sacerdote mostra o cálice ao povo e faz genuflexão em adoração."];
  var ENVIAI = ["a","Enviai o vosso Espírito Santo!"];
  var OFERTA = ["a","Recebei, ó Senhor, a nossa oferta!"];
  var UM_CORPO = ["a","Fazei de nós um só corpo e um só espírito!"];
  var IGREJA = ["a","Lembrai-vos, ó Pai, da vossa Igreja!"];
  var LUZ = ["a","Concedei-lhes, ó Senhor, a luz eterna!"];
  var PREF_VAR = "O sacerdote reza o Prefácio, que muda conforme o tempo litúrgico ou a festa do dia. Ele termina convidando todos a cantar o Santo.";

  function consagracao(introPao, introCalice){
    return [["c",introPao],["k",PAO],MOSTRA_PAO,["c",introCalice],["k",CALICE],MOSTRA_CAL,["mf"]];
  }

  /* Corpo comum das Orações para Diversas Necessidades (I a IV) */
  function diversas(intercessao){
    return [
      ["c","Na verdade, vós sois santo e digno de louvor, ó Deus, que amais os seres humanos e sempre os assistis no caminho da vida. Na verdade, é bendito o vosso Filho, presente no meio de nós, quando nos reunimos por seu amor. Como outrora aos discípulos, ele nos revela as Escrituras e parte o pão para nós."],
      ["a","O vosso Filho permaneça entre nós!"],
      ["c","Nós vos suplicamos, Pai de bondade, que envieis o vosso Espírito Santo para santificar estes dons do pão e do vinho, a fim de que se tornem para nós o Corpo e ✠ o Sangue de nosso Senhor Jesus Cristo."],
      ["a","Mandai o vosso Espírito Santo!"]
    ].concat(consagracao(
      "Na véspera de sua paixão, durante a última Ceia, ele tomou o pão, deu graças, e o partiu e entregou aos seus discípulos, dizendo:",
      "Do mesmo modo, ao fim da ceia, ele tomou o cálice em suas mãos, deu graças novamente e o entregou a seus discípulos, dizendo:"
    )).concat([
      ["c","Celebrando, pois, ó Pai santo, a memória de Cristo, vosso Filho, nosso Salvador, que pela paixão e morte de cruz fizestes entrar na glória da ressurreição e colocastes à vossa direita, anunciamos a obra do vosso amor até que ele venha, e vos oferecemos o pão da vida e o cálice da bênção."],
      OFERTA,
      ["c","Olhai com bondade a oferta da vossa Igreja. Nela vos apresentamos o sacrifício pascal de Cristo, que vos foi entregue. E concedei que, pela força do Espírito do vosso amor, sejamos contados, agora e por toda a eternidade, entre os membros do vosso Filho, cujo Corpo e Sangue comungamos."],
      UM_CORPO
    ]).concat(intercessao).concat([
      ["c","Lembrai-vos também dos nossos irmãos e irmãs que adormeceram na paz do vosso Cristo e de todos os falecidos cuja fé só vós conhecestes: acolhei-os na luz da vossa face e concedei-lhes, no dia da ressurreição, a plenitude da vida."],
      LUZ,
      ["c","Concedei-nos ainda, no fim da nossa peregrinação terrestre, chegar todos à morada eterna, onde viveremos para sempre convosco; e, em comunhão com a bem-aventurada Virgem Maria, Mãe de Deus, com São José, seu esposo, com os Apóstolos e Mártires e todos os Santos, vos louvaremos e glorificaremos, por Jesus Cristo, vosso Filho."]
    ]);
  }

  var OES = [
    {
      id:"oe1", nome:"Oração Eucarística I", sub:"Cânon Romano",
      uso:"A mais antiga oração eucarística do rito romano. Usada sobretudo em domingos e solenidades.",
      prefacio:null,
      corpo:[
        ["c","Pai de misericórdia, a quem sobem nossos louvores, nós vos pedimos, por Jesus Cristo, vosso Filho e Senhor nosso, que abençoeis ✠ estas oferendas apresentadas ao vosso altar."],
        ["a","Abençoai nossa oferenda, ó Senhor!"],
        ["c","Nós as oferecemos pela vossa Igreja santa e católica: concedei-lhe paz e proteção, unindo-a num só corpo e governando-a por toda a terra. Nós as oferecemos também pelo vosso servo o Papa N., por nosso Bispo N., e por todos os que guardam a fé que receberam dos Apóstolos."],
        ["a","Conservai a vossa Igreja sempre unida!"],
        ["c","Lembrai-vos, ó Pai, dos vossos filhos e filhas N. N. e de todos os que circundam este altar, dos quais conheceis a fidelidade e a dedicação em vos servir. Eles vos oferecem conosco este sacrifício de louvor por si e por todos os seus, e elevam a vós as suas preces para alcançar o perdão de suas faltas, a segurança em suas vidas e a salvação que esperam."],
        ["a","Lembrai-vos, ó Pai, de vossos filhos!"],
        ["c","Em comunhão com toda a Igreja, veneramos a sempre Virgem Maria, Mãe de nosso Deus e Senhor Jesus Cristo; e também São José, esposo de Maria, os santos Apóstolos e Mártires: Pedro e Paulo, André e todos os vossos Santos. Por seus méritos e preces, concedei-nos sempre a vossa proteção."],
        ["a","Em comunhão com toda a Igreja aqui estamos!"],
        ["c","Recebei, ó Pai, com bondade, a oferenda dos vossos servos e de toda a vossa família; dai-nos sempre a vossa paz, livrai-nos da condenação eterna e acolhei-nos entre os vossos eleitos."],
        ["c","Dignai-vos, ó Pai, aceitar e santificar estas oferendas, a fim de que se tornem para nós o Corpo e ✠ o Sangue de Jesus Cristo, vosso Filho e Senhor nosso."],
        ENVIAI
      ].concat(consagracao(
        "Na noite em que ia ser entregue, ele tomou o pão em suas santas e veneráveis mãos, elevou os olhos ao céu, a vós, ó Pai todo-poderoso, pronunciou a bênção de ação de graças, partiu o pão e o deu a seus discípulos, dizendo:",
        "Do mesmo modo, no fim da ceia, ele tomou este precioso cálice em suas santas e veneráveis mãos, pronunciou novamente a bênção de ação de graças e o deu a seus discípulos, dizendo:"
      )).concat([
        ["c","Celebrando, pois, a memória da bem-aventurada paixão do vosso Filho, da sua ressurreição dentre os mortos e gloriosa ascensão aos céus, nós, vossos servos, e também vosso povo santo, vos oferecemos, ó Pai, dentre os bens que nos destes, o sacrifício perfeito e santo, pão da vida eterna e cálice da salvação."],
        OFERTA,
        ["c","Recebei, ó Pai, esta oferenda, como recebestes a oferta de Abel, o sacrifício de Abraão e os dons de Melquisedeque. Nós vos suplicamos que ela seja levada à vossa presença, para que, ao participarmos deste altar, recebendo o Corpo e o Sangue de vosso Filho, sejamos repletos de todas as graças e bênçãos do céu."],
        UM_CORPO,
        ["c","Lembrai-vos, ó Pai, dos vossos filhos e filhas N. N. que nos precederam com o sinal da fé e dormem o sono da paz. A eles, e a todos os que descansam no Cristo, concedei o repouso, a luz e a paz."],
        LUZ,
        ["c","E a todos nós, pecadores, que confiamos na vossa imensa misericórdia, concedei, não por nossos méritos, mas por vossa bondade, o convívio dos Apóstolos e Mártires: João Batista e Estêvão, Matias e Barnabé e todos os vossos Santos. Por Cristo, Senhor nosso. Por ele não cessais de criar e santificar estes bens e distribuí-los entre nós."]
      ])
    },
    {
      id:"oe2", nome:"Oração Eucarística II", sub:"A mais breve",
      uso:"A mais curta. Muito usada nas Missas durante a semana.",
      prefacio:"Na verdade, é justo e necessário, é nosso dever e salvação dar-vos graças, sempre e em todo lugar, Pai santo, por Jesus Cristo, vosso Filho amado. Ele é a vossa Palavra, por quem tudo criastes. Vós no-lo enviastes como Salvador e Redentor, feito homem pelo Espírito Santo e nascido da Virgem Maria. Ele, cumprindo a vossa vontade e conquistando para vós um povo santo, estendeu os braços na hora da sua paixão, para destruir a morte e manifestar a ressurreição. Por isso, com os Anjos e todos os Santos, proclamamos a vossa glória, cantando (dizendo) a uma só voz:",
      prefNota:"Esta oração tem prefácio próprio, mas o sacerdote pode usar outro prefácio do dia.",
      corpo:[
        ["c","Na verdade, ó Pai, vós sois santo, fonte de toda santidade. Santificai, pois, estes dons, derramando sobre eles o vosso Espírito, a fim de que se tornem para nós o Corpo e ✠ o Sangue de nosso Senhor Jesus Cristo."],
        ENVIAI
      ].concat(consagracao(
        "Estando para ser entregue e abraçando livremente a paixão, ele tomou o pão, deu graças, e o partiu e deu a seus discípulos, dizendo:",
        "Do mesmo modo, no fim da ceia, ele tomou o cálice em suas mãos, deu graças novamente e o deu a seus discípulos, dizendo:"
      )).concat([
        ["c","Celebrando, pois, o memorial da morte e ressurreição do vosso Filho, nós vos oferecemos, ó Pai, o pão da vida e o cálice da salvação; e vos agradecemos porque nos tornastes dignos de estar aqui na vossa presença e vos servir."],
        OFERTA,
        ["c","E nós vos suplicamos que, participando do Corpo e Sangue de Cristo, sejamos reunidos pelo Espírito Santo num só corpo."],
        UM_CORPO,
        ["c","Lembrai-vos, ó Pai, da vossa Igreja que se faz presente pelo mundo inteiro: que ela cresça na caridade, em comunhão com o Papa N., com o nosso Bispo N. e todos os ministros do vosso povo."],
        IGREJA,
        ["c","Lembrai-vos também dos nossos irmãos e irmãs que adormeceram na esperança da ressurreição e de todos os que partiram desta vida: acolhei-os junto a vós na luz da vossa face."],
        LUZ,
        ["c","Enfim, nós vos pedimos, tende piedade de todos nós e dai-nos participar da vida eterna, com a Virgem Maria, Mãe de Deus, com São José, seu esposo, com os Apóstolos e todos os que neste mundo vos serviram, a fim de vos louvarmos e glorificarmos, por Jesus Cristo, vosso Filho."]
      ])
    },
    {
      id:"oe3", nome:"Oração Eucarística III", sub:"Domingos e festas",
      uso:"Muito usada aos domingos e nas festas.",
      prefacio:null,
      corpo:[
        ["c","Na verdade, vós sois santo, ó Deus do universo, e tudo o que criastes proclama o vosso louvor, porque, por Jesus Cristo, vosso Filho e Senhor nosso, e pela força do Espírito Santo, dais vida e santidade a todas as coisas e não cessais de reunir o vosso povo, para que vos ofereça em toda parte, do nascer ao pôr do sol, um sacrifício perfeito."],
        ["a","Santificai e reuni o vosso povo!"],
        ["c","Por isso, nós vos suplicamos: santificai pelo Espírito Santo as oferendas que vos apresentamos para serem consagradas, a fim de que se tornem o Corpo e ✠ o Sangue de vosso Filho, nosso Senhor Jesus Cristo, que nos mandou celebrar este mistério."],
        ["a","Santificai nossa oferenda, ó Senhor!"]
      ].concat(consagracao(
        "Na noite em que ia ser entregue, ele tomou o pão, deu graças, e o partiu e deu a seus discípulos, dizendo:",
        "Do mesmo modo, no fim da ceia, ele tomou o cálice em suas mãos, deu graças novamente e o deu a seus discípulos, dizendo:"
      )).concat([
        ["c","Celebrando agora, ó Pai, o memorial da paixão redentora do vosso Filho, da sua gloriosa ressurreição e ascensão ao céu, e enquanto esperamos a sua nova vinda, nós vos oferecemos em ação de graças este sacrifício vivo e santo."],
        OFERTA,
        ["c","Olhai com bondade a oblação da vossa Igreja e reconhecei nela o sacrifício que nos reconciliou convosco; concedei que, alimentando-nos com o Corpo e o Sangue do vosso Filho, repletos do Espírito Santo, nos tornemos em Cristo um só corpo e um só espírito."],
        UM_CORPO,
        ["c","Que ele faça de nós uma oferenda perfeita para alcançarmos a vida eterna com os vossos eleitos: a santíssima Virgem Maria, Mãe de Deus, São José, seu esposo, os vossos santos Apóstolos e gloriosos Mártires, (o santo do dia ou o padroeiro) e todos os Santos, por cuja intercessão esperamos sempre contar com o vosso socorro."],
        ["a","Fazei de nós uma perfeita oferenda!"],
        ["c","E agora, nós vos suplicamos, ó Pai, que este sacrifício da nossa reconciliação estenda a paz e a salvação ao mundo inteiro. Confirmai na fé e na caridade a vossa Igreja que caminha neste mundo com o vosso servo o Papa N. e o nosso Bispo N., com os Bispos do mundo inteiro, o clero e todo o povo que conquistastes."],
        IGREJA,
        ["c","Atendei às preces da vossa família, que está aqui na vossa presença. Reuni em vós, Pai de misericórdia, todos os vossos filhos e filhas dispersos pelo mundo inteiro."],
        ["c","Acolhei com bondade no vosso reino os nossos irmãos e irmãs que partiram desta vida e todos os que morreram na vossa amizade. Unidos a eles, esperamos também nós saciar-nos eternamente da vossa glória, por Cristo, Senhor nosso. Por ele dais ao mundo todo bem e toda graça."],
        LUZ
      ])
    },
    {
      id:"oe4", nome:"Oração Eucarística IV", sub:"A história da salvação",
      uso:"Percorre toda a história da salvação, da criação até Cristo. Tem prefácio fixo, por isso não é usada quando o dia tem prefácio próprio.",
      prefacio:"Na verdade, é justo dar-vos graças, é bom glorificar-vos, Pai santo, porque sois o único Deus vivo e verdadeiro, que existis antes de todo o tempo e permaneceis para sempre, habitando em luz inacessível. Mas, porque sois o sumo bem e a fonte da vida, criastes todas as coisas para cobrir de bênçãos as vossas criaturas e alegrar a muitos com o esplendor da vossa luz. Por isso, estão diante de vós inumeráveis coros de Anjos, que vos servem dia e noite e, contemplando a glória da vossa face, vos louvam sem cessar. Com eles também nós e, por nossa voz, todas as criaturas do universo celebramos exultantes o vosso nome, cantando (dizendo):",
      prefNota:"Prefácio próprio e obrigatório desta oração.",
      corpo:[
        ["c","Nós proclamamos a vossa grandeza, Pai santo, a sabedoria e o amor com que fizestes todas as coisas. Criastes o ser humano à vossa imagem e lhe confiastes todo o universo, para que, servindo somente a vós, seu Criador, cuidasse de toda criatura. E quando pela desobediência perdeu a vossa amizade, não o abandonastes ao poder da morte. A todos socorrestes com bondade, para que, ao procurar-vos, vos pudessem encontrar. E ainda mais: oferecestes muitas vezes aliança à humanidade e a instruístes pelos profetas na esperança da salvação."],
        ["c","E de tal modo, Pai santo, amastes o mundo que, chegada a plenitude dos tempos, nos enviastes vosso próprio Filho para ser o nosso Salvador. Verdadeiro homem, concebido do Espírito Santo e nascido da Virgem Maria, viveu em tudo a condição humana, menos o pecado; anunciou aos pobres a salvação, aos oprimidos, a liberdade, aos tristes, a alegria. E, para realizar o vosso desígnio de amor, entregou-se à morte e, ressuscitando dos mortos, venceu a morte e renovou a vida."],
        ["c","E, a fim de não mais vivermos para nós, mas para ele, que por nós morreu e ressuscitou, enviou de vós, ó Pai, o Espírito Santo, como primeiro dom aos que acreditam, para santificar todas as coisas, levando à plenitude a sua obra no mundo."],
        ["c","Por isso, nós vos pedimos que o mesmo Espírito Santo santifique estas oferendas, a fim de que se tornem o Corpo e ✠ o Sangue de Jesus Cristo, vosso Filho e Senhor nosso, para celebrarmos este grande mistério que ele nos deixou em sinal da eterna aliança."],
        ENVIAI
      ].concat(consagracao(
        "Quando, pois, chegou a hora em que por vós, ó Pai, ia ser glorificado, tendo amado os seus que estavam no mundo, amou-os até o fim. Enquanto ceavam, ele tomou o pão, pronunciou a bênção, partiu-o e o deu a seus discípulos, dizendo:",
        "Do mesmo modo, ele tomou em suas mãos o cálice com vinho, deu graças e o deu a seus discípulos, dizendo:"
      )).concat([
        ["c","Celebrando agora, ó Pai, o memorial da nossa redenção, anunciamos a morte de Cristo e sua descida entre os mortos, proclamamos a sua ressurreição e ascensão à vossa direita, e, esperando a sua vinda gloriosa, nós vos oferecemos o seu Corpo e Sangue, sacrifício do vosso agrado e salvação do mundo inteiro."],
        OFERTA,
        ["c","Olhai com bondade o sacrifício que destes à vossa Igreja e concedei aos que vamos participar do mesmo pão e do mesmo cálice que, reunidos pelo Espírito Santo num só corpo, nos tornemos em Cristo um sacrifício vivo para o louvor da vossa glória."],
        ["a","Fazei de nós um sacrifício de louvor!"],
        ["c","E agora, ó Pai, lembrai-vos de todos pelos quais vos oferecemos este sacrifício: o vosso servo o Papa N., o nosso Bispo N., os Bispos do mundo inteiro, os presbíteros e todos os ministros, os fiéis que, ao redor deste altar, se unem à nossa oferta, o povo que vos pertence e todos os que vos procuram de coração sincero."],
        IGREJA,
        ["c","Lembrai-vos também dos que morreram na paz do vosso Cristo e de todos os mortos, dos quais só vós conhecestes a fé."],
        LUZ,
        ["c","E a nós, vossos filhos e filhas, concedei, ó Pai de bondade, alcançar a herança eterna, com a Virgem Maria, Mãe de Deus, com São José, seu esposo, com os Apóstolos e todos os Santos, no vosso reino, onde, com todas as criaturas, libertas da corrupção do pecado e da morte, vos glorificaremos por Cristo, Senhor nosso, por quem dais ao mundo todo bem e toda graça."]
      ])
    },
    {
      id:"oe5", nome:"Oração Eucarística V", sub:"Própria do Brasil",
      uso:"Composta para o Brasil. Linguagem simples, com muitas respostas da assembleia. Tem aclamação memorial própria.",
      prefacio:null,
      prefRubrica:"O sacerdote reza o Prefácio próprio desta oração, que dá graças a Deus por Cristo e pela Igreja que caminha unida. Ele termina convidando todos a cantar o Santo.",
      aclamacaoPropria:true,
      corpo:[
        ["c","Senhor, vós que sempre quisestes ficar muito perto de nós, vivendo conosco no Cristo, falando conosco por ele, mandai o vosso Espírito Santo, a fim de que as oferendas que vos trazemos se mudem no Corpo ✠ e no Sangue de nosso Senhor Jesus Cristo."],
        ["a","Mandai o vosso Espírito Santo!"]
      ].concat(consagracao(
        "Na noite em que ia ser entregue, durante a ceia com seus apóstolos, Jesus, tendo o pão em suas mãos, olhou para o céu e deu graças, partiu o pão e o entregou a seus discípulos, dizendo:",
        "Do mesmo modo, ao fim da ceia, tomou o cálice de vinho em suas mãos, deu graças novamente e o entregou a seus amigos, dizendo:"
      )).concat([
        ["c","Recordamos, ó Pai, neste momento, a paixão de Jesus, nosso Senhor, sua ressurreição e ascensão; nós queremos a vós oferecer este Pão que alimenta e que dá vida, este Vinho que nos salva e dá coragem."],
        OFERTA,
        ["c","E quando recebermos Pão e Vinho, o Corpo e Sangue dele oferecidos, o Espírito nos una num só corpo, pra sermos um só povo em seu amor."],
        ["a","O Espírito nos una num só corpo!"],
        ["c","Protegei vossa Igreja que caminha nas estradas do mundo rumo ao céu, cada dia renovando a esperança de chegar junto a vós, na vossa paz."],
        ["a","Caminhamos na estrada de Jesus!"],
        ["c","Dai ao santo Padre, o Papa N., ser bem firme na fé, na caridade, e a N., que é Bispo desta Igreja, muita luz para guiar o seu rebanho."],
        ["a","Caminhamos na estrada de Jesus!"],
        ["c","Esperamos entrar na vida eterna com a Virgem, Mãe de Deus e da Igreja, São José, seu esposo, os apóstolos e todos os santos, que na vida souberam amar Cristo e seus irmãos."],
        ["a","Esperamos entrar na vida eterna!"],
        ["c","A todos que chamastes para outra vida na vossa amizade, e aos marcados com a cruz de Cristo, dai a luz que não se apaga, e a paz."],
        LUZ,
        ["c","E a nós, que agora estamos reunidos e somos povo santo e pecador, dai força para construirmos juntos o vosso reino, que também é nosso."]
      ])
    },
    {
      id:"dn1", nome:"Diversas Necessidades I", sub:"A Igreja a caminho da unidade (antiga VI-A)",
      uso:"Para Missas pela Igreja, pela unidade dos cristãos, encontros e sínodos.",
      prefacio:null,
      prefRubrica:"O sacerdote reza o Prefácio próprio (“A Igreja a caminho da unidade”), que agradece a Deus por reunir na Igreja pessoas de todas as raças e línguas. Ele termina convidando todos a cantar o Santo.",
      corpo:diversas([
        ["c","Renovai, Senhor, à luz do Evangelho, a vossa Igreja (que está em N.). Fortalecei os laços da unidade entre os fiéis leigos e os pastores do vosso povo, o nosso Papa N., o nosso Bispo N. e todos os Bispos, para que o vosso povo, neste mundo dilacerado por discórdias, brilhe como sinal profético de unidade e de paz."],
        ["a","Confirmai o vosso povo na unidade!"]
      ])
    },
    {
      id:"dn2", nome:"Diversas Necessidades II", sub:"Deus conduz sua Igreja pelo caminho da salvação (antiga VI-B)",
      uso:"Para Missas pela Igreja e por necessidades do povo de Deus.",
      prefacio:null,
      prefRubrica:"O sacerdote reza o Prefácio próprio (“Deus conduz sua Igreja pelo caminho da salvação”), que lembra como Deus guiou seu povo no deserto e continua guiando a Igreja. Ele termina convidando todos a cantar o Santo.",
      corpo:diversas([
        ["c","Fortalecei na unidade os convidados à vossa mesa. Em comunhão com o nosso Papa N. e o nosso Bispo N., com todos os Bispos, presbíteros e diáconos e todo o vosso povo, possamos irradiar confiança e alegria e caminhar com fé e esperança pelas estradas da vida."],
        IGREJA
      ])
    },
    {
      id:"dn3", nome:"Diversas Necessidades III", sub:"Jesus, caminho para o Pai (antiga VI-C)",
      uso:"Para Missas pela evangelização, pelas vocações e pela missão.",
      prefacio:null,
      prefRubrica:"O sacerdote reza o Prefácio próprio (“Jesus, caminho para o Pai”), que proclama Jesus como caminho, verdade e vida. Ele termina convidando todos a cantar o Santo.",
      corpo:diversas([
        ["c","Por esta participação no mistério, Pai todo-poderoso, santificai-nos pelo vosso Espírito e fazei-nos semelhantes à imagem do vosso Filho. Confirmai-nos na unidade, em comunhão com o nosso Papa N. e o nosso Bispo N., com todos os Bispos, presbíteros e diáconos e todo o vosso povo."],
        ["c","Fazei que todos os fiéis da Igreja, discernindo os sinais dos tempos à luz da fé, se empenhem plenamente no serviço do Evangelho. Tornai-nos abertos e disponíveis para todos os irmãos e irmãs que encontramos em nosso caminho, para que possamos partilhar suas dores e angústias, suas alegrias e esperanças, e andar juntos no caminho da salvação."],
        IGREJA
      ])
    },
    {
      id:"dn4", nome:"Diversas Necessidades IV", sub:"Jesus que passa fazendo o bem (antiga VI-D)",
      uso:"Para Missas pelos que sofrem, pelos pobres, pela caridade e pela justiça.",
      prefacio:null,
      prefRubrica:"O sacerdote reza o Prefácio próprio (“Jesus que passa fazendo o bem”), que lembra Jesus acolhendo os pobres, os doentes e os pecadores. Ele termina convidando todos a cantar o Santo.",
      corpo:diversas([
        ["c","Aperfeiçoai a vossa Igreja (que está em N.) na fé e no amor, em comunhão com o nosso Papa N. e o nosso Bispo N., com todos os Bispos, presbíteros e diáconos e todo o povo que conquistastes."],
        ["c","Dai-nos olhos para ver as necessidades e os sofrimentos dos nossos irmãos e irmãs; inspirai-nos palavras e ações para confortar os desanimados e oprimidos; fazei que, a exemplo de Cristo e seguindo o seu mandamento, nos empenhemos lealmente no serviço a eles. Vossa Igreja seja testemunha viva da verdade e da liberdade, da justiça e da paz, para que toda a humanidade se abra à esperança de um mundo novo."],
        ["a","Ajudai-nos a criar um mundo novo!"]
      ])
    },
    {
      id:"rc1", nome:"Reconciliação I", sub:"Oração Eucarística sobre a Reconciliação I",
      uso:"Própria da Quaresma e de celebrações penitenciais; fala do perdão de Deus que nunca desiste de nós.",
      prefacio:"Na verdade, é justo e necessário, é nosso dever e salvação dar-vos graças, sempre e em todo lugar, Senhor, Pai santo, Deus eterno e todo-poderoso. Vós não cessais de nos chamar a uma vida plena e, sendo rico em misericórdia, sempre ofereceis o perdão e convidais os pecadores a confiar unicamente em vossa bondade. Jamais vos afastastes dos que se afastaram de vós e, por vosso Filho Jesus, nosso Redentor, vos unistes novamente à humanidade num vínculo de amor tão estreito que nada poderá romper. E agora, enquanto ofereceis ao vosso povo um tempo de graça e reconciliação, concedeis que, voltando-se para vós em Cristo, coloque nele toda a sua esperança e se dedique ao serviço de todos, confiando no poder do Espírito Santo. Por isso, cheios de admiração, exaltamos a força do vosso amor e, proclamando a alegria da salvação, com os inumeráveis coros celestes cantamos (dizemos) a uma só voz:",
      prefNota:"Prefácio próprio desta oração.",
      corpo:[
        ["c","Na verdade, ó Pai, vós sois santo e desde a criação do mundo não cessais de realizar o bem, para que sejamos santos como vós sois santo."],
        ["c","Olhai, ó Pai, com bondade o vosso povo e derramai a efusão do Espírito Santo sobre estes dons, para que se tornem o Corpo e ✠ o Sangue do vosso amado Filho Jesus Cristo, em quem também nós somos vossos filhos e filhas."],
        ENVIAI,
        ["c","Quando estávamos perdidos e incapazes de nos aproximar de vós, nos amastes com o maior amor: vosso Filho, que é o único Justo, entregou-se em nossas mãos e deixou-se pregar na cruz. Antes, porém, de estender os braços entre o céu e a terra, como sinal perene da vossa aliança, quis celebrar a Páscoa com os seus discípulos."]
      ].concat(consagracao(
        "Durante a ceia, tomou o pão, deu graças, e o partiu e deu a seus discípulos, dizendo:",
        "Do mesmo modo, ao fim da ceia, sabendo que ia reconciliar todas as coisas em si mesmo pelo seu Sangue derramado na cruz, tomou o cálice com vinho, deu graças novamente e o deu a seus discípulos, dizendo:"
      )).concat([
        ["c","Celebrando, pois, o memorial do vosso Filho Jesus Cristo, nossa Páscoa e nossa paz definitiva, de sua morte e ressurreição dos mortos, enquanto esperamos o dia feliz de sua vinda, nós vos oferecemos, ó Deus fiel e verdadeiro, a vítima que reconcilia convosco a humanidade."],
        OFERTA,
        ["c","Olhai com bondade, Pai santo, aqueles que unis a vós pelo sacrifício do vosso Filho, e concedei que, pela força do Espírito Santo, participando deste único pão e deste único cálice, formem em Cristo um só corpo, no qual toda divisão seja superada."],
        UM_CORPO,
        ["c","Guardai-nos sempre em comunhão de mente e coração com o nosso Papa N. e o nosso Bispo N. Ajudai-nos a trabalhar juntos para a vinda do vosso reino, até o dia em que estaremos diante de vós, santos entre os santos, com a bem-aventurada Virgem Maria, São José, seu esposo, os santos Apóstolos e todos os Santos, e com os nossos irmãos e irmãs falecidos, que confiamos à vossa misericórdia."],
        IGREJA,
        ["c","Então, libertos da corrupção do mal e plenamente transformados em nova criatura, cantaremos alegres a ação de graças do vosso Cristo, que vive eternamente."]
      ])
    },
    {
      id:"rc2", nome:"Reconciliação II", sub:"Oração Eucarística sobre a Reconciliação II",
      uso:"Para tempos de divisão e conflito; pede a paz entre as pessoas e os povos.",
      prefacio:"Na verdade, é justo e necessário, é nosso dever e salvação dar-vos graças e louvor, Deus Pai todo-poderoso, por Jesus Cristo, vosso Filho, nosso Senhor, de quem celebramos a obra da redenção. Pois, no seio da humanidade dividida pela discórdia, sabemos que sois vós que moveis os corações para a reconciliação. Pelo vosso Espírito tocais o íntimo dos corações, para que os inimigos voltem a dialogar, os adversários se deem as mãos e os povos procurem a concórdia. Por obra vossa, o desejo da paz põe fim às discórdias, o amor vence o ódio e a vingança cede lugar ao perdão. Por isso, devemos sempre agradecer-vos e louvar-vos com os coros celestes, que sem cessar proclamam a vossa majestade, cantando (dizendo):",
      prefNota:"Prefácio próprio desta oração.",
      corpo:[
        ["c","Nós vos louvamos, ó Deus todo-poderoso, e vos bendizemos por Jesus Cristo, vosso Filho, que veio em vosso nome. Ele é a palavra que salva, a mão que estendeis aos pecadores, o caminho que nos conduz à vossa paz. Quando nos afastávamos de vós por causa dos nossos pecados, por ele nos reconduzistes a vós, para que, voltando-nos para vós, nos amássemos uns aos outros por vosso Filho, que por nós entregastes à morte."],
        ["c","Celebrando, pois, a reconciliação que ele nos trouxe, nós vos pedimos: santificai estes dons pela efusão do vosso Espírito, a fim de que se tornem o Corpo e ✠ o Sangue do vosso Filho, que nos mandou celebrar estes mistérios."],
        ENVIAI
      ].concat(consagracao(
        "Antes de dar a vida para nos libertar, durante a ceia, ele tomou o pão em suas mãos, deu graças, e o partiu e deu a seus discípulos, dizendo:",
        "Do mesmo modo, naquela noite, tomou em suas mãos o cálice da bênção, proclamando a vossa misericórdia, e o deu a seus discípulos, dizendo:"
      )).concat([
        ["c","Celebrando, pois, o memorial da morte e ressurreição do vosso Filho, que nos deixou esta prova do seu amor, nós vos oferecemos o que nos destes: o sacrifício da perfeita reconciliação."],
        OFERTA,
        ["c","Pai santo, nós vos suplicamos: aceitai-nos também com o vosso Filho e, nesta ceia salvadora, dai-nos o seu Espírito, que remova tudo o que nos separa."],
        UM_CORPO,
        ["c","Que ele conserve a vossa Igreja como sinal de unidade e instrumento da vossa paz entre os povos, em comunhão com o nosso Papa N. e o nosso Bispo N., com todos os Bispos e todo o vosso povo."],
        IGREJA,
        ["c","Assim como nos reunistes em torno desta mesa, reuni também, com a gloriosa Virgem Maria, Mãe de Deus, com São José, seu esposo, com os vossos santos Apóstolos e todos os Santos, nossos irmãos e irmãs e pessoas de todas as raças e línguas que morreram na vossa amizade, no banquete da unidade eterna, num novo céu e numa nova terra, onde brilha a plenitude da vossa paz, em Cristo Jesus, nosso Senhor."]
      ])
    }
  ];

  window.LECTIO_MISSA = {
    oes: OES,
    prefRubricaPadrao: PREF_VAR,
    dialogo: [
      ["c","O Senhor esteja convosco."],["a","Ele está no meio de nós."],
      ["c","Corações ao alto."],["a","O nosso coração está em Deus."],
      ["c","Demos graças ao Senhor, nosso Deus."],["a","É nosso dever e nossa salvação."]
    ],
    santo: ["a","Santo, Santo, Santo, Senhor, Deus do universo. O céu e a terra proclamam a vossa glória. Hosana nas alturas! Bendito o que vem em nome do Senhor! Hosana nas alturas!"],
    doxologia: [
      ["r","O sacerdote eleva o Corpo e o Sangue de Cristo."],
      ["c","Por Cristo, com Cristo, e em Cristo, a vós, Deus Pai todo-poderoso, na unidade do Espírito Santo, toda a honra e toda a glória, por todos os séculos dos séculos."],
      ["a","Amém."]
    ]
  };
})();
