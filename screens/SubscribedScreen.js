import { useNavigation, useRoute } from '@react-navigation/core'
import React from 'react'
import { View, Text, Image, TouchableOpacity, StatusBar } from 'react-native'
import tw from 'tailwind-rn'
const SubscribedScreen = () => {
    const navigation = useNavigation()
    const {params} = useRoute()
    const {loggedInProfile,artistSelected} = params;
  
    
    return (
        <View style={[tw("h-full bg-green-500 pt-2"),{opacity:0.89}]}>
            <StatusBar barStyle="dark-content" backgroundColor="rgb(34 197 94)" opacity="0.89" />
            <View style={tw("justify-center px-10 pt-20")}>
                <Image 
                    style={tw("h-20 w-full rounded-full")}
                    source={{uri:"https://links.papareact.com/mg9"}}/>
            </View>
            <Text style={tw("text-white text-center mt-5")}>
                You subscribed with {artistSelected.displayName} see your contents!!
            </Text>
            <View style={tw("flex-row justify-evenly mt-10")}>
                <Image 
                    style={tw("h-32 w-32 rounded-full")}
                    source={{uri:loggedInProfile?.photoURL}}
                />
                <Image
                    style={tw("h-32 w-32 rounded-full")}
                    source={{uri:artistSelected?.photoURL}}
                />
            </View>
            <TouchableOpacity style={tw("bg-white m-5 px-10 py-8 rounded-full mt-20 items-center")} 
                onPress={()=>{
                    navigation.goBack()
                    navigation.navigate("ArtistContents",{
                        artistName:artistSelected.displayName,
                        artistPhoto:artistSelected.photoURL,
                        artistId:artistSelected.id
                        
                    })
                }}>
                <Text style={tw("text-black text-center mt-1")}>See the content now!</Text>
            </TouchableOpacity>
        </View>
    )
}

export default SubscribedScreen
