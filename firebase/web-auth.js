// Inactive: explicit parent interaction only. Firebase owns session persistence;
// no identity tokens/passwords are written to the app's Supabase storage keys.
function createFirebaseGoogleAuth148({auth,sdk,projectId}){
 if(!auth||!sdk||typeof projectId!=='string'||!/^[a-z][a-z0-9-]{4,29}$/.test(projectId)||
  ['setPersistence','signInWithPopup','signOut','onAuthStateChanged','GoogleAuthProvider'].some(k=>typeof sdk[k]!=='function'))throw Error('invalid Firebase auth configuration');
 const subject=() => {
  const user=auth.currentUser;
  return user?.uid?{provider:'firebase',projectId,uid:user.uid}:null
 };
 let prepared=false;
 return {
  subject,
  subscribe:fn=>sdk.onAuthStateChanged(auth,()=>fn(subject())),
  async prepare({remember=false,parentConsent=false}={}){
   if(remember&&parentConsent!==true)throw Error('explicit device consent required');
   await sdk.setPersistence(auth,remember?sdk.browserLocalPersistence:sdk.inMemoryPersistence);prepared=true
  },
  async login({parentGesture=false}={}){
   if(parentGesture!==true||!prepared)throw Error('explicit parent action and prepared persistence required');
   // Prepare persistence before the button becomes enabled. This invocation
   // reaches signInWithPopup without an earlier await, preserving activation.
   const r=await sdk.signInWithPopup(auth,new sdk.GoogleAuthProvider());
   const current=subject();if(!current||current.uid!==r.user?.uid)throw Error('Firebase account mismatch');return current
  },
  async logout({parentGesture=false}={}){if(parentGesture!==true)throw Error('explicit parent action required');await sdk.signOut(auth);if(auth.currentUser)throw Error('Firebase signout unverified')}
 }
}
// Provider-, project-, and account-qualified baseline. Never reuse an old
// Supabase revision merely because its numeric generation happens to match.
function firebaseBaselineKey148(subject){
 if(subject?.provider!=='firebase'||typeof subject.projectId!=='string'||!subject.projectId||typeof subject.uid!=='string'||!subject.uid)throw Error('invalid baseline subject');
 return 'learning-cloud-baseline-firebase-v1:'+encodeURIComponent(subject.projectId)+':'+encodeURIComponent(subject.uid)
}
