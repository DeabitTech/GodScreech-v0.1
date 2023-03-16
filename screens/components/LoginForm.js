import { View, Text, TextInput,TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import tw from 'tailwind-rn'
import Checkbox from "expo-checkbox"
import {useWallet} from '../../hooks/useWallet'
const LoginForm = ({signIn,sheetRef}) => {
    const {createWllt,restoreWallet,wallet} = useWallet();
    const [password,setPassword] = useState();
    const [email,setEmail] = useState();
    const [privKey,setPrivKey] = useState()
    const login = () => {
        signIn(email,password)
        sheetRef.current.close();
    }

    const crtW = async () => {
        await createWllt()

        alert('wallet created');
    }

    const restoreWllt = async () => {
        await restoreWallet(privKey);
        alert('wallet restored');
    }
  return (
    <View style={tw("items-center mt-5")}>
        <View style={tw("flex-col items-center pt-1 h-full py-16" )}>
            <View style={tw("flex-col items-center")}>
                <Text style={[tw("text-center p-4 text-3xl text-red-400"),{fontFamily:'Nunito_600SemiBold'}]}>Inserisci email</Text>
                <TextInput 
                    style={[tw("text-center text-lg pb-2 w-44 border-b-2"),{fontFamily:'Nunito_600SemiBold'}]} 
                    placeholder="email@address.com"
                    value={email}
                    textContentType={"emailAddress"}
                    onChangeText={text=>setEmail(text)}
                    autoCapitalize="none"
                    />
            </View>
            <View style={tw("flex-col items-center mt-24")}>
                <Text style={[tw("text-center p-4 text-3xl text-red-400"),{fontFamily:'Nunito_600SemiBold'}]}>Inserisci password</Text>
                <TextInput 
                    style={[tw("text-center text-lg pb-2 w-44 border-b-2"),{fontFamily:'Nunito_600SemiBold'}]} 
                    placeholder="password"
                    value={password}
                    textContentType={"password"}
                    onChangeText={text=>setPassword(text)}
                    autoCapitalize="none"
                    />
            </View>
            <TouchableOpacity onPress={login} style={tw("w-32 p-3 rounded-xl bg-yellow-300 items-center mt-16 w-56")}>
                    <Text style={tw("text-center text-white text-xl")}>Login</Text>
            </TouchableOpacity>
            {wallet ? (
                <>
                <TextInput 
                style={[tw("text-center text-lg pb-2 w-44 border-b-2"),{fontFamily:'Nunito_600SemiBold'}]} 
                placeholder="your private key"
                value={privKey}
                textContentType={"password"}
                onChangeText={text=>setPrivKey(text)}
                />
                 <TouchableOpacity onPress={restoreWllt} style={tw("w-32 p-3 rounded-xl bg-yellow-300 items-center mt-16 w-56")}>
                     <Text style={tw("text-center text-white text-xl")}>Replace exsisting wallet with imported wallet</Text>
                </TouchableOpacity>
                </>

            ):(
                <>
                <TouchableOpacity onPress={crtW} style={tw("w-32 p-3 rounded-xl bg-yellow-300 items-center mt-16 w-56")}>
                        <Text style={tw("text-center text-white text-xl")}>Create wallet</Text>
                </TouchableOpacity>
                <Text style={[tw("text-center p-4 text-3xl text-red-400"),{fontFamily:'Nunito_600SemiBold'}]}>OR</Text>
                <View style={tw("mt-3 flex items-center")}>
                    <TextInput 
                    style={[tw("text-center text-lg pb-2 w-44 border-b-2"),{fontFamily:'Nunito_600SemiBold'}]} 
                    placeholder="your private key"
                    value={privKey}
                    textContentType={"password"}
                    onChangeText={text=>setPrivKey(text)}
                    />
                    <TouchableOpacity onPress={restoreWllt} style={tw("w-32 p-3 rounded-xl bg-yellow-300 items-center mt-16 w-56")}>
                        <Text style={tw("text-center text-white text-xl")}>Replace exsisting wallet</Text>
                    </TouchableOpacity>
                </View>


                </>

            )}
            <TouchableOpacity  style={tw("w-32 p-3 rounded-xl  items-center mt-16 w-56")}>
                    <Text style={tw("text-center text-green-400 text-xl border-b-2 border-green-400 ")}>reset password</Text>
            </TouchableOpacity>
        </View>
        
    </View>
  )
}

export default LoginForm