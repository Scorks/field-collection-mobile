import firebase from 'firebase/app'
import 'firebase/auth'
import 'firebase/firestore'

const firebaseConfig = {
    apiKey: "AIzaSyDLEWHNCfiu2t9Y6QAIkrawWpQcXBBatYQ",
    authDomain: "field-collection-tool.firebaseapp.com",
    databaseURL: "https://reactnativefirebase-00000.firebaseio.com",
    projectId: "field-collection-tool",
    storageBucket: "field-collection-tool.appspot.com",
    messagingSenderId: "273416710746",
    appId: "1:273416710746:android:cf9dd6c8f6da69e2d1c663"
};

firebase.initializeApp(firebaseConfig);
export default firebase;