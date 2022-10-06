import React from 'react'
import { View, Text } from 'react-native'
import tw from 'tailwind-rn'
const SenderMessage = ({msg}) => {
    return (
        <View
            style={[tw("bg-yellow-300 rounded-lg rounded-tr-none px-5 py-3 mx-3 my-2"),{alignSelf:"flex-start",marginLeft:"auto"}]}
        >
            {msg.type && msg.type.includes('media')
                ?
                <Image source={{uri:msg.message}} style={tw("w-30 h-45")}/>
                :
                <Text style={tw("text-white")}>{msg.message}</Text>
            }
        </View>
    )
}

export default SenderMessage
