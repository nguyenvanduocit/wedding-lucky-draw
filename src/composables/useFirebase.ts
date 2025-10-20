/**
 * Firebase Configuration and Initialization
 *
 * Provides Firebase app and Firestore database instances for the application.
 * This composable initializes Firebase with the project configuration and
 * exports the instances for use in other composables.
 */

import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyCOxcnvezNtamgVRYO1W451IvqEiM2smYQ',
  authDomain: 'mkpick-b9198.firebaseapp.com',
  projectId: 'mkpick-b9198',
  storageBucket: 'mkpick-b9198.firebasestorage.app',
  messagingSenderId: '1055222350614',
  appId: '1:1055222350614:web:324fe518e2cf44a572c637',
  measurementId: 'G-DNYPZM8J0L',
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Firestore
const db = getFirestore(app)

export { app, db }
