export const CHALLENGES = [
{id:'c1',title:'Uma página, uma pausa',category:'Mente',minutes:10,icon:'◫',description:'Troque alguns minutos de tela por uma página de um livro.',steps:['Coloque o celular no silencioso.','Escolha um livro e leia pelo menos uma página.','Registre uma frase ou o que você sentiu.']},
{id:'c2',title:'Caminhada sem pressa',category:'Movimento',minutes:15,icon:'↗',description:'Saia para uma caminhada leve e observe o caminho.',steps:['Escolha um percurso seguro.','Caminhe por 15 minutos no seu ritmo.','Anote algo novo que você percebeu.']},
{id:'c3',title:'Água primeiro',category:'Corpo',minutes:3,icon:'◉',description:'Faça uma pausa e beba um copo de água.',steps:['Separe um copo de água.','Beba com calma.','Volte ao seu dia.']},
{id:'c4',title:'Conversa de verdade',category:'Conexões',minutes:10,icon:'♡',description:'Converse com alguém sem dividir atenção com a tela.',steps:['Convide alguém para conversar.','Deixe o celular de lado.','Pergunte como a pessoa realmente está.']},
{id:'c5',title:'Cinco minutos de organização',category:'Rotina',minutes:5,icon:'▤',description:'Organize um pequeno espaço para deixar o dia mais leve.',steps:['Escolha um espaço pequeno.','Arrume por cinco minutos.','Observe a diferença.']},
{id:'c6',title:'Respire e desacelere',category:'Mente',minutes:5,icon:'◌',description:'Faça uma pausa consciente, sem precisar de equipamento.',steps:['Sente-se confortavelmente.','Respire de forma natural por alguns minutos.','Perceba como você está agora.']},
{id:'c7',title:'Um gesto gentil',category:'Conexões',minutes:5,icon:'✳',description:'Faça algo gentil por alguém hoje.',steps:['Pense em alguém.','Envie uma mensagem sincera ou ofereça ajuda.','Registre como foi.']},
{id:'c8',title:'Alongamento leve',category:'Movimento',minutes:8,icon:'⌁',description:'Movimente o corpo com conforto e sem forçar.',steps:['Escolha um local confortável.','Alongue suavemente sem provocar dor.','Finalize com uma pausa.']}
];
export const FRIENDS=[{id:'f1',name:'Lucas',handle:'@lucas',initial:'L'},{id:'f2',name:'Marina',handle:'@marina',initial:'M'},{id:'f3',name:'Bia',handle:'@bia',initial:'B'},{id:'f4',name:'Rafa',handle:'@rafa',initial:'R'}];
export const INITIAL_POSTS=[
{id:'p1',author:'Marina',initial:'M',challengeId:'c2',caption:'Hoje eu precisava de ar fresco. Foi bom sair um pouco.',createdAt:'Hoje · 09:40',likes:['f1','f3'],comments:[{author:'Lucas',text:'Bora fazer juntos amanhã?'}],image:null,visibility:'public'},
{id:'p2',author:'Lucas',initial:'L',challengeId:'c1',caption:'Uma página virou três. Pequenas vitórias.',createdAt:'Ontem · 20:15',likes:['f2'],comments:[],image:null,visibility:'public'},
{id:'p3',author:'Bia',initial:'B',challengeId:'c4',caption:'Café e conversa sem celular ☕',createdAt:'Ontem · 17:30',likes:['f2','f4'],comments:[],image:null,visibility:'public'}
];
