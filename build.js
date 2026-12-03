const fs=require("fs");fs.rmSync("www",{recursive:true,force:true});fs.mkdirSync("www");
for(const f of ["index.html","styles.css","app.js","sw.js","manifest.json"])fs.copyFileSync(f,"www/"+f);
fs.cpSync("assets","www/assets",{recursive:true});console.log("www/ prêt");
