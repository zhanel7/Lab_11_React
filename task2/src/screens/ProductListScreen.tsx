import { FlatList } from 'react-native'
import { products } from '../data/products'
import { ProductItem } from '../components/ProductItem'

export function ProductListScreen({ navigation }: any) {
  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <ProductItem product={item} onPress={() =>
          navigation.navigate('ProductDetail', { product: item })
        }/>
      )}
    />
  )
}