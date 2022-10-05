import React,{useEffect,useState} from 'react'
import { useRoute } from '@react-navigation/core';
import { View, Text,SafeAreaView,TouchableOpacity,Image } from 'react-native'
import tw from 'tailwind-rn'
import { useCorrectHeight } from '../hooks/useCorrectHeader';
import HeaderArtist from './components/HeaderArtist';
import { collection, onSnapshot} from '@firebase/firestore';
import { db } from '../firebase';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import ArtistClips from './components/ArtistClips';
import ArtistSubscription from './components/ArtistSubscription';

const Tab = createMaterialTopTabNavigator();
const Tabs = () => {
    return (
      <Tab.Navigator screenOptions={{tabBarLabelStyle: { fontSize: 16,fontFamily:'Nunito_600SemiBold' },}}>
        <Tab.Screen name="clips" component={ArtistClips}/>
        <Tab.Screen name="subscription" component={ArtistSubscription}/>
      </Tab.Navigator>
    );
  }



const ArtistScreen = () => {
    const {height} = useCorrectHeight()
    const {params} = useRoute()
    const {artistName,artistPhoto,artistId,artistContents} = params


    

    
    
    return (
        <SafeAreaView style={[tw("flex-1"),{paddingTop:height}]}>
            <HeaderArtist title={artistName}/>
            <View style={tw("flex-row justify-between items-center px-14 mb-5")}>
                <TouchableOpacity>
                    <Image style={tw("w-20 h-20 rounded-full")} source={{uri:artistPhoto}}/>   
                </TouchableOpacity>
                <View style={tw("flex-row justify-between")}>
                    <TouchableOpacity style={tw("flex-col mr-5")}>
                        <Text style={[tw("text-lg pl-2"),{fontFamily:'Nunito_600SemiBold'}]}>Contents</Text>
                        <Text style={[tw("text-xl text-center pl-2"),{fontFamily:'Nunito_700Bold'}]}>231</Text> 
                    </TouchableOpacity>
                    <TouchableOpacity style={tw("flex-col")}>
                        <Text style={[tw("text-lg pl-2"),{fontFamily:'Nunito_600SemiBold'}]}>Follower</Text>
                        <Text style={[tw("text-xl text-center pl-2"),{fontFamily:'Nunito_700Bold'}]}>431K</Text> 
                    </TouchableOpacity>

                </View>
            </View>
            
            <ArtistClips clips={artistContents}/>
             
        </SafeAreaView> 
    )
}

export default ArtistScreen
