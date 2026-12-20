// ---- EDIT ME ----
const CONFIG={
  name:"Oishi",   // hero's name shown in the game
  ending:"You kept the village laughing through the storm. Never forget how much light you carry. Happy always. ✨",
  showMark:true   // the small lightning mark on the cheek (set false to remove)
};
// Stylised hero: long dark hair, round red-brown glasses, orange embroidered kurta.
function drawHero(c,x,y,s,power,t=0){
  c.save();c.translate(x,y);c.scale(s,s);
  if(power){const g=c.createRadialGradient(0,-50,10,0,-50,110);g.addColorStop(0,'rgba(255,217,90,.45)');g.addColorStop(1,'rgba(255,217,90,0)');c.fillStyle=g;c.fillRect(-120,-170,240,240);}
  c.fillStyle='#2a1a1a';c.beginPath();c.ellipse(0,-58,34,46,0,0,7);c.fill();            // back hair
  c.fillRect(-32,-58,64,100);                                                            // long hair
  c.fillStyle='#e2603a';c.beginPath();c.moveTo(-26,-12);c.lineTo(26,-12);c.lineTo(36,70);c.lineTo(-36,70);c.fill(); // kurta
  c.strokeStyle='#ffd0a0';c.lineWidth=2;for(let i=-20;i<=20;i+=10){c.beginPath();c.arc(i,34,3,0,7);c.stroke();}
  c.fillStyle='#f2c3a0';c.fillRect(-6,-18,12,10);                                       // neck
  c.beginPath();c.ellipse(0,-48,24,28,0,0,7);c.fill();                                   // face
  c.fillStyle='#2a1a1a';c.beginPath();c.moveTo(-26,-52);c.quadraticCurveTo(0,-90,26,-52);c.quadraticCurveTo(8,-70,0,-68);c.quadraticCurveTo(-8,-70,-26,-52);c.fill(); // fringe
  c.strokeStyle='#8a3a2a';c.lineWidth=3;c.beginPath();c.arc(-10,-48,9,0,7);c.arc(10,-48,9,0,7);c.moveTo(-1,-48);c.lineTo(1,-48);c.stroke(); // glasses
  c.fillStyle='#fff';c.globalAlpha=.25;c.fillRect(-18,-56,16,12);c.fillRect(2,-56,16,12);c.globalAlpha=1;
  c.fillStyle='#222';c.beginPath();c.arc(-10,-48,2,0,7);c.arc(10,-48,2,0,7);c.fill();
  c.strokeStyle='#b3263e';c.lineWidth=3;c.beginPath();c.arc(0,-34,6,.2,2.9);c.stroke(); // smile / lips
  if(CONFIG.showMark){c.strokeStyle=power?'#ffd95a':'#d9967a';c.lineWidth=2;c.shadowColor='#ffd95a';c.shadowBlur=power?12+4*Math.sin(t*5):0;
    c.beginPath();c.moveTo(17,-46);c.lineTo(13,-40);c.lineTo(18,-39);c.lineTo(14,-32);c.stroke();}
  c.restore();
}
