import React from 'react'
import { View, SafeAreaView, StatusBar,TouchableOpacity,Text  } from 'react-native'
import { useCorrectHeight } from '../hooks/useCorrectHeader';
import TokenSendTab from './components/TokenSendTab';
import NativeSendTab from './components/NativeSendTab';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import tw from 'tailwind-rn';
import HeaderWallet from './components/HeaderWallet';
import { useWallet } from '../hooks/useWallet';
import * as Clipboard from 'expo-clipboard';
const Tab = createMaterialTopTabNavigator();
const Tabs = () => {
    return (
      <Tab.Navigator screenOptions={{tabBarLabelStyle: { fontSize: 16,fontFamily:'Nunito_600SemiBold' },}}>
        <Tab.Screen name="gos" component={TokenSendTab}/>
        <Tab.Screen name="bnb" component={NativeSendTab}/>
      </Tab.Navigator>
    );
  }
const WalletScreen = () => {
    const {height} = useCorrectHeight()
    const {getYourPrivKey} =  useWallet();

    const copyToClipboard = async () => {
      let text = await getYourPrivKey();
      text = String(text).replace(/"/g,'');
      await Clipboard.setStringAsync(text);
      
    };

    return (
        <SafeAreaView style={[tw("flex-1 "),{paddingTop:height-height+10}]}>
            <StatusBar barStyle="dark-content" backgroundColor="#f1f1ef" />
            <HeaderWallet title="Wallet"/>
            <Tabs/>
            <View style={tw("flex items-center")}>
              <TouchableOpacity onPress={copyToClipboard} style={tw("w-4/5 p-3 rounded-xl bg-green-400 items-center my-8")}>
                      <Text style={tw("text-center text-white text-xl")}>Get your private key</Text>
              </TouchableOpacity>
            </View>
        </SafeAreaView>
    )
}

export default WalletScreen
