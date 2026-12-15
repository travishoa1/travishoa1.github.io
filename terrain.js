const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');
function draw(){
const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(2,devicePixelRatio);
canvas.width=w*d;canvas.height=h*d;ctx.scale(w*d/800,h*d/560);
const c=ctx;
c.fillStyle='#c7d5ff';
for(let i=20;i<800;i+=24)for(let j=52;j<515;j+=24)c.fillRect(i,j,1.6,1.6);
function point(u,v){
const x=800*u+220*(v-.5);
const hill=(a,b,r,s)=>Math.exp(-(((u-a)/r)**2+((v-b)/s)**2));
const y=271+v*200-257*hill(.65,.34,.154,.236)-135*hill(.31,.55,.17,.23)-123*hill(.9,.79,.23,.24)+23*Math.sin(u*10+v*6)+16*Math.cos(14*v-u*5);
return [x,y]}
for(let j=0;j<=75;j++){
const v=j/75;
c.beginPath();
for(let i=-25;i<=132;i++)c.lineTo(...point(i/106,v));
c.strokeStyle='rgba(27,76,255,'+(.48+.45*Math.sin(v*Math.PI))+')';c.lineWidth=1.12;c.stroke();
c.lineTo(1200,600);c.lineTo(-300,600);c.closePath();c.fillStyle='white';c.fill();
if(j>0){c.beginPath();for(let i=-25;i<=132;i++){c.moveTo(...point(i/106,v));c.lineTo(...point(i/106,v-1/75))}c.lineWidth=.83;c.strokeStyle='#507dff';c.stroke()}
}
for(const [x,y] of [[188,145],[679,105],[352,465],[578,218],[87,397]]){c.beginPath();c.moveTo(x-5,y);c.lineTo(x+5,y);c.moveTo(x,y-5);c.lineTo(x,y+5);c.strokeStyle='#3561ff';c.lineWidth=1.4;c.stroke()}
for(const [x,y] of [point(.65,.34),point(.31,.55),point(.91,.72)]){c.fillStyle='#244afa22';c.beginPath();c.arc(x,y,13,0,7);c.fill();c.fillStyle='#204cff';c.beginPath();c.arc(x,y,5,0,7);c.fill();c.strokeStyle='white';c.stroke()}
for(const [a,b,e,f] of [[0,0,180,0],[0,530,0,408],[0,0,0,105]]){const g=c.createLinearGradient(a,b,e,f);g.addColorStop(0,'white');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,800,560)}
}
new ResizeObserver(draw).observe(canvas);draw()
