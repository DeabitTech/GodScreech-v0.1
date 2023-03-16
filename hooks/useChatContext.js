
import { createContext, useContext, useEffect, useState,useMemo } from "react";
import { StreamChat } from 'stream-chat';
import { useAuth } from "./useAuth";
import {OverlayProvider,Chat} from 'stream-chat-expo'
import { ActivityIndicator,View} from "react-native";
import tw from 'tailwind-rn';
const ChatContext = createContext({})

const ChatProvider = ({children}) => {
    const {user} = useAuth();
    const [chatClient,setChatClient] = useState()
    const [currentChannel,setCurrentChannel] =  useState();
    useEffect(()=>{
        const initChat = async () =>{
            const client = StreamChat.getInstance("86js784eq3dr");

            if(!user){
                return;
            }
            else{
                await client.connectUser({
                    id:user.id,
                    name:user.displayName,
                    image:user.photoURL
                },client.devToken(user.id)).catch((e)=>console.log('cazzo e ',e))
                console.log('ehiii ', user)
                setChatClient(client)
            }
       
        }
      


        initChat()
    },[user,setCurrentChannel])

    useEffect(()=>{
        return () => {
            if(chatClient){
                chatClient.disconnectUser()
            }
        }
    },[chatClient])

    const goToChatRoom = async (userInSubscription, navigation) => {
        if(!chatClient) return;
        const userInChannel = await chatClient.queryUsers({ id: { $in: [userInSubscription.id] } });
        if(userInChannel.users.length<1){
            chatClient.disconnectUser()
            await  chatClient.connectUser({
                id:userInSubscription.id,
                name:userInSubscription.displayName,
                image:userInSubscription.photoURL
            },chatClient.devToken(userInSubscription.id)).catch((e)=>console.log('cazzo e ',e))
        }
        let newChannel = chatClient.channel("messaging", {
            members:[user.id,userInSubscription.id],
        })
        await newChannel.watch().catch(e=>console.log(e));
        console.log(userInSubscription,user.id)

        setCurrentChannel(newChannel);

        navigation.navigate("Message");

    }

    const memoedValue = useMemo(()=>({
       chatClient,
       currentChannel,
       goToChatRoom
       
     
        
    }),[chatClient,currentChannel,goToChatRoom])


    if(!chatClient){
        return (<View style={tw("w-full h-full rounded-xl items-center items-center flex justify-center")}>
                    <ActivityIndicator size={50} color="red"/>
                </View>);
    }

    return (

        <OverlayProvider>
            <Chat client={chatClient}>
                <ChatContext.Provider value={memoedValue}>
                        {children}    
                </ChatContext.Provider>
            </Chat>
        </OverlayProvider>
    )
}

export const useChatContext = () => useContext(ChatContext);

export default ChatProvider