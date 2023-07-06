import React from 'react'
import { Image, Text, TouchableOpacity, View,ScrollView } from 'react-native'
import tw from 'tailwind-rn'
import Vault from './vaultComponents/Vault'

const ArtistPoolPreview = ({isLoggedUser, artistPhoto,artistName,artistPoolPreviewLabels,vault,tokens, artistTokenAddress,artistPair}) => {
  //console.log("ci siamooo ", artistTokenAddress)
  return (
    <View style={tw("w-full p-5 bg-yellow-100 rounded-lg")}>
        {vault ?
        <>
        <View style={tw("flex-col justify-between py-3 px-5 bg-white  my-3 rounded-lg")}>
          <View style={tw("flex flex-row")}>
                <Text style={tw("flex justify-center items-center text-2xl text-green-500")}> {`Your`}</Text>
                <Text style={tw("flex justify-center items-center text-2xl text-yellow-300")}> {`vault`}</Text>
                
          </View>
          <Text style={tw("flex justify-center items-center text-lg mt-2 text-gray-600")}>{`Here you are! This is ${isLoggedUser?'your':` ${artistName}'s`} vault stats, here your deposit, ${isLoggedUser&&'if you contributing to yourself, '}your liquidity pool tokens balance, APY (Annual Percentage Yield) and last but not least the TVL (Total Value Loked) of ${isLoggedUser ? 'your':`${artistName}'s`} vault`}</Text>
              
        </View>
         <Vault vault={vault} tokens={tokens} artistTokenAddress={artistTokenAddress} artistPair={artistPair} artistPoolPreviewLabels={artistPoolPreviewLabels}/>
        </>
        : 
        <View style={tw("flex-col justify-between py-3 px-5 bg-white  my-3 rounded-lg")}>
          <View style={tw("flex flex-row")}>
                <Text style={tw("flex justify-center items-center text-2xl text-green-500")}> {`No`}</Text>
                <Text style={tw("flex justify-center items-center text-2xl text-yellow-300")}> {`vault configured`}</Text>
                
          </View>
        </View>  
      }
    </View>
  )
}

export default ArtistPoolPreview