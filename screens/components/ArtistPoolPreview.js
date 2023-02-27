import React from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import tw from 'tailwind-rn'
import Vault from './vaultComponents/Vault'

const ArtistPoolPreview = ({artistPhoto,artistName,artistPoolPreviewLabels,vault,tokens}) => {
  return (
    <View style={tw("justify-start w-full p-5")}>
        <Vault vault={vault} tokens={tokens}/>
    </View>
  )
}

export default ArtistPoolPreview