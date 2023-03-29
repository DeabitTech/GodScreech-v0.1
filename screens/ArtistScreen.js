import React,{useLayoutEffect,useState,useRef, useEffect} from 'react'
import { useNavigation, useRoute } from '@react-navigation/core';
import { View, Text,SafeAreaView,TouchableOpacity,Image, StatusBar } from 'react-native'
import tw from 'tailwind-rn'
import { useCorrectHeight } from '../hooks/useCorrectHeader';
import HeaderArtist from './components/HeaderArtist';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import ArtistClips from './components/ArtistClips';
import ArtistSubscription from './components/ArtistSubscription';
import ReusableBottomSheet from './components/ReusableBottomSheet';
import ArtistPoolPreview from './components/ArtistPoolPreview';
import useDataStorage from '../hooks/useDataStorage';
import { useAuth } from '../hooks/useAuth';
import { cms } from '../cms';
import { useGetVaultsData } from '../features/redux/vault/getVaultsData';
import { useGetBalances } from '../features/redux/vault/getBalances';
import {useSetArtistAMMConfig} from '../features/redux/home/hooks'
import { useWallet } from '../hooks/useWallet';
import { useChatContext } from '../hooks/useChatContext';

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
    const {artistScreen} = cms;
    const {user} = useAuth()
    const {height} = useCorrectHeight()
    const {params} = useRoute()
    const {artistName,artistPhoto,artistId} = params
    const sheetRef = useRef(null)
    const [isOpen,setIsOpen] = useState(false)
    const snapPoints = ["75%","90%"]
    const isLoggedUser = user.id === artistId ? true : false;
    const {fetchContentsByArtist,filteredContents,fetchSubscribers,isSubscribed,followers,fetchFollowers} = useDataStorage();
    const {vaults,getVaultsData} = useGetVaultsData();
    const {tokens} = useGetBalances();
    const {getArtistAMMConfig} = useSetArtistAMMConfig();
    const {wallet} = useWallet()
    const [artistTokenAddress, setArtistTokenAddress]=useState();
    const [artistPair, setArtistPair]=useState();
    const {goToChatRoom} = useChatContext();
    const navigation = useNavigation();
    useLayoutEffect(()=>{   
        getVaultsData({undefined, vaults })
        fetchContentsByArtist(artistId);
        isLoggedUser? fetchSubscribers(user.id) :fetchSubscribers(user.id,artistId); 
        fetchFollowers(artistId)  
        getArtistAMMConfig(null,wallet.address)
        .then(data=>{
            //console.log("ma quaaa ", data)
            setArtistTokenAddress(data.artistToken)
            setArtistPair(data.pair)
        })
       
    
    },[artistName,artistPhoto])
    const vault = vaults.find(vault=>vault.id===artistId);
    //console.log("ma stu artist id ",  artistTokenAddress, artistId, vault.tvl, vault.earnContractAddress)
    const goToChat = async () => {
        await goToChatRoom({id:artistId,displayName:artistName,photoURL:artistPhoto},navigation)
    }
    
    
    return (
        <SafeAreaView style={[tw("flex-1"),{paddingTop:height-height+10}]}>
            <StatusBar barStyle="dark-content" backgroundColor="#f1f1ef" />
            <HeaderArtist title={artistName}/>
            <View style={tw("flex-row justify-between items-center px-14 mb-1")}>
                <TouchableOpacity>
                    <Image style={tw("w-20 h-20 rounded-full")} source={{uri:artistPhoto}}/>   
                </TouchableOpacity>
                <View style={tw("flex-row justify-between")}>
                    <TouchableOpacity style={tw("flex-col mr-5")}>
                        <Text style={[tw("text-lg pl-2"),{fontFamily:'Nunito_600SemiBold'}]}>{artistScreen?.titleContents}</Text>
                        <Text style={[tw("text-xl text-center pl-2"),{fontFamily:'Nunito_700Bold'}]}>{`${filteredContents?.length}`}</Text> 
                    </TouchableOpacity>
                    <TouchableOpacity style={tw("flex-col")}>
                        <Text style={[tw("text-lg pl-2"),{fontFamily:'Nunito_600SemiBold'}]}>{artistScreen?.titleFollower}</Text>
                        <Text style={[tw("text-xl text-center pl-2"),{fontFamily:'Nunito_700Bold'}]}>{followers}</Text> 
                    </TouchableOpacity>

                </View>
            </View>
            <View style={tw("flex-row items-center justify-between px-3   mb-5")}>
                {isSubscribed && 
                <TouchableOpacity style={tw("w-44 p-3 rounded-xl bg-yellow-300 items-center mt-5")} onPress={goToChat}>
                    <Text style={tw("text-center text-white text-xl")}>{artistScreen?.chatNow}</Text>
                </TouchableOpacity>
                }
                {
                !isLoggedUser ?
                <TouchableOpacity style={tw("w-44 p-3 rounded-xl bg-green-400 items-center mt-5")} onPress={()=>{sheetRef.current?.snapToIndex(0), setIsOpen(true)}}>
                    <Text style={tw("text-center text-white text-xl")}>{isSubscribed?artistScreen?.yourSub:artistScreen?.subNow}</Text>
                </TouchableOpacity>
                :
                <TouchableOpacity style={tw("w-44 p-3 rounded-xl bg-green-400 items-center mt-5")} onPress={()=>{sheetRef.current?.snapToIndex(0), setIsOpen(true)}}>
                    <Text style={tw("text-center text-white text-xl")}>{artistScreen?.yourPool}</Text>
                </TouchableOpacity>
                }
            </View>
            
            <ArtistClips clips={filteredContents} height={height} isSubscribed={isSubscribed} isLoggedUser={isLoggedUser}/>
            <ReusableBottomSheet
                 sheetRef={sheetRef}
                 snapPoints={snapPoints}
                 isOpen={isOpen}
                 setIsOpen={setIsOpen}   
            >
                <ArtistPoolPreview isLoggedUser={isLoggedUser} artistPhoto={artistPhoto} vault={vault} tokens={tokens} artistName={artistName} artistPoolPreviewLabels={artistScreen?.artistPoolPreviewLabels} artistTokenAddress={artistTokenAddress} artistPair={artistPair}/>
            </ReusableBottomSheet>
        </SafeAreaView> 
    )
}

export default ArtistScreen
