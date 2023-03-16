import React from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import tw from 'tailwind-rn'
import Vault from './vaultComponents/Vault'

const ArtistPoolPreview = ({artistPhoto,artistName,artistPoolPreviewLabels,vault,tokens, artistTokenAddress,artistPair}) => {
  //console.log("ci siamooo ", artistTokenAddress)
  return (
    <View style={tw("justify-start w-full p-5")}>
        <Vault vault={vault} tokens={tokens} artistTokenAddress={artistTokenAddress} artistPair={artistPair}/>
    </View>
  )
}

export default ArtistPoolPreview