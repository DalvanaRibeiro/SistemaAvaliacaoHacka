export const groups = [
 {id:'branco',name:'Branco',color:'#f4f4f5',ink:'#24243a'},
 {id:'azul-claro',name:'Azul-claro',color:'#8dd7ff',ink:'#142438'},
 {id:'azul-escuro',name:'Azul-escuro',color:'#2351ae',ink:'#fff'},
 {id:'preto',name:'Preto',color:'#242333',ink:'#fff'},
 {id:'cinza',name:'Cinza',color:'#9ca3af',ink:'#18202d'},
 {id:'branco-listrado',name:'Branco listrado',color:'repeating-linear-gradient(45deg,#fff 0px,#fff 8px,#c8c8d5 8px,#c8c8d5 11px)',ink:'#25253b'},
 {id:'dourado',name:'Dourado',color:'#edc35e',ink:'#332410'},
 {id:'rosa',name:'Rosa',color:'#f59ac8',ink:'#46223a'},
 {id:'vermelho',name:'Vermelho',color:'#df465c',ink:'#fff'}
];
export const criteria = [
 {id:'a1',section:'Apresentação',label:'Sequência lógica e coerente',description:'Utiliza sequência lógica e coerente da apresentação oral, garantindo a compreensão das explicações.'},
 {id:'a2',section:'Apresentação',label:'Argumentação e terminologia',description:'Argumenta de forma eficaz e correta na exposição dos conceitos e terminologias técnicas e da saúde.'},
 {id:'a3',section:'Apresentação',label:'Comunicação oral e corporal',description:'Utiliza adequadamente os aspectos vocais e gestuais (entonação, volume de voz, velocidade da fala, pausas, postura, desenvoltura, gesticulação e contato visual) para transmitir as ideias de forma clara e persuasiva.'},
 {id:'a4',section:'Apresentação',label:'Apresentação gráfica',description:'Apresenta com qualidade da apresentação gráfica fazendo uso adequado de slides.'},
 {id:'a5',section:'Apresentação',label:'Criatividade e identidade visual',description:'Apresenta com criatividade a identidade visual e nome do projeto.'},
 {id:'t1',section:'Área Técnica',label:'Funcionalidades e escopo',description:'Descreve de forma clara e organizada as funcionalidades, com detalhes que facilitem o entendimento e a identificação do escopo do aplicativo/software.'},
 {id:'t2',section:'Área Técnica',label:'Tema e requisitos',description:'Atende ao tema proposto com um levantamento dos requisitos bem argumentados.'},
 {id:'t3',section:'Área Técnica',label:'Ferramentas e tecnologias',description:'Descreve e justifica adequadamente as ferramentas, bibliotecas, frameworks e ambientes de desenvolvimento utilizados.'},
 {id:'t4',section:'Área Técnica',label:'Demonstração do MVP',description:'Demonstra o MVP durante a apresentação.'},
 {id:'i1',section:'Inovação',label:'Diferenciais e benefícios',description:'Destaca diferenciais e benefícios financeiros e de usabilidade do projeto.'},
 {id:'i2',section:'Inovação',label:'Solução inovadora',description:'Propõe e desenvolve a solução com inovação.'}
];
export const judges = [1,2,3,4,5];
export const score = (values) => criteria.reduce((sum,c)=>sum+Number(values?.[c.id]??0),0);
export const fmt = n => Number(n).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
export function computeRanking(evaluations){return groups.map(g=>{
 const entries = evaluations.filter(e=>e.groupId===g.id && e.status==='submitted');
 const total = entries.reduce((s,e)=>s+score(e.scores),0);
 return {...g,entries:entries.length,total,average:entries.length?total/entries.length:null,normalized:entries.length?total/(entries.length*criteria.length):null,complete:entries.length===5};
 }).sort((a,b)=> (b.complete?1:0)-(a.complete?1:0) || (b.average??-1)-(a.average??-1) || a.name.localeCompare(b.name,'pt-BR'))}
