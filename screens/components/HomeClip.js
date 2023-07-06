import { View, Text,TouchableOpacity,Image,Platform } from 'react-native';
import React,{useEffect, useRef,useState} from 'react';
import {Video} from 'expo-av';
import tw from 'tailwind-rn'
import { useNavigation } from '@react-navigation/core'
import ClipControls from './ClipControls';
import {AntDesign, Entypo, Ionicons} from '@expo/vector-icons'
import useVideoSelected from '../../hooks/useVideoSelected';
import { useGetVaultsData } from '../../features/redux/vault/hooks';
const HomeClip = ({video,authorName,authorPhoto,style,swipeRef,authorId,allContents}) => {
    const {getVideoSelected} = useVideoSelected()
    const {vaults, getVaultsData, getVaultsDataPending,getVaultsDataDone } = useGetVaultsData();
    const navigation = useNavigation();  
    const playbackInstance = useRef(null)
    const [playbackInstanceInfo,setPlaybackInstanceInfo] = useState({
        position: 0,
        duration: 0,
        state: 'Buffering'
    })
    const [status,setStatus] = useState()

    useEffect(()=>{
        const loadVideo = async () => {
            await playbackInstance.current.loadAsync(
              { uri: video, overrideFileExtensionAndroid: ".mp4" },
              { shouldPlay: false }
            );
        };
        loadVideo();
        getVideoSelected(video)
      
       // console.log('sono in home clip',v)
        getVaultsData({undefined, vaults })
    },[video])

    const updatePlaybackCallback = async (status) => {
       
        setStatus(status)
        if(status.isLoaded){
            setPlaybackInstanceInfo({
                ...playbackInstanceInfo,
                position:status.positionMillis,
                duration: status.durationMillis || 0,
                state: status.didJustFinish ? 'Ended' :status.isBuffering ? 'Buffering': status.shouldPlay ? 'Playing' : 'Paused'
            })
            if(status.positionMillis > 14500){
                await playbackInstance.current.setStatusAsync({shouldPlay:false})
                setPlaybackInstanceInfo({
                    ...playbackInstanceInfo,
                    state:'Ended'
                })
            }
        }
        else if (!status.isLoaded && status.error){
            console.warn(status.error)
        }
    }

    const togglePlay = async () => {
        const shouldPlay = playbackInstanceInfo.state !== 'Playing';
        if (playbackInstance.current !== null) {
            await playbackInstance.current.setStatusAsync({
            shouldPlay,
            ...(playbackInstanceInfo.state === 'Ended' && { positionMillis: 0 }),
            })
            
            setPlaybackInstanceInfo({
                ...playbackInstanceInfo,
                state:
                playbackInstanceInfo.state === 'Playing'
                ? 'Paused'
                : 'Playing',
                })
        }
    }

    const goToArtistContent = ()=>{
        navigation.navigate("ArtistContents",
            {   
                artistName:authorName,
                artistPhoto:authorPhoto,
                artistId:authorId,

            })
    }
        
    
    

  return (
        <View style={[tw(`relative bg-white ${Platform.OS==='android'? 'h-full':'h-5/6'}`),style]}>
            <Video 
                
                ref={playbackInstance}
                source={{uri:video, overrideFileExtensionAndroid:".mp4"}}  
                onPlaybackStatusUpdate={updatePlaybackCallback}
                resizeMode="cover"
                volume={1.0} 
                style={[tw("w-full h-full"),{borderRadius:30}]}/>
        
            <View style={tw("absolute w-full h-20 rounded-xl px-4 py-3 flex-row")}>
                <TouchableOpacity onPress={goToArtistContent}>
                    <Image style={tw("w-10 h-10  rounded-full")} source={{uri:authorPhoto}}/>
                </TouchableOpacity>
                <Text style={[tw("text-white text-center top-2 left-2"),{fontFamily:'Nunito_600SemiBold'}]}>{authorName}</Text>
                
            </View>
            <View style={tw("absolute top-60 left-24")}>
                <ClipControls 
                    state={playbackInstanceInfo.state}
                    playbackInstance={playbackInstance.current}
                    playbackInstanceInfo={playbackInstanceInfo}
                    setPlaybackInstanceInfo={setPlaybackInstanceInfo}
                    togglePlay={togglePlay}
                    isHome={true}
                />                    
            </View>
            <View style={tw("absolute w-full bottom-4 flex-row justify-evenly ")}>
              <TouchableOpacity  style={tw("items-center justify-center rounded-full w-16 h-16 border-2 border-red-200")}
              onPress={()=>swipeRef.current.swipeLeft()}>
                <Entypo name="cross" size={24} color="red"/>
              </TouchableOpacity>
              <TouchableOpacity style={tw("items-center justify-center rounded-full w-16 h-16 border-2 border-green-200")}
              onPress={()=>swipeRef.current.swipeRight()}>
                <AntDesign name="heart" size={24} color="green"/>
              </TouchableOpacity>
            </View>    
        </View>
  );
};

export default HomeClip;
