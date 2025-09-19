import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

type Props = {
  error: string | null
}

const StoreNotExist = ({ error }: Props) => {
  return (
    <View>
      <Text>StoreNotExist</Text>
      <Text>Error:{error}</Text>
    </View>
  )
}

export default StoreNotExist

const styles = StyleSheet.create({})