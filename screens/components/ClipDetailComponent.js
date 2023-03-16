import { View, Text,StyleSheet } from 'react-native'
import React,{useRef,useState} from 'react'
import {Video} from 'expo-av'
import tw from 'tailwind-rn'
import ClipControls from './ClipControls'

const ClipDetailComponent = ({clip}) => {
    //console.log('ma insomma ', clip)
    const playbackInstance = useRef(null)
    const [playbackInstanceInfo,setPlaybackInstanceInfo] = useState({
        position: 0,
        duration: 0,
        state: 'Buffering'
    })
   
    const updatePlaybackCallback = async (status) => {
     
        if(status.isLoaded){
            setPlaybackInstanceInfo(_oldPlaybackInstanceInfo => ({
                ..._oldPlaybackInstanceInfo,
                position:status.positionMillis,
                duration: status.durationMillis || 0,
                state: status.didJustFinish ? 'Ended' :status.isBuffering ? 'Buffering': status.shouldPlay ? 'Playing' : 'Paused'
            }))
            if(status.positionMillis > 14500){
                await playbackInstance.current.setStatusAsync({shouldPlay:false})
                setPlaybackInstanceInfo(_oldPlaybackInstanceInfo => ({
                    ..._oldPlaybackInstanceInfo,
                    state:'Ended'
                }))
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


  return (
    <View style={[tw("relative bg-white")]}>
        <View style={[tw(" bg-white h-full mx-8 my-8"),styles.cardShadow,{borderRadius:30,height:550}]}>
           
            {clip &&
                <Video 
                ref={playbackInstance}
                source={{uri:clip , overrideFileExtensionAndroid:".mp4"}} 
                onPlaybackStatusUpdate={updatePlaybackCallback}
                shouldPlay={false}
                resizeMode="cover"
                style={[tw("w-full h-full"),{borderRadius:30}]}/>
            }

            <View style={tw("absolute top-48 left-24")}>
                    <ClipControls 
                        state={playbackInstanceInfo.state}
                        playbackInstance={playbackInstance.current}
                        playbackInstanceInfo={playbackInstanceInfo}
                        setPlaybackInstanceInfo={setPlaybackInstanceInfo}
                        togglePlay={togglePlay}
                        isHome={false}
                        />                    
            </View>
     
        </View>
      
    </View>
  )
}


export default ClipDetailComponent


const styles = StyleSheet.create({
 
    cardShadow:{
      shadowColor: "#000",
      shadowOffset:{
        width: 0,
        height: 1,
      },
      shadowOpacity:0.2,
      shadowRadius:1.41,
      elevation: 2,
    },
  
  });