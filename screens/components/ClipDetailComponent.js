import { View, Text,StyleSheet } from 'react-native'
import React,{useRef,useState, useEffect} from 'react'
import {Video} from 'expo-av'
import tw from 'tailwind-rn'
import ClipControls from './ClipControls'
import GoogleCastComponent from './GoogleCastComponent'

const ClipDetailComponent = ({clip}) => {
    //console.log('ma insomma ', clip)
    const playbackInstance = useRef(null)
    const [playbackInstanceInfo,setPlaybackInstanceInfo] = useState({
        position: 0,
        duration: 0,
        state: 'Buffering'
    })

    useEffect(() => {

      const loadVideo = async () => {
        if(!clip) return;
          await playbackInstance.current.loadAsync(
            { uri: clip, overrideFileExtensionAndroid: ".mp4" },
            { shouldPlay: false }
          );
      };
      loadVideo();
    }, [clip]);

    const updatePlaybackCallback = async (status) => {
        if(status.isLoaded){
            setPlaybackInstanceInfo(_oldPlaybackInstanceInfo => ({
                ..._oldPlaybackInstanceInfo,
                position:status.positionMillis,
                duration: status.durationMillis || 0,
                state: status.didJustFinish ? 'Ended' :status.isBuffering ? 'Buffering': status.shouldPlay ? 'Playing' : 'Paused'
            }))
            if(status.positionMillis > 14500){
                await playbackInstance.current.setStatusAsync({positionMillis: 0})
                setPlaybackInstanceInfo(_oldPlaybackInstanceInfo => ({
                    ..._oldPlaybackInstanceInfo,
                    state:'Ended'
                }))
            }
        }
        else if (!status.isLoaded && status.error){
            console.warn('eccolo  ', status.error)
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
        <View style={[tw(" bg-white h-full mx-8 my-8"),{borderRadius:30,height:550}]}>
           
            {clip &&
                <Video 
                ref={playbackInstance}
                onPlaybackStatusUpdate={updatePlaybackCallback}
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
                    <View style={tw('relative right-16 bottom-64 rounded-full w-14 h-14 bg-red-200 flex items-center justify-center')} >

                        <GoogleCastComponent clip={clip}/>                  
                    </View>
            </View>
     
        </View>
      
    </View>
  )
}

export default ClipDetailComponent
