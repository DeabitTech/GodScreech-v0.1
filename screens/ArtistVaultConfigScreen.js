import React, { useState } from 'react' 
import { View, Text,SafeAreaView,StatusBar,TextInputr } from 'react-native'
import { useCorrectHeight } from '../hooks/useCorrectHeader';
import tw from 'tailwind-rn'
import { useSetArtistAMMConfig, useSetArtistStrategyConfig,useSetArtistVaultConfig } from '../features/redux/home/hooks';
import ArtistVaultConfigButton from './components/ArtistVaultConfigButton';
import HeaderProfile from './components/HeaderProfile';

const ArtistVaultConfigScreen = () => {
  const [tokenName,setTokenName] =  useState("");
  const [tokenSymbol,setTokenSymbol] = useState("");
  const {height} = useCorrectHeight();
  const {setArtistAMMConfig} = useSetArtistAMMConfig();
  const {setArtistStrategyConfig} = useSetArtistStrategyConfig();
  const {setArtistVaultConfig} = useSetArtistVaultConfig();
  return (
    <SafeAreaView style={[tw("flex-1"),{paddingTop:height-height+10}]}>
      <StatusBar barStyle="dark-content" backgroundColor="#f1f1ef" />
      <HeaderProfile title={`Config your vault`}/>
      <View style={tw("px-5")}>
        <View style={tw("py-5")}>

          <View style={tw("flex flex-row")}>
            <Text style={tw("flex justify-center items-center text-2xl text-green-500")}> {`Create`}</Text>
            <Text style={tw("flex justify-center items-center text-2xl text-yellow-300")}> {`your token`}</Text>
            
          </View>
          <Text style={tw("flex justify-center items-center text-xl mt-2 ")}>{`give me his name and symbol like:\n( name: GodScreech, symbol: GOS)`}</Text>
            <TextInput 
                style={[tw("text-center text-xl pb-2 w-44"),{fontFamily:'Nunito_600SemiBold'}]} 
                placeholder="Insert token name"
                value={tokenName}
                onChangeText={setTokenName}
                />
              <TextInput 
                style={[tw("text-center text-xl pb-2 w-44"),{fontFamily:'Nunito_600SemiBold'}]} 
                placeholder="Insert token symbol"
                value={tokenSymbol}
                onChangeText={setTokenSymbol}
                />
          <ArtistVaultConfigButton label={" Create your token"} action={()=>setArtistAMMConfig(tokenName,tokenSymbol)}/>
        </View>
        <View style={tw("py-5")}>

          <View style={tw("flex flex-row")}>
            <Text style={tw("flex justify-center items-center text-2xl text-green-500")}> {`Create`}</Text>
            <Text style={tw("flex justify-center items-center text-2xl text-yellow-300")}> {`your strategy`}</Text>
            
          </View>
          <Text style={tw("flex justify-center items-center text-xl mt-2 ")}>{`the DAO will create the best earn strategy for you`}</Text>
          <ArtistVaultConfigButton label={" Create your strategy"} action={()=>setArtistStrategy()} secondary/>
        </View>
        <View style={tw("py-5")}>

          <View style={tw("flex flex-row")}>
            <Text style={tw("flex justify-center items-center text-2xl text-green-500")}> {`Create`}</Text>
            <Text style={tw("flex justify-center items-center text-2xl text-yellow-300")}> {`your vault`}</Text>
            
          </View>
          <Text style={tw("flex justify-center items-center text-xl mt-2 ")}>{`the DAO will create a best safe vault for you`}</Text>
          <ArtistVaultConfigButton label={" Create your vault"} action={()=>setArtistStrategy()} />
        </View>
      </View>
      
    </SafeAreaView>
  )
}

export default ArtistVaultConfigScreen