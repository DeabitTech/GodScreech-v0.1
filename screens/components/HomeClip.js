import { View, Text,TouchableOpacity,Image } from 'react-native';
import React,{useRef,useState} from 'react';
import {Video} from 'expo-av';
import tw from 'tailwind-rn'
import { useNavigation } from '@react-navigation/core'
import ClipControls from './ClipControls';
import {AntDesign, Entypo, Ionicons} from '@expo/vector-icons'
const HomeClip = ({video,authorName,authorPhoto,style,swipeRef,authorId,allContents}) => {
    const navigation = useNavigation();  
    const playbackInstance = useRef(null)
    const [playbackInstanceInfo,setPlaybackInstanceInfo] = useState({
        position: 0,
        duration: 0,
        state: 'Buffering'
    })

    const updatePlaybackCallback = async (status) => {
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
        <View style={[tw("relative bg-white h-full"),style]}>
            <Video 
                
                ref={playbackInstance}
                source={{uri:"https://firebasestorage.googleapis.com/v0/b/godscreech-d699f.appspot.com/o/clips%2F0QTKDsvy2CQziWotlFEg74vwv5B2%2Fl9h224f1cpl22mjx81w%2Fclip?alt=media&token=7ec09c96-6576-4812-b5fb-f032c0cac159", overrideFileExtensionAndroid:".mp4"}}  
                onPlaybackStatusUpdate={updatePlaybackCallback   }
                resizeMode="cover"
                volume={5.0} 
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
              <TouchableOpacity  style={tw("items-center justify-center rounded-full w-16 h-16 bg-red-200")}
              onPress={()=>swipeRef.current.swipeLeft()}>
                <Entypo name="cross" size={24} color="red"/>
              </TouchableOpacity>
              <TouchableOpacity style={tw("items-center justify-center rounded-full w-16 h-16 bg-green-200")}
              onPress={()=>swipeRef.current.swipeRight()}>
                <AntDesign name="heart" size={24} color="green"/>
              </TouchableOpacity>
            </View>    
        </View>
  );
};

export default HomeClip;
