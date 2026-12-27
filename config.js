/**
 * FF Squad Hub — Cloud Sync Configuration
 *
 * Real multi-phone live login + alerts ke liye:
 * 1. https://console.firebase.google.com par FREE project banao
 * 2. Build -> Firestore Database -> Create Database (test mode se start kar sakte ho)
 * 3. Project Settings -> Your Apps -> Web (</>) -> firebaseConfig copy kar ke neeche paste karo
 *
 * Jab tak `projectId` khali hai, app automatically Local Demo Mode mein chalegi.
 * Admin app ke andar "Cloud Setup" button se bhi config paste kar sakta hai!
 */
window.FF_SQUAD_CONFIG = {
  guildName: "FF Legends PK",
  guildTag: "#FF-PK786",
  firebase: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  }
};
