import React, { useEffect, useLayoutEffect, useState } from 'react' 
import { View, Text,SafeAreaView,StatusBar,TextInput,ScrollView,TouchableOpacity,ActivityIndicator } from 'react-native'
import { useCorrectHeight } from '../hooks/useCorrectHeader';
import tw from 'tailwind-rn'
import { useSetArtistAMMConfig, useSetArtistStrategyConfig,useSetArtistVaultConfig } from '../features/redux/home/hooks';
import ArtistVaultConfigButton from './components/ArtistVaultConfigButton';
import HeaderProfile from './components/HeaderProfile';
import { useWallet } from '../hooks/useWallet';
import { useRoute } from '@react-navigation/core';
import { useConnectWallet } from '../features/redux/home/hooks';
import { Ionicons } from '@expo/vector-icons'; 
import useDataStorage from '../hooks/useDataStorage';
import { incriesePoolLiquidity } from '../lib/incriesePoolLiquidity';
import * as Clipboard from 'expo-clipboard';
const ArtistVaultConfigScreen = () => {
 
  const [mainChoice,setMainChoice] = useState()
  const [isAMMConfigNeeded,setIsAMMConfigNeeded] = useState(true)
  const [isVaultConfigNeeded,setIsVaultConfigNeeded] = useState(true)
  const [finishedConfig,setFinishedConfig] = useState(false)
  const [artistConfigAddresses,setArtistConfigAddresses] =  useState({tokenAddress:"",pairAddress:"",vaultAddress:"",strategyAddress:""})
  const [loading,setLoading] =  useState(true)
  const {web3} = useConnectWallet();
  const {params} =  useRoute();
  const {artistAddress,artistId} = params
  const [tokenName,setTokenName] =  useState("");
  const [tokenSymbol,setTokenSymbol] = useState("");
  const {height} = useCorrectHeight();
  const {setArtistAMMConfig,getArtistAMMConfig} = useSetArtistAMMConfig();
  const {setArtistStrategyConfig,getArtistVaultConfig} = useSetArtistStrategyConfig();
  const {setArtistVaultConfig} = useSetArtistVaultConfig();
  const {wallet} = useWallet();
  const {addNewVault, addNewArtistToken} = useDataStorage();
  const [vaultInterface,setVaultInterface] = useState({
    id: '',
    logo:"",
    name: '-BNB LP',
    token: '-BNB LP',
    tokenDescription: ' artist token by GodScreech platform',
    tokenAddress: '',
    tokenDecimals: 18,
    tokenDescriptionUrl: '#',
    earnedToken: '-BNB-LP',
    earnedTokenAddress: '',
    earnContractAddress: '',
    pricePerFullShare: 1,
    tvl: 0,
    oracle: 'lps',
    oracleId: '',
    oraclePrice: 0,
    depositsPaused: false,
    status: 'active',
    platform: 'GodScreech',
    assets: [, 'BNB'],
    isEnterprise:true,
    risks: [
      'LOW RISK',
      'AUDIT',
    ],
    stratType: 'StratLP',
    addLiquidityUrl:
      '',
    buyTokenUrl:
      '',
    strategyUrl: '',
    vaultUrl: '',
  })

  const [artistTokenInterface,setArtistTokenInterface] = useState({
    "name": "",
    "symbol": "",
    "address": "0x9E38D742f42eb2A3664F622bAEC6916624Fd070e",
    "chainId": 56,
    "website": "https://umstr.io/",
    "decimals": 18,
    "description": "it's a beautiful token"
  })

  
  useEffect(()=>{
      
      const makeMainChoice = async() => {
        if(artistAddress){
          const ammCouple = await getArtistAMMConfig(web3,artistAddress)
          .catch(err=>console.log(err))
          console.log("ehii amm conf ", ammCouple)
          
          
          const vaultCouple = await getArtistVaultConfig(web3,artistAddress)
          .catch(err=>console.log(err))
          
          
          if(ammCouple && vaultCouple && !vaultCouple?.vault.includes("0x00000")){
            setIsAMMConfigNeeded(false);
            setIsVaultConfigNeeded(false)
            let vaultInterfaceInternal = {
              ...vaultInterface,
              tokenAddress:ammCouple.pair,
              earnContractAddress:vaultCouple.vault,
              earnedTokenAddress:vaultCouple.vault,
              vaultUrl: `https://testnet.bscscan.com/address/${vaultCouple.vault}`,
              strategyUrl: `https://testnet.bscscan.com/address/${vaultCouple.strategy}`

            }
            setVaultInterface(vaultInterfaceInternal)
            console.log(ammCouple.artistToken)
            setArtistConfigAddresses(prevState=>({...prevState,tokenAddress:ammCouple.artistToken, pairAddress:ammCouple.pair}));
            setArtistConfigAddresses(prevState=>({...prevState,vaultAddress:vaultCouple.vault, strategyAddress:vaultCouple.strategy}))
            console.log("okay sto per arrivare al salvataggio del vault ", vaultInterfaceInternal)
            await addNewVault(vaultInterfaceInternal);
            setLoading(false)
            
          } 
          else if(ammCouple) {
            setIsAMMConfigNeeded(false);
            if(artistTokenInterface.name){
              let artistTokenInterfaceInternal = {
                ...artistTokenInterface,
                address:ammCouple.artistToken
              }
              console.log("okay sono qui ", artistTokenInterfaceInternal)
              setArtistTokenInterface(artistTokenInterfaceInternal)
  
              await addNewArtistToken(artistTokenInterfaceInternal);
              console.log("passo di qua")
            }
            else{
              setLoading(false)
            }
          }
          else{
            setLoading(false)
          }
          setMainChoice(ammCouple && vaultCouple && !vaultCouple?.vault.includes("0x00000"));
          
        }
        console.log(artistAddress)

      }

      makeMainChoice()

  },[artistAddress,finishedConfig,artistTokenInterface.name])  


  const getShrunkWalletAddress = (addr) => {
    return (addr && `${addr.substring(0,6)}...${addr.substring(addr.length-7)}`)
  }

  const ammConfig = async ()=>{
   // console.log("alloraaa inizio",web3);
    setLoading(true);
    await setArtistAMMConfig(web3,tokenName,tokenSymbol,wallet.address);
    setArtistTokenInterface(prevState=>({
      ...prevState,
      name:tokenName,
      symbol:tokenSymbol
    }))
    setVaultInterface(prevState=>({
      ...prevState,
      id:artistId,
      name:`${tokenSymbol}${prevState.name}`,
      token: `${tokenSymbol}${prevState.token}`,
      earnedToken: `godScreech${tokenSymbol}${prevState.token}`,
      assets: [tokenSymbol,prevState.assets[1]],
    }))
    setIsAMMConfigNeeded(false)
    setLoading(false);
    console.log("alloraaa fine");
    
  }

  const strategyConfig = async () => {
    setLoading(true);
    await setArtistStrategyConfig(web3,wallet.address)
    setLoading(false)
  }

  const vaultConfig = async ()=>{
    setLoading(true);
    await setArtistVaultConfig(web3,`${tokenSymbol|| "MIL"}-BNB-LP`,`godScreech${tokenSymbol||"MIL"}-BNB-LP`,wallet.address)
    setFinishedConfig(!finishedConfig);
    setLoading(false)
  }

  const improvePoolLiquidity = async () => {
    setLoading(true);
    await incriesePoolLiquidity(web3,artistConfigAddresses.tokenAddress,artistConfigAddresses.pairAddress, wallet.address)
    setLoading(false)
  }

  const copy = async ()=> {
    await Clipboard.setStringAsync(artistConfigAddresses.tokenAddress).catch(e=>console.log(e));
    console.log("ma allora")
  }


  return (
    <SafeAreaView style={[tw("flex-1"),{paddingTop:height-height+10}]}>
      <StatusBar barStyle="dark-content" backgroundColor="#f1f1ef" />

      <HeaderProfile title={`Config your vault`}/>
      {loading ?
      <View style={tw("w-full h-full rounded-xl items-center items-center flex justify-center")}>
        <ActivityIndicator size={50} color="#10B981"/>
      </View>:
      (

        <ScrollView>
          {!mainChoice ? (
            
            <View style={tw("px-5")}>
              {isAMMConfigNeeded &&(
                <View style={tw("py-5")}>

              <View style={tw("flex flex-row")}>
                <Text style={tw("flex justify-center items-center text-2xl text-green-500")}> {`Create`}</Text>
                <Text style={tw("flex justify-center items-center text-2xl text-yellow-300")}> {`your token`}</Text>
                
              </View>
              <Text style={tw("flex justify-center items-center text-xl mt-2 ")}>{`give me his name and symbol like:\n( name: GodScreech, symbol: GOS)`}</Text>
                
                <View style={tw("mt-5 ")}>

                  <TextInput 
                      style={[tw("text-center text-xl pb-2 w-full mb-5"),{fontFamily:'Nunito_600SemiBold'}]} 
                      placeholder="Insert token name"
                      value={tokenName}
                      onChangeText={setTokenName}
                      />
                    <TextInput 
                      style={[tw("text-center text-xl pb-2 w-full "),{fontFamily:'Nunito_600SemiBold'}]} 
                      placeholder="Insert token symbol"
                      value={tokenSymbol}
                      onChangeText={setTokenSymbol}
                      />
                </View>
              <ArtistVaultConfigButton label={!loading ? " Create your token":<ActivityIndicator size={30} color="white"/>} action={ammConfig}/>
            </View>
              )}
            {isVaultConfigNeeded && (
              <>
                <>
              {!artistConfigAddresses.strategyAddress &&
                <View style={tw("py-5")}>

                  <View style={tw("flex flex-row")}>
                    <Text style={tw("flex justify-center items-center text-2xl text-green-500")}> {`Create`}</Text>
                    <Text style={tw("flex justify-center items-center text-2xl text-yellow-300")}> {`your strategy`}</Text>
                    
                  </View>
                  <Text style={tw("flex justify-center items-center text-xl mt-2 ")}>{`the DAO will create the best earn strategy for you`}</Text>
                  <ArtistVaultConfigButton label={!loading ?"Create your strategy":<ActivityIndicator size={30} color="white"/>} action={strategyConfig} secondary/>
                </View>
              }
                <View style={tw("py-5")}>

                  <View style={tw("flex flex-row")}>
                    <Text style={tw("flex justify-center items-center text-2xl text-green-500")}> {`Create`}</Text>
                    <Text style={tw("flex justify-center items-center text-2xl text-yellow-300")}> {`your vault`}</Text>
                    
                  </View>
                  <Text style={tw("flex justify-center items-center text-xl mt-2 ")}>{`the DAO will create a best safe vault for you`}</Text>
                  <ArtistVaultConfigButton label={!loading ? "Create your vault": <ActivityIndicator size={30} color="white"/>} action={vaultConfig} />
                </View>
                </>
              </> 
            )}
          </View>
          ) : (
            <View style={tw("px-5")}>
            <View style={tw("flex-col justify-between py-3 px-5 bg-white mx-3 my-1 rounded-lg")}>
              <Text style={[tw(" text-xl "),{fontFamily:'Nunito_600SemiBold'}]}>Your AMM configuration</Text>
              <View style={tw("flex   items-start mt-2")}>
                <TouchableOpacity style={tw("flex-row border-b-2 border-gray-200 w-full h-12 items-center justify-between")} onPress={copy}>
                    <Text style={tw("text-base")}>{`Token address: ${getShrunkWalletAddress(artistConfigAddresses.tokenAddress)}`}</Text><Ionicons name="clipboard-outline" size={19} color="black" />
                </TouchableOpacity>
                <TouchableOpacity style={tw("flex-row border-b-2 border-gray-200 w-full h-12 items-center justify-between")} onPress={async()=> await Clipboard.setStringAsync(artistConfigAddresses.pairAddress)}>
                    <Text style={tw("text-base")}>{`Pair address: ${getShrunkWalletAddress(artistConfigAddresses.pairAddress)}`}</Text><Ionicons name="clipboard-outline" size={19} color="black" />
                </TouchableOpacity>
              </View>

            </View>
            <View style={tw("flex-col justify-between py-3 px-5 bg-white mx-3 my-1 rounded-lg")}>
              <Text style={[tw(" text-xl "),{fontFamily:'Nunito_600SemiBold'}]}>Your Vault configuration</Text>
              <View style={tw("flex   items-start mt-2")}>
                <TouchableOpacity style={tw("flex-row border-b-2 border-gray-200 w-full h-12 items-center justify-between")} onPress={async()=> await Clipboard.setStringAsync(artistConfigAddresses.vaultAddress)}>
                    <Text style={tw("text-base")}>{`Vault address: ${getShrunkWalletAddress(artistConfigAddresses.vaultAddress)}`}</Text><Ionicons name="clipboard-outline" size={19} color="black" />
                </TouchableOpacity>
                <TouchableOpacity style={tw("flex-row border-b-2 border-gray-200 w-full h-12 items-center justify-between")} onPress={async()=> await Clipboard.setStringAsync(artistConfigAddresses.strategyAddress)}>
                    <Text style={tw("text-base")}>{`Strategy address: ${getShrunkWalletAddress(artistConfigAddresses.strategyAddress)}`}</Text><Ionicons name="clipboard-outline" size={19} color="black" />
                </TouchableOpacity>
              </View>

            </View>
            <ArtistVaultConfigButton label={!loading ? "Improve your pool": <ActivityIndicator size={30} color="white"/>} action={improvePoolLiquidity} />
            <ArtistVaultConfigButton label={"Harvest! coming soon"} secondary/>
          </View>
          )}
          </ScrollView>
      )}
    </SafeAreaView>
  )
}

export default ArtistVaultConfigScreen