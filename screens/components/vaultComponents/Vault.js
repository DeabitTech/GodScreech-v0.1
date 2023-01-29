import { View, Text } from 'react-native'
import React from 'react'
import DepositSection from './DepositSection'

const Vault = ({vault}) => {
  return (
    <View>
      <Text>Vault</Text>
      <DepositSection vault={vault}/>
    </View>
  )
}

export default Vault