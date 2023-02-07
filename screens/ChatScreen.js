import React from 'react'
import { SafeAreaView, StatusBar} from 'react-native'
import tw from 'tailwind-rn'
import HeaderChat from './components/HeaderChat'
import { useCorrectHeight } from '../hooks/useCorrectHeader';
import ChatList from './components/ChatList';
import { cms } from '../cms';

const ChatScreen = () => {
    const {height} = useCorrectHeight()
    const {chatScreen} = cms;
    
    return (
        <SafeAreaView style={[tw("flex-1"),{paddingTop:height-height+10}]}>
            <StatusBar barStyle="dark-content" backgroundColor="#f1f1ef" />
            <HeaderChat title={chatScreen?.title}/>
            <ChatList chatListLabels={chatScreen?.chatListLabels}/>
        </SafeAreaView> 
    )
}

export default ChatScreen
