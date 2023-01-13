import React, { useState } from 'react'
import {doc,serverTimestamp,setDoc} from '@firebase/firestore'
import {  Text,SafeAreaView,TouchableOpacity,TextInput, View, StatusBar } from 'react-native'
import Checkbox from "expo-checkbox"
import { useCorrectHeight } from '../hooks/useCorrectHeader';
import { useAuth } from '../hooks/useAuth';
import tw from 'tailwind-rn'
import { db } from '../firebase';
import { useNavigation,useRoute } from '@react-navigation/core';
import { useWallet } from '../hooks/useWallet';


const RegisterScreen = () => {
    const [isArtist, setIsArtist] = useState(false);
    const navigation = useNavigation()
    const {user} = useAuth()
    const {height} = useCorrectHeight()
    const {createWllt} = useWallet()
    const [image,setImage] = useState("")
    const [typology,setTypology] = useState("")
    const [age,setAge] = useState(0)
    const {params} = useRoute()
    const {wallet,userFinded,artistFinded} = params;
    const incompleteForm = !image || !typology || !age

    const updateUserProfile = () => {
        !isArtist ? (

            setDoc(doc(db,"users",user.uid),{
                id: user.uid,
                displayName: user.displayName,
                photoURL: image,
                artistTypologyPreferred: typology,
                age:age,
                timestamp:serverTimestamp()
            }).then(()=>{
                navigation.navigate("Home")
            }).catch((err)=>{
                alert(err.message)
            })
        ):(
            setDoc(doc(db,"artist",user.uid),{
                id: user.uid,
                displayName: user.displayName,
                photoURL: image,
                artistType: typology,
                age:age,
                timestamp:serverTimestamp()
            }).then(()=>{
                navigation.navigate("Home")
            }).catch((err)=>{
                alert(err.message)
            })
        )
    }

    const registerWallet = async () =>{
        await createWllt()
        alert("Wallet creato con successo!")
    }

    
    return (
        <SafeAreaView style={[tw("flex-1 items-center pt-1"),{paddingTop:height-height+10}]}>
            <StatusBar barStyle="dark-content" backgroundColor="#f1f1ef" />
           <TouchableOpacity style={tw("flex-row mt-5")}>
                <Text style={[tw("text-4xl text-green-500"),{fontFamily:'Nunito_600SemiBold'}]}>God</Text>
                <Text style={[tw("text-4xl text-yellow-300"),{fontFamily:'Nunito_600SemiBold'}]}>Screech</Text>
            </TouchableOpacity>
             <Text style={[tw("text-xl text-gray-500 mt-10"),{fontFamily:'Nunito_600SemiBold'}]}>Benvenuto {user.displayName}</Text>
            <View style={tw("flex-row items-center pt-1")}>
            <Text style={[tw("text-xl text-gray-500 p-2"),{fontFamily:'Nunito_600SemiBold'}]}>Sei un artista?</Text>
            <Checkbox value={isArtist} onValueChange={setIsArtist} />
            </View>
            {!isArtist ? 
            <>
            <Text style={[tw("text-center p-4 text-xl text-red-400"),{fontFamily:'Nunito_600SemiBold'}]}>Step 1: Inserisci una foto profilo</Text>
            <TextInput 
                style={[tw("text-center text-xl pb-2 w-44"),{fontFamily:'Nunito_600SemiBold'}]} 
                placeholder="Inserisci URL"
                value={image}
                onChangeText={text=>setImage(text)}
                />
            <Text style={[tw("text-center p-4 text-xl text-red-400"),{fontFamily:'Nunito_600SemiBold'}]}>Step 2: Che tipo di artista cerchi?</Text>
            <TextInput 
                style={[tw("text-center text-xl pb-2 w-64"),{fontFamily:'Nunito_600SemiBold'}]} 
                placeholder="Inserisci una tipologia"
                value={typology}
                onChangeText={text=>setTypology(text)}
                />
            <Text style={[tw("text-center p-4 text-xl text-red-400"),{fontFamily:'Nunito_600SemiBold'}]}>Step 2: Quanti anni hai?</Text>
            <TextInput 
                style={[tw("text-center text-xl pb-2 w-44 border-b-2"),{fontFamily:'Nunito_600SemiBold'}]} 
                placeholder="Inserisci la tua età" 
                keyboardType='numeric'
                value={age.toString()}
                maxLength={2}
                onChangeText={text=>setAge(text)}
                />
             <TouchableOpacity onPress={registerWallet} style={[tw("w-64 p-3 rounded-xl "),!userFinded ? tw("bg-gray-400"): tw("bg-green-400")]} disabled={!userFinded}>
                <Text style={[tw("text-center text-white text-xl"),{fontFamily:'Nunito_600SemiBold'}]}>Crea il tuo Wallet!</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={updateUserProfile} style={[tw("w-64 p-3 rounded-xl absolute bottom-10 "),incompleteForm ? tw("bg-gray-400"): tw("bg-green-400")]} disabled={incompleteForm}>
                <Text style={[tw("text-center text-white text-xl"),{fontFamily:'Nunito_600SemiBold'}]}>Aggiorna il tuo profilo!</Text>
            </TouchableOpacity>
            </>
            :
            <>
            <Text style={[tw("text-center p-4 font-bold text-red-400"),{fontFamily:'Nunito_600SemiBold'}]}>Step 1: Inserisci una foto profilo</Text>
            <TextInput 
                style={[tw("text-center text-xl pb-2, w-44"),{fontFamily:'Nunito_600SemiBold'}]} 
                placeholder="Inserisci URL"
                value={image}
                onChangeText={text=>setImage(text)}
                />
            <Text style={[tw("text-center p-4 text-xl text-red-400"),{fontFamily:'Nunito_600SemiBold'}]}>Step 2: Che tipo di artista sei?</Text>
            <TextInput 
                style={tw("text-center text-xl pb-2")} 
                placeholder="Inserisci una tipologia"
                value={typology}
                onChangeText={text=>setTypology(text)}
                />
            <Text style={[tw("text-center p-4 text-xl text-red-400"),{fontFamily:'Nunito_600SemiBold'}]}>Step 2: Quanti anni hai?</Text>
            <TextInput 
                style={[tw("text-center text-xl pb-2"),{fontFamily:'Nunito_600SemiBold'}]} 
                placeholder="Inserisci la tua età" 
                keyboardType='numeric'
                value={age.toString()}
                maxLength={2}
                onChangeText={text=>setAge(text)}
                />
            <TouchableOpacity onPress={registerWallet} style={[tw("w-64 p-3 rounded-xl "),incompleteForm ? tw("bg-gray-400"): tw("bg-green-400")]} disabled={incompleteForm}>
                <Text style={[tw("text-center text-white text-xl"),{fontFamily:'Nunito_600SemiBold'}]}>Crea il tuo Wallet!</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={updateUserProfile} style={[tw("w-64 p-3 rounded-xl absolute bottom-10 "),incompleteForm ? tw("bg-gray-400"): tw("bg-green-400")]} disabled={incompleteForm}>
                <Text style={[tw("text-center text-white text-xl"),{fontFamily:'Nunito_600SemiBold'}]}>Aggiorna il tuo profilo!</Text>
            </TouchableOpacity>
            </>}
        </SafeAreaView>
    )
}

export default RegisterScreen
