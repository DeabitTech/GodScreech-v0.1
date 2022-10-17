import React from 'react'
import { View, Text,TouchableOpacity } from 'react-native'
import tw from 'tailwind-rn'
import { AntDesign } from '@expo/vector-icons'; 
import { MaterialIcons } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
const ProfileMenu = ({goToYourPage,goToUploadClipScreen,goToYourWallet, goToYourSubscribedList}) => {
    return (
        <View>
            <View style={tw("flex-col justify-between py-3 px-5 bg-white mx-3 my-1 rounded-lg")}>
                <TouchableOpacity style={tw("flex-row border-b-2 border-gray-200 h-20 items-center")} onPress={goToYourSubscribedList}>
                <AntDesign name="staro" size={24} color="black" />   
                <Text style={[tw("text-xl ml-3"),{fontFamily:'Nunito_600SemiBold'}]}>
                    Subscribers
                </Text>
                </TouchableOpacity>
                <TouchableOpacity style={tw("flex-row border-b-2 border-gray-200 h-20 items-center")}  onPress={goToYourPage}>
                <MaterialIcons name="video-collection" size={24} color="black" />
                <Text style={[tw("text-xl ml-3"),{fontFamily:'Nunito_600SemiBold'}]}>
                    La tua pagina
                </Text>
                </TouchableOpacity>
                <TouchableOpacity style={tw("flex-row border-b-2 border-gray-200 h-20 items-center")} onPress={goToUploadClipScreen}>
                <MaterialIcons name="cloud-upload" size={24} color="black" />
                <Text style={[tw("text-xl ml-3"),{fontFamily:'Nunito_600SemiBold'}]}>
                    Inserisci una nuova clip
                </Text>
                </TouchableOpacity>
                <TouchableOpacity style={tw("flex-row  h-20 items-center")} onPress={goToYourWallet}>
                <Feather name="inbox" size={24} color="black" />    
                <Text style={[tw("text-xl ml-3"),{fontFamily:'Nunito_600SemiBold'}]}>
                    Il tuo Wallet
                </Text>
                </TouchableOpacity>

            </View>
        </View>
    )
}

export default ProfileMenu
