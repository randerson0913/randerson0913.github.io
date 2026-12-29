// Final draft only. Surface markings use the STEP model's millimetre coordinates.
window.jetPaint={
 hero:[65,21,-5],
 base:`
  float y=p.y,z=p.z;
  vec3 silver=vec3(.54,.541,.546), white=vec3(1.18,1.21,1.25);
  vec3 navy=vec3(.012,.026,.19);
  vec3 base=silver;
  bool tail=abs(x-96.)<13.&&y>175.&&y<322.&&z>-13.;
  // Mirror the placement on the opposite side while keeping the lettering readable.
  float decalY=y;
  if(p.x<0.&&y> -118.&&y<160.)decalY=26.-y;
  if(p.x<0.&&y< -262.)decalY=z>0.?-710.-y:-730.-y;
  vec4 ink=texture2D(marks,vec2((decalY+600.)/1080.,(z+85.)/260.));
  if(k==3){
    base=vec3(1.25,1.35,1.44);
  }else if(tail){
    base=navy;
    if(y>285.){
      float check=mod(floor((y-285.)/8.75)+floor((157.5-z)/8.7),2.);
      base=mix(navy,white,check);
    }else if(x>96.)base=mix(base,ink.rgb*1.52,ink.a);
  }else if(k==1||k==9){
    float lead=-170.+(x-140.)*2./3.;
    float trail=162.5-(x-140.)/3.;
    if(x>390.||y-lead<15.||trail-y<12.)base=white;
  }else if(k==2){
    float lead=285.+max(0.,x-140.)*.63265;
    if(x>250.||y-lead<13.||y>447.5-.065*(x-140.)||x<64.)base=white;
  }else if(k==10){
    base=vec3(.17,.17,.175);
  }else{
    if(y< -514.)base=vec3(.84,.85,.87);
    if((y< -262.&&x>25.)||(y> -118.&&y<160.&&x<58.&&x>9.&&z>0.))
      base=mix(base,ink.rgb,ink.a);
  }
  float striation=sin(y*8.5)*.018+.009*sin(y*16.1);
  base*=1.+striation;
  float contact=ao;
  if(z< -12.&&((x<60.&&y< -285.)||(x>140.&&x<213.&&y<90.)))contact=mix(ao,1.,.93);
`,
 decals(){
 const c=document.createElement('canvas')
 c.width=3240;c.height=780
 const g=c.getContext('2d')
 g.scale(3,3);g.translate(600,175)
 // Coordinates correspond to the aircraft side elevation.
 g.fillStyle='#070b32'
 g.font='bold 18px Arial';g.textAlign='center'
 g.fillText('VMFA(AW)-533',13,-17,148)
 g.fillStyle='#f9f9f8'
 g.font='italic 11px "Segoe Script",cursive'
 g.fillText('Ryan Anderson',-355,-9,78)
 g.save();g.translate(-365,17)
 g.fillStyle='#030519';g.fillRect(-21,-4,42,8)
 g.fillStyle='#fff';g.fillRect(-19.5,-2.7,39,5.4)
 g.fillStyle='#870601';g.fillRect(-19.5,-.95,39,1.9)
 g.fillStyle='#020426';g.beginPath();g.arc(0,0,9.3,0,2*Math.PI);g.fill()
 g.fillStyle='#fff';g.beginPath()
 for(let i=0;i<10;i++){const a=i*Math.PI/5,r=i%2?3.3:8.7;g.lineTo(Math.sin(a)*r,-Math.cos(a)*r)}
 g.closePath();g.fill();g.restore()
 g.fillStyle='white'
 g.fill(new Path2D('M 219 -46 Q 214 -45 219 -53 L 224 -59 Q 220 -61 224 -66 L 254 -113 Q 258 -119 255 -107 L 249 -94 Q 253 -96 246 -82 L 256 -94 Q 258 -96 255 -84 L 241 -62 L 243 -62 L 236 -52 Q 239 -50 234 -46 L 236 -39 Q 232 -44 226 -42 L 222 -42 Q 224 -46 231 -46 Q 234 -58 227 -55 Q 220 -53 219 -46 Z'))
 return c
}
}
