import React from 'react'
import { View, Text,Image } from 'react-native'
import tw from 'tailwind-rn'
const ReceiverMessage = ({msg}) => {
    return (
        <View
        style={[tw("bg-green-500 rounded-lg rounded-tl-none px-5 py-3 mx-3 my-2 ml-14"),{alignSelf:"flex-start"}]}
        >
            <Image
                style={tw("h-10 w-10 rounded-full absolute bottom-0 -left-14")}
                source={{uri:msg.photoURL}}
            />
            {msg.type && msg.type.includes('media')
                ?
                <Image source={{uri:msg.message}} style={tw("w-30 h-45")}/>
                :
                <Text style={tw("text-white")}>{msg.message}</Text>
            }
        </View>
    )
}

export default ReceiverMessage
