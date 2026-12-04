import { Redirect } from 'expo-router'
import { useEffect, useState } from 'react'
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native'
import { useAuth } from '../src/context/AuthContext'
import { signOutUser } from '../src/lib/auth'
import { decodeTokenPayload } from '../src/lib/jwt'

export default function AccountScreen() {
  const { user, status } = useAuth()
  const [minutesLeft, setMinutesLeft] = useState<number | null>(null)

  // read our own token: exp says when it stops working (in seconds)
  useEffect(() => {
    if (!user) {
      setMinutesLeft(null)
      return
    }
    user.getIdToken().then((token) => {
      const payload = decodeTokenPayload(token)
      setMinutesLeft(Math.round((payload.exp * 1000 - Date.now()) / 60000))
    })
  }, [user])

  if (status === 'loading') {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#b91c1c" />
        <Text style={styles.text}>Checking sign-in</Text>
      </View>
    )
  }

  // only a signed-in user may see this screen
  if (!user) {
    return <Redirect href="/login" />
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Signed in as {user.email}</Text>
      {minutesLeft !== null && <Text style={styles.text}>Token expires in {minutesLeft} min</Text>}
      <Pressable onPress={() => signOutUser()} style={styles.button}>
        <Text style={styles.buttonText}>Sign out</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 16,
    backgroundColor: '#fff5f5',
  },
  text: {
    fontSize: 18,
    color: '#1f1f1f',
  },
  button: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 24,
    borderRadius: 10,
    backgroundColor: '#b91c1c',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
})
