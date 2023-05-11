// v9 compat packages are API compatible with v8 code
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';

import 'firebase/compat/storage';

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

const storageRef = firebase.storage().ref();

export default firebase;