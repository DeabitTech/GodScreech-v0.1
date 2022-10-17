import React from 'react';
import { View, StyleSheet, TouchableOpacity, ActivityIndicator ,Text} from 'react-native';
import FontAwesome from "react-native-vector-icons/FontAwesome";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { Entypo } from '@expo/vector-icons';

const ClipControls = ({
    state,
    togglePlay,
    playbackInstanceInfo,
    setPlaybackInstanceInfo,
    playbackInstance,
    isHome
    }) => {

    function renderIcon() {
        if(state === 'Buffering') {
            return <ActivityIndicator size={30} color="white"/>;
        } else if(state === 'Playing') {
            return <FontAwesome name="pause" size={28} color="#fff"/>;
        } else if(state === 'Paused') {
            return <FontAwesome name="play" size={30} color="#fff"/>;
        }  else if(state === 'Ended') {
            return <MaterialIcons name="replay" size={30} color="#fff"/>;
        }
    }
    return (
        <View style={styles.container}>
            <View tint="dark" intensity={42} style={styles.innerContainer}>
                
                <TouchableOpacity style={styles.iconWrapper} onPress={state === 'Buffering' ? null : togglePlay}>
                    {renderIcon()}
                </TouchableOpacity>
                <TouchableOpacity style={isHome ? styles.fullScreenHome : styles.fullScreenDetail} onPress={()=>playbackInstance.presentFullscreenPlayer()}>
                    <Entypo name="resize-full-screen" size={28} color="white"/>
                </TouchableOpacity>
               
              
        </View>
    </View>
)}

export default ClipControls;

const styles = StyleSheet.create({
    container: {
    flex: 1,
    flexDirection:'row',
    paddingHorizontal:20
    },
    innerContainer: {
    flexDirection:'row',
    alignItems:'center',
    borderRadius:50,
    paddingHorizontal:12,
    paddingRight:20,
    width:'100%',
    height:'100%'
    },
    iconWrapper: {
    backgroundColor:'rgba(0, 0, 0, 0.3)',
    justifyContent:'center',
    alignItems:'center',
    height:80,
    width:80,
    borderRadius:50
    },
    slider: {
    flex: 1,
    marginHorizontal: 20
    },
    fullScreenHome:{
        backgroundColor:'rgba(0, 0, 0, 0.3)',
        borderRadius:50,
        height:50,
        width:50,
        justifyContent:'center',
        alignItems:'center',
        position:'relative',
        left:80,
        bottom:240
    },
    fullScreenDetail:{
        backgroundColor:'rgba(0, 0, 0, 0.3)',
        borderRadius:50,
        height:50,
        width:50,
        justifyContent:'center',
        alignItems:'center',
        position:'relative',
        left:60,
        bottom:195
    }
    });
    