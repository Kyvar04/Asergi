const fs=require("fs");fs.rmSync("www",{recursive:true,force:true});fs.mkdirSync("www");
for(const f of ["index.html","styles.css","app.js","sw.js","manifest.json","logo.svg","icon-192.png","icon-512.png","maskable-192.png","maskable-512.png"])fs.copyFileSync(f,"www/"+f);console.log("www/ prêt");
