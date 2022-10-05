import React, { useEffect, useState } from 'react'
import { SafeAreaView, View, Text, TextInput, Button,KeyboardAvoidingView, Keyboard,TouchableWithoutFeedback, FlatList } from 'react-native'
import { useRoute } from '@react-navigation/core'
import tw from 'tailwind-rn'
import { useAuth } from '../hooks/useAuth';
import { useCorrectHeight } from '../hooks/useCorrectHeader';
import getSubscribedUserInfo from '../lib/getSubscribedUserInfo';
import HeaderChat from './components/HeaderChat';
import SenderMessage from './components/SenderMessage';
import ReceiverMessage from './components/ReceiverMessage';
import { addDoc, collection, onSnapshot, orderBy, query, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';


const MessageScreen = () => {
    const {height,behavior} = useCorrectHeight()
    const {user} = useAuth()
    const {params} = useRoute()
    const {subscribedDetails} = params;
    const [input,setInput] = useState("")
    const [messages,setMessages] = useState([])
   
    useEffect(()=>{
        onSnapshot(query(collection(db,"subscriptions",subscribedDetails.id,"messages"),
        orderBy("timestamp","desc")),
        snapshot=> setMessages(snapshot.docs.map(doc=>({
            id:doc.id,
            ...doc.data(),
        })))
        )
    },[subscribedDetails,db])
    
    const sendMessage = () => {
        addDoc(collection(db,"subscriptions",subscribedDetails.id,"messages"),{
            timestamp:serverTimestamp(),
            userId:user.uid,
            displayName:user.displayName,
            photoURL: subscribedDetails.users[user.uid].photoURL,
            message:input,
        })
        setInput("")
      
    }
    
    return (
        <SafeAreaView style={[tw("flex-1"),{paddingTop:height}]}>
            <HeaderChat title={getSubscribedUserInfo(subscribedDetails.users,user.uid).displayName} callEnabled/>
            <KeyboardAvoidingView
                behavior={behavior}
                style={tw("flex-1")}
                keyboardVerticalOffset={10}
            >
                <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                    <FlatList
                        data={messages}
                        inverted={-1}
                        style={tw("pl-4")}
                        keyExtractor={item=>item.id}
                        renderItem={
                            ({item:message})=>
                            message.userId === user.uid ? 
                            (
                                <SenderMessage key={message.id} msg={message}/>
                            ):
                            (
                                <ReceiverMessage key={message.id} msg={message}/>
                            )

                        }   
                    />
                </TouchableWithoutFeedback>
            <View 
                style={tw("flex-row justify-between items-center border-t border-gray-200 px-5 py-2")}
            >
                <TextInput
                    style={tw("h-10 text-lg")}
                    placeholder="Send Message..."
                    onChangeText={setInput}
                    onSubmitEditing={sendMessage}
                    value={input}

                />
                <Button onPress={sendMessage} title='Send' color="#48bb78"/>
            </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

export default MessageScreen
