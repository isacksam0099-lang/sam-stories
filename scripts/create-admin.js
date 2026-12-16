'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),readline=require('node:readline');
const file=path.join(__dirname,'..','data','backend.json'); fs.mkdirSync(path.dirname(file),{recursive:true});
const rl=readline.createInterface({input:process.stdin,output:process.stdout});
const inputLines=rl[Symbol.asyncIterator]();
const ask=async q=>{process.stdout.write(q);const line=await inputLines.next();return line.done?'':line.value;};
async function askHidden(q){if(!process.stdin.isTTY)return ask(q);const original=rl._writeToOutput.bind(rl);rl._writeToOutput=s=>{if(rl.stdoutMuted){if(s.includes('\n')||s.includes('\r'))original(s);else original('*')}else original(s)};rl.stdoutMuted=true;const answer=await ask(q);rl.stdoutMuted=false;rl._writeToOutput=original;console.log('');return answer;}
(async()=>{try{
 const db=(()=>{if(!fs.existsSync(file))return {admin:null,sessions:{}};try{return JSON.parse(fs.readFileSync(file,'utf8'));}catch{throw Error('backend.json haisomeki. Irejeshe kutoka backup kabla ya kuandaa Admin; faili halitafutwa.');}})();
 if(db.admin){const confirm=(await ask('Admin tayari yupo. Unataka kubadilisha password? (andika YES): ')).trim();if(confirm!=='YES'){console.log('Hakuna kilichobadilishwa.');process.exit(0);}}
 const email=(await ask('Weka email ya Admin: ')).trim().toLowerCase(); if(!/^\S+@\S+\.\S+$/.test(email)) throw Error('Email si sahihi.');
 const password=await askHidden('Weka password (angalau herufi 12): '); if(password.length<12) throw Error('Password lazima iwe na angalau herufi 12.');
 const salt=crypto.randomBytes(16).toString('hex'),hash=crypto.scryptSync(password,salt,64).toString('hex');
 db.admin={email,salt,passwordHash:hash,updatedAt:new Date().toISOString()};db.sessions={};
 const tmp=file+'.tmp';fs.writeFileSync(tmp,JSON.stringify(db,null,2),{mode:0o600});fs.renameSync(tmp,file);
 console.log('\nAdmin ameandaliwa. Tumia email na password hii kuingia Admin Studio.');
}catch(e){console.error('\nImeshindikana: '+e.message);process.exitCode=1;}finally{rl.close();}
})();
