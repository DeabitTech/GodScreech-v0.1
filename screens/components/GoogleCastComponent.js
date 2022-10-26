import { View, Text } from 'react-native'
import React from 'react'
import {CastButton, useCastState, useRemoteMediaClient} from 'react-native-google-cast'
const GoogleCastComponent = ({clip}) => {
  console.log('arriva ', clip)
    const client = useRemoteMediaClient();
    const status = useCastState();
    console.log(status)
    if(client && clip){
      console.log('poi entra qui??')
        client.loadMedia({
            mediaInfo: {
                contentUrl:'https://commondatastorage.googleapis.com/gtv-videos-bucket/CastVideos/mp4/BigBuckBunny.mp4',
                contentType: 'video/mp4',
            },
        }).catch((e)=>console.log('cazzo e ', e))
    }
  return (
    <View>
      <CastButton style={{ width: 24, height: 24, tintColor: 'green' }}/>
    </View>
  )
}

export default GoogleCastComponent