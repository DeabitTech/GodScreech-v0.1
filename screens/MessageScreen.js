import React, { useEffect, useState,useRef } from 'react'
import { SafeAreaView, View, Text, TextInput, Button,KeyboardAvoidingView, Keyboard,TouchableWithoutFeedback, FlatList,TouchableOpacity, Image, StatusBar } from 'react-native'
import { useRoute } from '@react-navigation/core'
import tw from 'tailwind-rn'
import { useAuth } from '../hooks/useAuth';
import { useCorrectHeight } from '../hooks/useCorrectHeader';
import getSubscribedUserInfo from '../lib/getSubscribedUserInfo';
import HeaderChat from './components/HeaderChat';
import SenderMessage from './components/SenderMessage';
import ReceiverMessage from './components/ReceiverMessage';
import ReusableBottomSheet from './components/ReusableBottomSheet';
import { addDoc, collection, onSnapshot, orderBy, query, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { AntDesign } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { saveMediaToStorage } from '../lib/storageHelpers';
import { uidClip } from '../lib/generateIdClip';
import useDataStorage from '../hooks/useDataStorage';
import { supabase } from '../supabase';


const MessageScreen = () => {
    
    const {height,behavior} = useCorrectHeight()
    const {user} = useAuth()
    const {params} = useRoute()
    const {subscribedDetails} = params;
    const {messages,fetchMessages,addNewMessage,fetchInsertMsgEvent} = useDataStorage()
    const [input,setInput] = useState("")
    const [imageSelected,setImageSelected] = useState(null);
    const sheetRef = useRef(null)
    const [isOpen,setIsOpen] = useState(false)
    const snapPoints = ["75%","90%"]
    let imgSel;

    useEffect(()=>{
        // let subscription = onSnapshot(query(collection(db,"subscriptions",subscribedDetails.id,"messages"),
        // orderBy("timestamp","desc")),
        // snapshot=> setMessages(snapshot.docs.map(doc=>({
        //     id:doc.id,
        //     ...doc.data(),
        // })))
        // )
        // return subscription;
        let msgs = fetchMessages(subscribedDetails.id);
        return msgs;

    },[subscribedDetails])

    useEffect(()=>{
        const sub = fetchInsertMsgEvent();
       
        return () => {
            supabase.removeChannel(sub)
        }

    },[])
    
    const sendMessage = () => {
        // addDoc(collection(db,"subscriptions",subscribedDetails.id,"messages"),{
        //     timestamp:serverTimestamp(),
        //     type:'text',
        //     userId:user.uid,
        //     displayName:user.displayName,
        //     photoURL: subscribedDetails.users[user.uid].photoURL,
        //     message:input,
        // })
        
        let message = {
                timestamp:new Date(),
                type:'text',
                userId:user.id,
                displayName:user.displayName,
                photoURL: subscribedDetails.users[user.id].photoURL,
                message:input,
            }
        addNewMessage(subscribedDetails.id,message);
        setInput("")
      
    }
    const sendMediaMessage = async () => {
        console.log("ma qua ci arriva", imageSelected, subscribedDetails.id, user.uid, uidClip())
        let uid = uidClip()
        const videoForm = {
            uri: imageSelected,
            type: String(imageSelected).includes(".mp4") ? "video/mp4" : "image/jpg",
            name: uid
        }
        const video = new FormData();
        video.append('video',videoForm);
        let promiseMediaStored = Promise.resolve(saveMediaToStorage(video,`messages/${subscribedDetails.id}/${user.id}/${uid}`, String(imageSelected).includes(".mp4") ? true : false))
        console.log("e qua");
        promiseMediaStored.then((media)=>{
            console.log('vediamo media ', media)
           let message = {
                timestamp:new Date(),
                type:String(imageSelected).includes(".mp4") ? 'video' : 'img',
                userId:user.id,
                displayName:user.displayName,
                photoURL: subscribedDetails.users[user.id].photoURL,
                message:media,
            }
            addNewMessage(subscribedDetails.id,message)
            alert('caricamento effettuato')
        }).catch((e)=>console.log('error ', e));   
        console.log("e qua invece")
        //sheetRef.current?.close();
        //setIsOpen(false);
    }

    const pickFromGallery = async () => {
       
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes:ImagePicker.MediaTypeOptions.All,
        })
       
        if(!result.cancelled){
            console.log(result.uri)
            imgSel = result.uri
            setImageSelected(result.uri);
            sheetRef.current?.snapToIndex(1);
        }
    }
    
    return (
        <SafeAreaView style={[tw("flex-1"),{paddingTop:height-height+10}]}>
            <StatusBar barStyle="dark-content" backgroundColor="#f1f1ef" />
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
                            ({item:message, index})=>
                            message.userId === user.id ? 
                            (
                                <SenderMessage key={message[index]} msg={message}/>
                            ):
                            (
                                <ReceiverMessage key={message[index]} msg={message}/>
                            )

                        }   
                    />
                </TouchableWithoutFeedback>
            <View 
                style={tw("flex-row justify-between items-center border-t border-gray-200 px-5 py-2")}
            >   
                <TouchableOpacity style={tw("mx-1")} onPress={pickFromGallery} >
                    <AntDesign name="pluscircle" size={28} color="#48bb78" />
                </TouchableOpacity>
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
            <ReusableBottomSheet
                    sheetRef={sheetRef}
                    snapPoints={snapPoints}
                    isOpen={isOpen}
                    setIsOpen={setIsOpen}   
            >
                <View style={tw("justify-center px-4 w-full")}>
                   
                    <View style={[tw("mt-10 h-5/6 overflow-hidden  bg-indigo-500 mx-2 "),{borderRadius:30,height:560}]}>
                        <Image style={tw("flex-1 h-full")} source={{uri:imageSelected}}/>
                    </View>
                   
                    
                    
                    <TouchableOpacity style={tw("w-full p-3 rounded-xl bg-green-400 items-center mt-5")} onPress={sendMediaMessage}>
                        <Text style={tw("text-center text-white text-xl")}>
                            Send Picture
                        </Text>
                    </TouchableOpacity>
                </View>

            </ReusableBottomSheet>
        </SafeAreaView>
    )
}

export default MessageScreen
