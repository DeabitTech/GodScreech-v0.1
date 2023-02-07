import React from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import tw from 'tailwind-rn'

const ArtistPoolPreview = ({artistPhoto,artistName,artistPoolPreviewLabels}) => {
  return (
    <View style={tw("justify-start w-full p-5")}>
        <View style={tw("bg-green-400  flex-col rounded-xl w-full h-full")}>
            <View style={tw("flex-row items-center justify-evenly px-1 mt-4")}>
                <Image style={tw("w-14 h-14 rounded-full")} source={{uri:artistPhoto}}/>
                <Text style={[tw("text-lg pl-2 text-center"),{fontFamily:'Nunito_600SemiBold'}]}>{`${artistName} Pool`}</Text>
            </View>
            <View style={tw("flex-col px-10 mt-10")}>
                <View style={tw("flex-row w-full justify-between mb-5")}>
                    <Text style={[tw("text-lg pl-2 text-center"),{fontFamily:'Nunito_600SemiBold'}]}>{artistPoolPreviewLabels?.deposit}</Text>
                    <Text style={[tw("text-lg pl-2 text-center"),{fontFamily:'Nunito_600SemiBold'}]}>10000</Text>
                </View>
                <View style={tw("flex-row w-full justify-between mb-5")}>
                    <Text style={[tw("text-lg pl-2 text-center"),{fontFamily:'Nunito_600SemiBold'}]}>{artistPoolPreviewLabels?.balance}</Text>
                    <Text style={[tw("text-lg pl-2 text-center"),{fontFamily:'Nunito_600SemiBold'}]}>10000</Text>
                </View>
                <View style={tw("flex-row w-full justify-between mb-5")}>
                    <Text style={[tw("text-lg pl-2 text-center"),{fontFamily:'Nunito_600SemiBold'}]}>{artistPoolPreviewLabels?.apy}</Text>
                    <Text style={[tw("text-lg pl-2 text-center"),{fontFamily:'Nunito_600SemiBold'}]}>10000</Text>
                </View>
                <View style={tw("flex-row w-full justify-between mb-5")}>
                    <Text style={[tw("text-lg pl-2 text-center"),{fontFamily:'Nunito_600SemiBold'}]}>{artistPoolPreviewLabels?.tvl}</Text>
                    <Text style={[tw("text-lg pl-2 text-center"),{fontFamily:'Nunito_600SemiBold'}]}>10000</Text>
                </View>
                <View style={tw("flex-row w-full justify-between mb-5")}>
                    <TouchableOpacity>
                        
                    </TouchableOpacity>
                </View>


            </View>


        </View>
    </View>
  )
}

export default ArtistPoolPreview