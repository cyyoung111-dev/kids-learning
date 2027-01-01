const fs=require('fs'),path=require('path');
const uid=process.env.KIDS_APPROVED_OWNER_UID;
if(!uid||!/^[A-Za-z0-9_-]{1,128}$/.test(uid))throw Error('Verified parent UID required');
const rules=fs.readFileSync(path.join(__dirname,'firestore.rules'),'utf8');
const result=rules.replace("function parentAdmin() { return signed() && request.auth.token.firebase.sign_in_provider", "function parentAdmin() { return signed() && request.auth.uid == "+JSON.stringify(uid)+" && request.auth.token.firebase.sign_in_provider").replace('return signed() && !anon() && request.auth.uid == uid;', 'return parentAdmin() && request.auth.uid == uid;');
if(result===rules||!result.includes('function parentAdmin() { return signed() && request.auth.uid == '+JSON.stringify(uid))||!result.includes('return parentAdmin() && request.auth.uid == uid;'))throw Error('render failed');
process.stdout.write(result);
