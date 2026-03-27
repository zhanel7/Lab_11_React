import { TouchableOpacity, Text } from 'react-native'

export function ProductItem({ product, onPress }: any) {
  return (
    <TouchableOpacity onPress={() => onPress(product)}>
      <Text>{product.name}</Text>
    </TouchableOpacity>
  )
}