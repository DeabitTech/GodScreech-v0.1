import React,{useEffect} from 'react'
import { View, Text,TouchableOpacity } from 'react-native'
import tw from 'tailwind-rn'
import { useWallet } from '../../hooks/useWallet'
import { useGetVaultsData,useGetBalances } from '../../features/redux/vault/hooks';
import DepositSection from './vaultComponents/DepositSection'
import { useConnectWallet } from '../../features/redux/home/connectWallet';
const FETCH_INTERVAL_MS = 15 * 1000;
const SubscriptionModule = ({amount,amountFee,totalAmount,sheetRef,setPayed,buyClip,artistName}) => {
    const {vaults, getVaultsData, getVaultsDataPending,getVaultsDataDone } = useGetVaultsData();
    const { tokens, getBalances, getBalancesPending, getBalancesDone } = useGetBalances();
    const {web3} = useConnectWallet();
    const {wallet} = useWallet();

    useEffect(() => {
        const fetch = () => {
          if (wallet && !getBalancesPending) {
           
            getBalances({ address:wallet?.address, tokens });
          }
          if (!getVaultsDataPending) {
            getVaultsData({undefined, vaults });
          }
        };
        fetch();
    
        const id = setInterval(fetch, FETCH_INTERVAL_MS);
        return () => clearInterval(id);
    
        // Adding tokens and pools to this dep list, causes an endless loop, DDoSing the api
        // eslint-disable-next-line react-hooks/exhaustive-deps
      }, [wallet,getBalances, getVaultsData]);

      const vault = vaults.find((vault,i)=>i === 0 );

    return (
        <View style={tw("mt-3")}>
            <View style={tw("flex-col justify-between py-3 px-5 bg-white mx-3 my-1 rounded-lg")}>
                <DepositSection wallet={wallet} vault={vault} amountSub={amount} web3={web3}/>
                <View style={tw("flex-row justify-between")}>
                <Text style={[tw("text-xl"),{fontFamily:'Nunito_600SemiBold'}]}>Amount</Text>
                <Text style={[tw("text-xl"),{fontFamily:'Nunito_600SemiBold'}]}>{amount} GOS</Text>
                </View>
                <View style={tw("flex-row justify-between")}>
                <Text style={[tw("text-xs"),{fontFamily:'Nunito_200ExtraLight'}]}>Network Fee</Text>
                <Text style={[tw("text-xs"),{fontFamily:'Nunito_200ExtraLight'}]}>{amountFee} BNB</Text>
                </View>
                <View style={tw("flex-row justify-between mt-5")}>
                    <Text style={[tw("text-xl"),{fontFamily:'Nunito_700Bold'}]}>Total Amount</Text>
                    <Text style={[tw("text-xl"),{fontFamily:'Nunito_700Bold'}]}>{totalAmount}</Text>
                </View>
                <View style={tw("flex-row justify-between")}>
                    <Text>amount fee</Text>
                    <Text style={[tw("text-xs"),{fontFamily:'Nunito_200ExtraLight'}]}>$ {amountFee}</Text>
                </View>
            </View>
            <View>

            </View>
            <View style={tw("flex-row justify-between")}>
                <TouchableOpacity style={tw("w-32 p-3 rounded-xl bg-green-400 items-center mt-5")} onPress={()=>{buyClip(); sheetRef.current?.close()}}>
                    <Text style={[tw("text-center text-white text-xl"),{fontFamily:'Nunito_600SemiBold'}]}>Subscribe</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={()=>sheetRef.current?.close()} style={tw("w-32 p-3 bg-yellow-300 rounded-xl items-center mt-5")}>
                    <Text style={[tw("text-center text-white text-xl"),{fontFamily:'Nunito_600SemiBold'}]}>Cancel</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default SubscriptionModule
