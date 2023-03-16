import { View, Text } from 'react-native'
import React from 'react'
import {Channel,MessageInput,MessageList} from 'stream-chat-expo'
import { useChatContext } from '../hooks/useChatContext'
const NewMessageScreen = () => {
    const {currentChannel} = useChatContext();

  return (
    <Channel channel={currentChannel}>
      <MessageList/>
      <MessageInput/>
    </Channel>
  )
}

export default NewMessageScreen