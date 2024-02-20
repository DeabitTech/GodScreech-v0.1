LogBox.ignoreAllLogs()
import React,{useLayoutEffect} from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { LogBox, StyleSheet,KeyboardAvoidingView, View,Text} from 'react-native';
// import StackNavigator from './StackNavigator';
import { AuthProvider } from './hooks/useAuth';
import { WalletProvider } from './hooks/useWallet';
import { HeightProvider } from './hooks/useCorrectHeader';
// import { useFonts,Nunito_600SemiBold,Nunito_200ExtraLight,Nunito_700Bold } from '@expo-google-fonts/nunito';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import { VideoForCastProvider } from './hooks/useVideoSelected';
import ProofScreen from './screens/ProofScreen';
import LoginForm from './screens/components/LoginForm';
import LoginScreen from './screens/LoginScreen';
//import {Provider} from 'react-redux';
//import store from './features/redux/store';
//import { getInitialVaultState } from './features/redux/vault/getInitialVaultState';


export default function App() {
  // let [fontLoaded] = useFonts({
  //   Nunito_600SemiBold,
  //   Nunito_200ExtraLight,
  //   Nunito_700Bold
  // })
  
  //store.dispatch(getInitialVaultState);



  // return fontLoaded  && (
  //   <Provider store={store}>
  //     <NavigationContainer>

  //       <HeightProvider>
  //       <WalletProvider>
  //       <AuthProvider> 
  //         <VideoForCastProvider>
  //           <GestureHandlerRootView style={{flex:1}}>
  //               <StackNavigator /> 
  //           </GestureHandlerRootView>
  //         </VideoForCastProvider>
  //       </AuthProvider>
  //       </WalletProvider>
  //       </HeightProvider>
  //     </NavigationContainer>
  //   </Provider>
  
  // );

  return (
    
      <NavigationContainer>
           <HeightProvider>
           <WalletProvider>
           <AuthProvider>
            <VideoForCastProvider>
            <GestureHandlerRootView style={{flex:1}}>
              <LoginScreen/>
            </GestureHandlerRootView>
            </VideoForCastProvider>
           </AuthProvider>
            </WalletProvider> 
         
           </HeightProvider>
       
      </NavigationContainer>
  
  
  );
}





