import React from 'react'
import { SafeAreaView,View, Text,Button, ImageBackground, TouchableOpacity,Image } from 'react-native'
import { useAuth } from '../hooks/useAuth'
import { useCorrectHeight } from '../hooks/useCorrectHeader';
import tw from 'tailwind-rn'
import PlayButton from '../assets/playButton.svg'
import Streaming from '../assets/streaming.svg'
import { SvgXml } from 'react-native-svg';

const LoginScreen = () => {
    const {height} = useCorrectHeight()
    const {signInWithGoogle,loading} = useAuth()

  
    return (
        <SafeAreaView style={[tw("flex-1 items-center mt-5"),{paddingTop:height}]}>
            <TouchableOpacity style={tw("flex-row")}>
                <Text style={[tw("text-3xl text-green-500"),{fontFamily:'Nunito_600SemiBold'}]}>God</Text>
                <Text style={[tw("text-3xl text-yellow-300"),{fontFamily:'Nunito_600SemiBold'}]}>Screech</Text>
            </TouchableOpacity>
            <View style={tw("items-center")}>
              <Streaming width="300px" height="600px"/>
            </View>
            <View style={tw("absolute bottom-20 items-center")}>
            <TouchableOpacity onPress={signInWithGoogle} style={tw("w-32 p-3 rounded-xl bg-green-400 items-center mt-5")}>
                <Text style={tw("text-center text-white text-xl")}>Login</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[tw("rounded-2xl p-4"),{marginHorizontal:"25%"}]}>
                <Text style={[tw("text-3xl text-yellow-300"),{fontFamily:'Nunito_600SemiBold'}]}>{loading? "Loading...": "Loggato"}</Text>
            </TouchableOpacity>    
            </View>
        </SafeAreaView>
    )
}

export default LoginScreen
