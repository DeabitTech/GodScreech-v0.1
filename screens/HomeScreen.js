import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Text,SafeAreaView, View, TouchableOpacity, Image,StyleSheet } from 'react-native'
import { collection, doc, getDoc, onSnapshot, serverTimestamp, setDoc } from '@firebase/firestore';
import { db } from '../firebase';
import generateId from '../lib/generateIdSubscription'
import {Ionicons} from '@expo/vector-icons'
import tw from 'tailwind-rn'
import Swiper from 'react-native-deck-swiper'
import { useNavigation } from '@react-navigation/core'
import { useAuth } from '../hooks/useAuth';
import { useCorrectHeight } from '../hooks/useCorrectHeader';
import ModalPayment from './components/ModalPayment'
import { useWallet } from '../hooks/useWallet';
import HomeClip from './components/HomeClip';




const HomeScreen = () => {
    const [isArtist,setIsArtist] = useState(false)
    const [isVisible,setIsVisible] = useState(false)
    const [payed,setPayed] = useState(false)
    const [cardIndex,setCardIndex] = useState()
    const [contents,setContents] = useState([])
    const [loggedInProfile,setLoggedInProfile] = useState({})
    const navigation = useNavigation();
    const {logout,user} = useAuth()
    const {wallet} = useWallet()
    const {height} = useCorrectHeight()
    const swipeRef = useRef(null)
  console.log(user)
    useLayoutEffect(()=>{
     
        onSnapshot(doc(db,"users",user.uid),snapshotUser=>{
          if(snapshotUser.exists() && !wallet){
            navigation.navigate("Register",{userFinded:snapshotUser.exists(),artistFinded:false,wallet:wallet})
            return;
          }
          else if(!snapshotUser.exists()){
            onSnapshot(doc(db,"artist",user.uid),snapshotArtist=>{
              setIsArtist(!isArtist)
              if(!snapshotArtist.exists()){
                
                navigation.navigate("Register",{userFinded:snapshotUser.exists(),artistFinded:snapshotArtist.exists(),wallet:wallet})
              }
              else if(snapshotArtist.exists() && !wallet){
             
                navigation.navigate("Register",{userFinded:snapshotUser.exists(),artistFinded:snapshotArtist.exists(),wallet:wallet})
              }
            })
          }
        })

      
    },[])
    
    useEffect(()=>{
      let contentList;
      let usrType = isArtist ? "artist":"users";
      const setLogged = async () => {setLoggedInProfile(await (await getDoc(doc(db,usrType,user.uid))).data()); console.log('vediamo sto logged in ', await (await getDoc(doc(db,usrType,user.uid))).data())} 
      
      const fetchContents = async () =>{
        contentList = onSnapshot(collection(db,"contents"),snapshot=>{
          
         setContents(
           snapshot.docs
            .filter(doc=>doc.data().authorId !== user.uid)
            .map(doc=>({
              id:doc.id,
              ...doc.data()
            })) 
         )

      })
    }
    

      fetchContents();
      setLogged()
      return contentList;

      
    },[isArtist])
   
   
    const swipeRight = async (cardInd) => {
      if(!contents[cardInd]) return;
      setIsVisible(!isVisible)
      setCardIndex(cardInd)
      
    }

    const buyClip = async () => {
        const contentSwiped = contents[cardIndex]
        let typeUser = isArtist?"artist":"users"
      console.log(typeUser)
        //acquisto singolo content
        setDoc(doc(db,typeUser,user.uid,"gody",contentSwiped.id),contentSwiped)
        const artistSelected = await (await getDoc(doc(db,"artist",contentSwiped.authorId))).data()
        //acquisto subscription
        console.log("vediamo artistSele ", artistSelected,loggedInProfile,user.uid)
        setDoc(doc(db,"subscriptions",generateId(user.uid,contentSwiped.authorId)),{
          users: {
            [user.uid]:loggedInProfile,
            [contentSwiped.authorId]:artistSelected
          },
          usersInSubscription:[user.uid,contentSwiped.authorId],
          timestamp:serverTimestamp()
        }).catch(err=>{console.log("vediamo ",err)})
        navigation.navigate("Subscribed",{loggedInProfile,artistSelected})
     
    }
    
    const swipeLeft = (cardIndex) => {
      if(!contents[cardIndex]) return;
      const contentSwiped = contents[cardIndex]
      let typeUser = isArtist?"artist":"users"
      setDoc(doc(db,typeUser,user.uid,"bady",contentSwiped.id),contentSwiped)
    }

    
   
   
    return (
        <SafeAreaView style={[tw("flex-1"),{paddingTop:height}]}>

            <View style={tw("flex-row justify-between items-center px-5")}>
                <TouchableOpacity onPress={()=>navigation.navigate("Profile")}>
                    <Image style={tw("w-10 h-10 rounded-full")} source={{uri:user?.photoURL}}/>
                </TouchableOpacity>
                <TouchableOpacity onPress={()=>setIsVisible(!isVisible)} style={tw("flex-row items-center")}>
                  <Text style={[tw("text-3xl text-green-500"),{fontFamily:'Nunito_600SemiBold'}]}>God</Text>
                  <Text style={[tw("text-3xl text-yellow-300"),{fontFamily:'Nunito_600SemiBold'}]}>Screech</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={()=>navigation.navigate("Chat")}>
                    <Ionicons name="chatbox" size={30} color="#48bb78"/>
                </TouchableOpacity>
            </View>

            <View style={tw('flex-1 -mt-6')}>
            <Swiper cards={contents}
                ref={swipeRef}
                containerStyle={{backgroundColor:"transparent" }}
                cardIndex={0}
                animateCardOpacity
                verticalSwipe={false}
                onSwipedRight={(cardIndex)=>swipeRight(cardIndex)}
                onSwipedLeft={(cardIndex)=>swipeLeft(cardIndex)}
                overlayLabels={
                  {
                    left:{
                      title:"BADY",
                      style:{
                        label:{
                          zIndex:999999,
                          textAlign:"right",
                          color:"red"
                        }
                      }
                    },
                    right:{
                      title:"GODY",
                      style:{
                        label:{
                          zIndex:99999,
                          color:"green"
                        }
                      }
                    }

                  }
                }
                renderCard={card=> card ?(
                  <HomeClip key={card?.id} allContents={contents} video={card?.video} authorId={card?.authorId} authorName={card?.authorName} authorPhoto={card?.authorPhoto} style={styles.cardShadow} swipeRef={swipeRef}/>
                    
                ):(
                  <View style={[tw("relative bg-white h-full"),styles.cardShadow]}>
                    <Image
                      style={tw(" flex-1 w-full h-full self-center my-8")}
                      source={{uri:"https://links.papareact.com/6gb"}}
                    />
                  </View>
                )
                }
                
                />
            </View>
            
           <ModalPayment buyClip={buyClip} isVisible={isVisible} setIsVisible={setIsVisible} setPayed={setPayed} amount="0.2"/>
          
        </SafeAreaView>
    )
}

export default HomeScreen

const styles = StyleSheet.create({
 
  cardShadow:{
    borderRadius:30,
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
