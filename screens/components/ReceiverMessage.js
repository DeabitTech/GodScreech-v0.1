import React from 'react'
import { View, Text,Image } from 'react-native'
import { Video } from 'expo-av'
import tw from 'tailwind-rn'
const ReceiverMessage = ({msg}) => {
    //console.log('vediamo ', msg.message, msg.type);
    return (
        <View
        style={[tw("bg-green-500 rounded-lg rounded-tl-none px-5 py-3 mx-3 my-2 ml-14"),{alignSelf:"flex-start"}]}
        >
            <Image
                style={tw("h-10 w-10 rounded-full absolute bottom-0 -left-14")}
                source={{uri:msg.photoURL}}
            />
           {msg.type && msg.type.includes('img')
                ?
                <Image source={{uri:msg.message}} style={[tw("w-44 h-52  rounded-lg"),{resizeMode: 'cover'}]}/>
                :msg.type && msg.type.includes('video') ?
                <Video source={{uri:msg.message , overrideFileExtensionAndroid:".mp4"}}
                    resizeMode="cover"
                    useNativeControls={true}
                    volume={5.0} 
                    style={tw("w-44 h-60 rounded-lg")}/>
                
                :
                <Text style={tw("text-white")}>{msg.message}</Text>
            }
        </View>
    )
}

export default ReceiverMessage
