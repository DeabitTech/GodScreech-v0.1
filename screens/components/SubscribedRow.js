import { View, Text,TouchableOpacity,Image } from 'react-native'
import React from 'react'
import tw from 'tailwind-rn'
import { useNavigation } from '@react-navigation/native'
const SubscribedRow = ({subscribedDetails}) => {
    const navigation = useNavigation();
  return (
    <TouchableOpacity
    style={tw("flex-row items-center py-3 px-5 bg-white mx-3 my-1 rounded-lg")}
    onPress={()=>navigation.navigate("ArtistContents",{
        artistName:subscribedDetails.displayName,
        artistPhoto:subscribedDetails.photoURL,
        artistId:subscribedDetails.id
    })}
>
    <Image
        style={tw("rounded-full h-16 w-16 mr-4")}
        source={{uri:subscribedDetails?.photoURL}}
    />
    <View>
        <Text style={[tw("text-lg font-semibold"),{fontFamily:'Nunito_600SemiBold'}]}>
            {subscribedDetails?.displayName}
        </Text>
        <Text style={[tw("text-lg"),{fontFamily:'Nunito_600SemiBold'}]}>{subscribedDetails.artistType}</Text>
    </View>
</TouchableOpacity>
  )
}

export default SubscribedRow