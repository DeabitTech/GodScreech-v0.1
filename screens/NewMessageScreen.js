import { View, Text, SafeAreaView, StatusBar } from 'react-native'
import React from 'react'
import {Channel,MessageInput,MessageList, ThemeProvider} from 'stream-chat-expo'
import { useChatContext } from '../hooks/useChatContext'
import { useCorrectHeight } from '../hooks/useCorrectHeader'
import tw from 'tailwind-rn'
import { cms } from '../cms';
import HeaderChat from './components/HeaderChat'

const NewMessageScreen = () => {
    const {currentChannel} = useChatContext();
    const {height} = useCorrectHeight()
    const {chatScreen} = cms;
    const theme = {
     
      channelPreview: {
        container: {
          borderWidth: '1px',
          borderStyle: 'solid',
          borderColor: '#E5E5E5',
          borderRadius: '6px',
          padding: '12px',
          backgroundColor: '#fff',
        },
        channelPreview: {
          title: {
            css: {},
          },
          subtitle: {
            css: {},
          },
          avatar: {
            css: {},
          },
          state: {
            css: {},
          },
        },
      },
      channel: {
        preview: {
          css: {},
        },
        // set your desired channel properties here
        borderColor: '#e6e6e6',
        borderWidth: '1px',
        backgroundColor: '#f9f9f9',
        shadowColor: 'rgba(0, 0, 0, 0.1)',
        borderRadius: '100px',
        height: '100%',
        maxWidth: '100%',
      },
      message: {
        backgroundColor:'yellow',
        container:{
          text:{
            backgroundColor:'red'
          }
        },
        simple: {
          color: 'white',
          backgroundColor: 'red' // set your desired background color here
        }
      },
      messageList: {
        '& .str-chat__message--me .str-chat__message-text, & .str-chat__message--received .str-chat__message-text': {
          backgroundColor: 'yellow', // replace with your desired color
        },
        container: {
          backgroundColor:'trasparent'
        }
      },
      messageSimple: {
        borderRadius: '20px',
        content: {
          container: {
            
            color: 'white',
            border: 'none',
            boxShadow: 'none',
            
           
        
            maxWidth: '60%',
            wordBreak: 'break-word',
            textAlign: 'right',
            '&:hover': {
              backgroundColor: 'darkred',
            },
            '&:active': {
              backgroundColor: 'crimson',
            },
          },
        },
      },
    };
  return (
    <SafeAreaView style={[tw("flex-1"),{paddingTop:height-height+10}]}>
      <StatusBar barStyle="dark-content" backgroundColor="#f1f1ef" />
      <HeaderChat title={chatScreen?.title}/>
      
        <ThemeProvider style={theme}>

        <Channel channel={currentChannel}>
          <View style={tw("h-full py-12")}>

            <MessageList/>
            <MessageInput />
          </View>
          
        </Channel>
        </ThemeProvider>
    
    </SafeAreaView>
  )
}

export default NewMessageScreen