import { View, Text, Image, StyleSheet } from 'react-native'

export function ProfileCard({ name, role, bio }: any) {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: 'https://via.placeholder.com/100' }}
        style={styles.avatar}
      />

      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.role}>{role}</Text>
        <Text style={styles.bio}>{bio}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    margin: 16,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 5,
  },
  avatar: { width: 80, height: 80, borderRadius: 40 },
  info: { marginLeft: 16 },
  name: { fontSize: 20, fontWeight: 'bold' },
  role: { color: '#666' },
  bio: { color: '#999' }
})