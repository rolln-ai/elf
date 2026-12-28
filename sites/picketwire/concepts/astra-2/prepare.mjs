import sharp from 'sharp'
// Optional asset preparation from the archived originals. The page uses only the resulting WebPs.
const source = '../../docs/photos/'
// Measurements in a 400 x 500 proof. Eye centres, top of hair, then left edge of the chair.
const measurements = {
  1: [190,221,66,'M0 279L45 276L75 271L104 158L123 92L134 0'],
  3: [199,198,95,'M0 248L60 241L60 0'],
  4: [202,184,91,'M0 214L57 212L85 210L85 27L132 27L132 0'],
  6: [205,216,116,'M0 249L21 232L47 227L83 226L100 220L105 170L105 48L155 48L155 0'],
  7: [200,193,78,'M0 224L29 219L86 217L94 217L91 31L165 31L165 0'],
  8: [191,219,104,'M0 231L51 231L72 226L75 30L120 30L120 0'],
  9: [192,216,87,'M0 225L57 221L63 222L66 32L122 32L122 0'],
 12: [204,219,104,'M0 274L74 271L96 270L103 61L155 61L155 0'],
 14: [204,184,84,'M0 221L18 208L47 201L94 197L107 195L110 39L151 39L151 0']
}
const file = n => source+'portrait-leather-chair-'+String(n).padStart(2,'0')+'.jpg'
const wall = await sharp(file(2)).extract({left:374,top:0,width:736,height:255}).extend({top:255,bottom:0,left:0,right:0,extendWith:'mirror'}).png().toBuffer()
await sharp(wall).extend({left:736,right:0,top:0,bottom:0,extendWith:'mirror'}).webp({quality:88}).toFile('assets/wall.webp')
for(const [n,[x,y,h,edge]] of Object.entries(measurements)){
  const matte = Buffer.from(`<svg viewBox="0 0 400 500" width="1120" height="1400" xmlns="http://www.w3.org/2000/svg"><path fill="white" d="${edge} L400 0V500H0Z"/></svg>`)
  const mask = await sharp(matte).blur(6).extractChannel(3).raw().toBuffer()
  // Blend just the upper brickwork into the continuous wall.
  const rgb = await sharp(file(n)).removeAlpha().raw().toBuffer()
  for(let i=0;i<mask.length;i++) {
    const u=i%1120/2.8, v=Math.floor(i/1120)/2.8
    if (v>y+64) continue
    const light = rgb[i*3+1]
    const fade = t => Math.max(0,Math.min(1,t))
    const inside = fade((Math.min(87, (v-h)*1.8+6)-Math.abs(u-x))/20)*fade((v-h)/16)
    const wall = fade((light - 95 - 35*fade((u-x+105)/40))/50)
    if (n === "6") mask[i]*=Math.max(fade((u-104)/8),fade((v-180)/31),fade((v-126)/9)*fade((161-v)/10))
    mask[i] *= fade((v-h+35)/30) * Math.max(inside,1-wall,fade((v-y-14)/50))
  }
  let cut = await sharp(file(n)).joinChannel(mask,{raw:{width:1120,height:1400,channels:1}}).png().toBuffer()
  const w=1040
  const crop = await sharp(cut).extract({left:Math.round(x*2.8)-w/2,top:Math.round(y*2.8)-490,width:w,height:1080}).png().toBuffer()
  await sharp(crop).webp({quality:87,alphaQuality:88}).toFile('assets/'+n+'.webp')
}
await sharp(source+'stage-ballroom-teal-gown.jpg').webp({quality:86}).toFile('assets/ball.webp')
await sharp(source+'stage-ballroom-teal-gown.jpg').extract({left:1160,top:0,width:1050,height:1700}).resize(940).webp({quality:85}).toFile('assets/ball-narrow.webp')
