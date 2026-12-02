// Firebaseの設定(この値は公開されても大丈夫です。データを守っているのは firestore.rules の方です)
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyASJEeaSWW1ANfIAMVnFbvePHev4c_oytE",
  authDomain: "lacrosse-note.firebaseapp.com",
  projectId: "lacrosse-note",
  storageBucket: "lacrosse-note.firebasestorage.app",
  messagingSenderId: "574182246553",
  appId: "1:574182246553:web:553ad6677e77c8ef0f5008"
};

// アプリの設定
window.APP_OPTIONS = {
  // メディカル班が怪我の状態を書き換えられるようにするときは true にする
  // (firestore.rules の medCanEditInjury() も true にすること)
  medCanEditInjury: false
};
