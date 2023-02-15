import { View, Text,TouchableOpacity } from 'react-native'
import React from 'react'
import tw from 'tailwind-rn'

const ArtistVaultConfigButton = ({label,action, disableStatus,secondary}) => {
  return (
    <View style={tw("flex justify-center text-center items-center")}>
        <TouchableOpacity style={tw(`w-32 p-3 rounded-xl ${secondary ? 'bg-green-500' : 'bg-yellow-300'} items-center mt-5 w-full`)} onPress={action} disabled={!disableStatus}>
                <Text style={tw("text-white text-xl")}>{label}</Text>
        </TouchableOpacity>  
    </View>
  )
}

export default ArtistVaultConfigButton