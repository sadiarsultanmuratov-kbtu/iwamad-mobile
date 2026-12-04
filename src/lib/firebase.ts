import { initializeApp } from 'firebase/app'
import { initializeAuth } from 'firebase/auth'
import { getDatabase } from 'firebase/database'
import { persistence } from './authPersistence'

const firebaseConfig = {
  apiKey: 'AIzaSyA-JfVNaeEIqoR0d_D7iw20eYOQ9jJb7yQ',
  authDomain: 'iwamad-chat-ef834.firebaseapp.com',
  databaseURL: 'https://iwamad-chat-ef834-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'iwamad-chat-ef834',
  storageBucket: 'iwamad-chat-ef834.firebasestorage.app',
  messagingSenderId: '349347509571',
  appId: '1:349347509571:web:b0e0fb2c9dda544308ebf6',
}

export const app = initializeApp(firebaseConfig)
export const db = getDatabase(app)

// sign-in keeps working after the app is closed (phone) or the tab is closed (web)
export const auth = initializeAuth(app, { persistence })
