import { collection, onSnapshot, query , where} from 'firebase/firestore'
import React, { useEffect, useState } from 'react'
import { FlatList, Text, View } from 'react-native'
import SubscribedRow from './SubscribedRow'
import tw from 'tailwind-rn'
import { db } from '../../firebase'
import { useAuth } from '../../hooks/useAuth'
import useDataStorage from '../../hooks/useDataStorage'

const SubscribedList = () => {
    const {user} = useAuth()
   
    const {fetchSubscribers,subscribedUsers} = useDataStorage()
    useEffect(()=>{
        fetchSubscribers(user.id)
        // onSnapshot(query(
        //     collection(db,"subscriptions"),
        //     where("usersInSubscription","array-contains",user.uid) 
        //     ), 
        //     (snapshot)=>{

               
        //         setSubscribedUsers(
        //             snapshot.docs.map((doc)=>({
                        
        //                 ...doc.data().users[doc.data().usersInSubscription[1]]
        //             }))
        //         )
        //     }
        // )

    },[user])
   
   
    return subscribedUsers.length > 0 ? 
        (
            <FlatList
                data={subscribedUsers}
                keyExtractor={item=>item.id}
                renderItem={({item})=><SubscribedRow subscribedDetails={item}/>}
            />
        ) :
        (
         <View style={tw("p-5")}>
             <Text style={tw("text-center text-lg")}>Non hai subscription attive al momento</Text>
         </View>   
        )
   
}

export default SubscribedList