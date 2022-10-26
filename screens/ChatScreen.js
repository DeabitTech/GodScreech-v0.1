import React from 'react'
import { SafeAreaView} from 'react-native'
import tw from 'tailwind-rn'
import HeaderChat from './components/HeaderChat'
import { useCorrectHeight } from '../hooks/useCorrectHeader';
import ChatList from './components/ChatList';

const ChatScreen = () => {
    const {height} = useCorrectHeight()
    
    return (
        <SafeAreaView style={[tw("flex-1"),{paddingTop:height-height+10}]}>
            <HeaderChat title="Chats"/>
            <ChatList/>
        </SafeAreaView> 
    )
}

export default ChatScreen
