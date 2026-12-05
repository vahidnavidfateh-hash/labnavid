import fs from 'fs';
const F=[['vazirmatn',[400,700]],['lalezar',[400]],['reem-kufi',[600]],['noto-naskh-arabic',[600]],['aref-ruqaa',[700]],['playfair-display',[700]],['pacifico',[400]],['oswald',[600]]];
let css='';
for(const [n,ws] of F)for(const w of ws)for(const s of ['arabic','latin']){
  const p=`node_modules/@fontsource/${n}/${s}-${w}.css`;
  if(!fs.existsSync(p)){console.log('skip',p);continue}
  let c=fs.readFileSync(p,'utf8');
  const m=[...c.matchAll(/url\(\.\/files\/([^)]+?\.woff2)\)/g)];
  for(const x of m)fs.copyFileSync(`node_modules/@fontsource/${n}/files/${x[1]}`,`www/fonts/${x[1]}`);
  c=c.replace(/url\(\.\/files\/([^)]+?\.woff2)\) format\('woff2'\),\s*url\([^)]+\) format\('woff'\)/g,"url(./fonts/$1) format('woff2')").replace(/url\(\.\/files\//g,'url(./fonts/');
  const ur=s==='arabic'?'U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0898-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC':'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
  c=c.replace('font-display: swap;','font-display: swap;\n  unicode-range: '+ur+';');
  css+=c+'\n';
}
fs.writeFileSync('www/fonts.css',css);
