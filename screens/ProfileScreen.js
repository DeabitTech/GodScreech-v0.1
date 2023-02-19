import React from 'react'
import tw from 'tailwind-rn'
import { View, Text,SafeAreaView,Image,TouchableOpacity,StatusBar } from 'react-native'

import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import * as Clipboard from 'expo-clipboard';
import { useCorrectHeight } from '../hooks/useCorrectHeader';
import { useWallet } from '../hooks/useWallet';
import { useAuth } from '../hooks/useAuth';
import { useNavigation } from '@react-navigation/core'

import HeaderProfile from './components/HeaderProfile';
import TokenSendTab from './components/TokenSendTab';
import NativeSendTab from './components/NativeSendTab';
import ProfileMenu from './components/ProfileMenu';

const Tab = createMaterialTopTabNavigator();




const Tabs = () => {
    return (
      <Tab.Navigator screenOptions={{tabBarLabelStyle: { fontSize: 16,fontFamily:'Nunito_600SemiBold' },}}>
        <Tab.Screen name="gos" component={TokenSendTab}/>
        <Tab.Screen name="bnb" component={NativeSendTab}/>
      </Tab.Navigator>
    );
  }


const ProfileScreen = () => {
    const navigation = useNavigation()
    const {height} = useCorrectHeight()
    const {user,logout} = useAuth()
    const {wallet} = useWallet()

    const goToUploadClipScreen = () => {
        navigation.navigate("UploadClip")
    }

    const goToYourWallet = () => {
        navigation.navigate("Wallet")
    }

    const goToYourPage = () => {
        navigation.navigate("ArtistContents",{artistName:user?.displayName, artistPhoto:user?.photoURL,artistId:user?.id})
    }

    const goToYourSubscribedList = () => {
        navigation.navigate("SubscribedList")
    }

    const goToConfigvault = () => {
        navigation.navigate("ArtistVaultConfig",{artistAddress:wallet.address,artistId:user?.id});
    }

    const getShrunkWalletAddress = (addr) => {
        return (addr && `${addr.substring(0,7)}...${addr.substring(addr.length-15)}`)
    }

    const copyToClipboard = async () => {
        await Clipboard.setStringAsync(wallet.address);
        
    };


    
    return (
        <SafeAreaView style={[tw("flex-1 "),{paddingTop:height-height+10}]}>
            <StatusBar barStyle="dark-content" backgroundColor="#f1f1ef" />
            <HeaderProfile title="Profile" logout={logout}/>
            <View style={tw("flex-row justify-between items-center px-14")}>
                <TouchableOpacity onPress={logout}>
                    <Image style={tw("w-20 h-20 rounded-full")} source={{uri:user?.photoURL}}/>   
                </TouchableOpacity>
                <Text style={[tw("text-2xl pl-2"),{fontFamily:'Nunito_600SemiBold'}]}>{user?.displayName}</Text>
            </View>
            <TouchableOpacity style={tw("items-center mb-10")} onPress={copyToClipboard}>
                <Text selectable={true} style={[tw("text-xl font-bold pl-2 w-72 mt-5"),{fontFamily:'Nunito_600SemiBold'}]} numberOfLines={1}>{getShrunkWalletAddress(wallet?.address)}</Text>
            </TouchableOpacity>
            <ProfileMenu goToYourPage={goToYourPage} goToYourWallet={goToYourWallet} goToUploadClipScreen={goToUploadClipScreen} goToYourSubscribedList={goToYourSubscribedList} goToConfigvault={goToConfigvault} isArtist={user?.isArtist}/>
        </SafeAreaView>
    )
}

export default ProfileScreen
