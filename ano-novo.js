// Mensagens de véspera de Ano Novo: lista e sorteio separados das do dia a dia e das de Natal
(function(){
const ANO = {
 irmao: [
  "“Até aqui nos ajudou o Senhor” (1 Samuel 7:12). Irmão, se chegamos ao último dia do ano, foi a mão dEle que nos trouxe.",
  "“Eis que faço uma coisa nova” (Isaías 43:19). O que 2026 não trouxe, Deus ainda pode fazer nascer em 2027. Creia!",
  "“As misericórdias do Senhor são a causa de não sermos consumidos” (Lamentações 3:22). Hoje é dia de dobrar os joelhos e agradecer.",
  "“Coroas o ano com a tua bondade” (Salmos 65:11). Que o Senhor coroe este fim de ano na sua casa, irmão!",
  "“Esquecendo-me das coisas que atrás ficam” (Filipenses 3:13). Deixe o peso em 2026 e avance para o que Deus tem à frente.",
  "“Ensina-nos a contar os nossos dias” (Salmos 90:12). Que em 2027 cada dia nosso seja vivido para a glória de Deus.",
  "“O Senhor teu Deus é contigo, por onde quer que andares” (Josué 1:9). Entre em 2027 sem medo: você não entra sozinho.",
  "“Jesus Cristo é o mesmo, ontem, e hoje, e eternamente” (Hebreus 13:8). O ano muda, mas o nosso Deus não muda!",
  "“O Senhor guardará a tua entrada e a tua saída” (Salmos 121:8). Ele guarda sua saída de 2026 e sua entrada em 2027.",
  "“As coisas velhas já passaram; eis que tudo se fez novo” (2 Coríntios 5:17). Que a virada comece dentro de nós. Feliz 2027, irmão!"
 ],
 kimberly: [
  "Filha, o ano está acabando, mas o meu amor por você não tem data para terminar. Feliz 2027, Kimberly!",
  "De tudo o que vivi em 2026, meu maior orgulho tem nome: Kimberly. Obrigado por ser minha filha.",
  "Quando der meia-noite, meu primeiro pedido a Deus será por você, filha. Que Ele guarde cada passo seu.",
  "Kimberly, em 2027 começa a faculdade e um novo capítulo. Vá sem medo: seu pai estará sempre na torcida.",
  "Você cresceu, filha, mas para mim continua cabendo inteira no meu abraço. Feliz Ano Novo!",
  "Se em 2027 o caminho ficar difícil, lembre: você tem um Deus que cuida e um pai que não solta a sua mão.",
  "Filha, não tenha pressa de ser perfeita. Tenha coragem de ser você. É assim que eu te amo.",
  "Os fogos duram alguns minutos. A luz que você trouxe para a minha vida dura para sempre. Te amo, filha!",
  "Filha, se eu pudesse escolher mil vezes, nas mil eu escolheria ser seu pai. Feliz Ano Novo!",
  "Kimberly, que 2027 realize os seus sonhos. O meu já se realizou no dia em que você nasceu."
 ],
 iasmim: [
  "Iasmin, 2026 foi o ano em que você se formou. Que 2027 seja o ano em que você voa! Seu tio torce por você.",
  "Sobrinha, nunca deixe ninguém diminuir o tamanho dos seus sonhos. Em 2027, sonhe alto e vá buscar!",
  "O ano vira à meia-noite, mas quem muda a história é você, com coragem, um dia de cada vez. Feliz 2027, Iasmin!",
  "Iasmin, você fechou um ciclo bonito. Agora Deus coloca uma página em branco na sua mão. Escreva sem medo!",
  "Que 2027 te encontre sorrindo, com saúde, com fé e com muita vontade de vencer. Te amo, sobrinha!",
  "Se um dia você duvidar de si mesma, lembre que tem um tio que nunca duvidou. Feliz Ano Novo!",
  "Sobrinha, que Deus abra as portas certas em 2027 e feche as que não são para você.",
  "O mundo ainda vai conhecer a força que a nossa família já conhece em você. Brilhe em 2027, Iasmin!",
  "Leve de 2026 só o que te fez crescer. O resto, deixe os fogos levarem. Feliz Ano Novo, sobrinha!",
  "Iasmin, ver você crescer é um dos presentes que Deus me deu. Que o seu 2027 seja lindo como você merece!"
 ],
 gustavo: [
  "Gustavo, família também é quem Deus coloca no nosso caminho. Que bom ter você com a gente. Feliz 2027!",
  "Genro, que em 2027 não falte trabalho, saúde e coragem para construir tudo o que você sonha.",
  "Gustavo, obrigado por cuidar com carinho de quem eu mais amo. Para um pai, isso vale mais que qualquer presente.",
  "Homem de valor se conhece nas atitudes. Continue firme, genro. 2027 tem coisa grande para você!",
  "Que a meia-noite leve embora o cansaço e traga força nova para os seus planos. Feliz Ano Novo, Gustavo!",
  "Gustavo, a nossa mesa tem o seu lugar e a nossa família tem o seu nome. Um 2027 abençoado!",
  "Genro, grandes conquistas começam com passos simples e constantes. Conte comigo nessa caminhada em 2027.",
  "Que Deus guie suas decisões, proteja seus caminhos e honre o seu esforço no ano que chega. Feliz 2027!",
  "2026 me deu muitos motivos para agradecer, e a sua amizade é um deles. Um grande abraço, Gustavo!",
  "Gustavo, que 2027 te faça mais forte, mais feliz e mais perto de tudo o que você busca. Tamo junto, genro!"
 ],
 claudio: [
  "Hoje não termina só um ano. Termina tudo aquilo que você não precisa mais carregar. Feliz 2027!",
  "Você sobreviveu a todos os dias difíceis de 2026. Isso já é motivo de sobra para comemorar!",
  "Antes de pedir por 2027, agradeça por 2026. Quem agradece entra no ano novo de mãos cheias.",
  "À meia-noite, abrace forte quem está do seu lado. O melhor da vida não se compra: se abraça.",
  "São 365 páginas em branco chegando. Escreva nelas uma história que dê orgulho de contar.",
  "Perdoe, recomece e siga leve. O ano novo só é novo para quem tem coragem de mudar.",
  "Não espere um ano melhor. Seja uma pessoa melhor, e o ano vem junto. Feliz Ano Novo!",
  "Que em 2027 os seus motivos para sorrir sejam maiores que os motivos para desistir.",
  "O relógio vai zerar, mas a sua força continua. Tudo o que você aprendeu entra com você em 2027.",
  "Que Deus abençoe a sua última noite de 2026 e o seu primeiro amanhecer de 2027. Feliz Ano Novo!"
 ]
};
let ano = false, natalLigado = false;
const orig = { lista: getMensagens, cena: desenharCena, sortear: sortearSemRepetir, enviar: compartilhar };
const chaveLista = () => ANO[assinatura] ? assinatura : 'claudio';

getMensagens = () => ano ? ANO[chaveLista()].map(f => ({ frase: f, sub: '' })) : orig.lista();

sortearSemRepetir = function(){
  if (!ano) return orig.sortear();
  const total = ANO[chaveLista()].length;
  const chave = 'anonovo2027_usados_' + location.pathname + assinatura;
  let usados = [];
  try { usados = JSON.parse(localStorage.getItem(chave)) || []; } catch(e) {}
  if (!Array.isArray(usados) || usados.length >= total) usados = [];
  const livres = [...Array(total).keys()].filter(i => !usados.includes(i));
  const i = livres[Math.floor(Math.random() * livres.length)];
  usados.push(i);
  try { localStorage.setItem(chave, JSON.stringify(usados)); } catch(e) {}
  mostrarMensagem(i);
};

desenharCena = function(msg, tema){
  if (!ano) return orig.cena(msg, tema);
  const c = document.getElementById('canvas').getContext('2d'), W = 420;
  const ceu = c.createLinearGradient(0, 0, 0, W);
  ceu.addColorStop(0, '#070b2a'); ceu.addColorStop(1, '#3b1a5e');
  c.fillStyle = ceu; c.fillRect(0, 0, W, W);
  c.fillStyle = '#fff'; c.globalAlpha = .4;
  for (let i = 0; i < 60; i++) { c.beginPath(); c.arc((i*97)%420, (i*53)%400, i%3 ? .8 : 1.5, 0, 7); c.fill(); }
  c.globalAlpha = 1;
  // fogos
  c.lineCap = 'round'; c.lineWidth = 2;
  [[62,62,46,'#ffd76a'],[358,62,46,'#ff7ab0'],[210,30,24,'#8fc7ff'],[45,372,30,'#ff9c5a'],[375,372,30,'#ffd76a']].forEach(([x,y,r,cor]) => {
    c.strokeStyle = c.fillStyle = cor;
    for (let i = 0; i < 16; i++) {
      const a = i*Math.PI/8, f = i%2 ? .7 : 1;
      c.globalAlpha = .75;
      c.beginPath(); c.moveTo(x+r*.3*Math.cos(a), y+r*.3*Math.sin(a)); c.lineTo(x+r*.8*f*Math.cos(a), y+r*.8*f*Math.sin(a)); c.stroke();
      c.globalAlpha = 1;
      c.beginPath(); c.arc(x+r*f*Math.cos(a), y+r*f*Math.sin(a), 2, 0, 7); c.fill();
    }
  });
  c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  c.fillStyle = '#ffd76a'; c.font = 'bold 44px Georgia, serif'; c.fillText('Feliz 2027', 210, 112);
  c.fillStyle = '#fff8e7'; c.font = '20px Georgia, serif';
  const linhas = []; let l = '';
  msg.frase.split(' ').forEach(p => { const t = l ? l+' '+p : p; if (c.measureText(t).width > 350) { linhas.push(l); l = p; } else l = t; });
  linhas.push(l);
  const y0 = 240 - (linhas.length-1)*15;
  linhas.forEach((t, i) => c.fillText(t, 210, y0 + i*30));
  c.fillStyle = '#ffd76a'; c.font = 'italic 16px Georgia, serif'; c.fillText('Adeus, 2026 • Bem-vindo, 2027', 210, 382);
};

compartilhar = function(){
  if (!ano) return orig.enviar();
  const nomes = { irmao: 'Irmão Claudio 🙏', kimberly: 'Papai ❤️', iasmim: 'Tio Claudio ❤️', priscila: 'Seu amor ❤️', gustavo: 'Claudio 😊', claudio: 'Claudio 😊' };
  const lista = getMensagens();
  const texto = `🎆 *Feliz Ano Novo!* 🎆\n\n${lista[indexAtual % lista.length].frase}\n\n✨ _Enviado com carinho por ${nomes[assinatura]}_`;
  const abrir = () => window.open('https://wa.me/?text=' + encodeURIComponent(texto), '_blank');
  if (!navigator.canShare) return abrir();
  document.getElementById('canvas').toBlob(async blob => {
    const file = new File([blob], 'anonovo.png', { type: 'image/png' });
    if (navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], text: texto }); return; }
      catch(e) { if (e.name === 'AbortError') return; }
    }
    abrir();
  }, 'image/png');
};

const share = document.querySelector('.btn-share');
const btnNatal = [...document.querySelectorAll('button')].find(b => b.textContent.includes('Mensagens de Natal'));
const btn = document.createElement('button');
btn.type = 'button';
btn.id = 'btn-anonovo';
btn.style.cssText = 'width:100%;padding:11px;margin-bottom:8px;border-radius:50px;border:1.5px solid #ffd76a;background:#3b1a5e;color:#ffd76a;font-size:14px;font-weight:bold;cursor:pointer';
const ligar = v => { ano = v; btn.textContent = ano ? '↩ Voltar às mensagens do dia' : '🎆 Véspera de Ano Novo'; };
ligar(false);
// Natal e Ano Novo nunca ficam ligados ao mesmo tempo
if (btnNatal) btnNatal.addEventListener('click', () => { natalLigado = !natalLigado; ligar(false); }, true);
btn.onclick = () => {
  const novo = !ano;
  if (novo && natalLigado) btnNatal.click();
  ligar(novo);
  sortearSemRepetir();
};
(btnNatal || share).before(btn);
})();
