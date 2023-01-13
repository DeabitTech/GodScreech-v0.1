import React from 'react'
import { View, SafeAreaView, StatusBar  } from 'react-native'
import { useCorrectHeight } from '../hooks/useCorrectHeader';
import TokenSendTab from './components/TokenSendTab';
import NativeSendTab from './components/NativeSendTab';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import tw from 'tailwind-rn';
import HeaderWallet from './components/HeaderWallet';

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

    return (
        <SafeAreaView style={[tw("flex-1 "),{paddingTop:height-height+10}]}>
            <StatusBar barStyle="dark-content" backgroundColor="#f1f1ef" />
            <HeaderWallet title="Wallet"/>
            <Tabs/>
        </SafeAreaView>
    )
}

export default WalletScreen
