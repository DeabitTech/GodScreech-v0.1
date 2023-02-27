import React,{useEffect, useState} from 'react'
import { View, Text,TouchableOpacity,ActivityIndicator } from 'react-native'
import tw from 'tailwind-rn'
import { useWallet } from '../../hooks/useWallet'
import { useGetVaultsData,useGetBalances,useSetDeposit, useSetZapDeposit, } from '../../features/redux/vault/hooks';
import DepositSection from './vaultComponents/DepositSection'
import { useConnectWallet } from '../../features/redux/home/connectWallet';
import { convertAmountToRawNumber } from '../../features/helpers/decimalHelper';
import BigNumber from 'bignumber.js';
import { artistVaults } from '../../features/config';
const FETCH_INTERVAL_MS = 15 * 1000;
const SubscriptionModule = ({amount,amountFee,totalAmount,sheetRef,setPayed,buyClip,artistName, subscriptionModuleLabels,artistId}) => {
 
    const {vaults, getVaultsData, getVaultsDataPending,getVaultsDataDone } = useGetVaultsData();
    const { tokens, getBalances, getBalancesPending, getBalancesDone } = useGetBalances();
    const {setDeposit,setDepositNativeCoin,setDepositPending} = useSetDeposit();
    const {setZapDeposit,setZapDepositPending} = useSetZapDeposit();
    const {web3} = useConnectWallet();
    const {wallet} = useWallet();
    const [loading,setLoading] = useState(false);
    const [disableButton,setDisableButton] = useState(false);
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
    }, [wallet,getBalances, getVaultsData,]);
   //console.log("sono in sub module ", vaults[1].token)
    const vault = vaults?.find((vault,i)=>vault.id === artistId );
    
    const [depositSubSettings, setDepositSubSettings] = useState({vaultAddress: vault?.earnContractAddress,depositAddress: vault?.earnContractAddress,slippageTolerance: 0.01});

      const handleDepositAmount = e => {
        e.preventDefault();
       depositAssets(depositSettings);
    };

    const depositAssets =  async deposit => {
        console.log(deposit)
        let resp = false;
        if(vault.depositPaused) {
            console.error('Deposits paused!');
            return;
        }
        
        if(deposit.isZap) {

           
            const swapAmountOut =deposit.swapAmountOut;
            const swapAmountOutMin = new BigNumber(
                swapAmountOut - swapAmountOut * deposit.slippageTolerance
            );
            const zapDepositArgs = {
                vaultAddress: deposit.vaultAddress ? deposit.vaultAddress : vault?.earnContractAddress,
                isETH: !!deposit.token.wrappedSymbol,
                tokenAddress: deposit.token.address,
                tokenAmount: convertAmountToRawNumber(deposit.amount, deposit.token.decimals),
                zapAddress: deposit.depositAddress,
                swapAmountOutMin: swapAmountOutMin.toFixed(0),
                address:wallet.address,
                web3,
                
            };
            setLoading(!loading);
            setZapDeposit(zapDepositArgs)
                .then((res)=>{
                    setLoading(false);
                    buyClip().then(()=>alert("subscribtion successfull")).catch((error)=>alert(error.message))
                    
                    getBalances({address,web3,tokens});
                    
                })
                .catch(error=>{
                   
                })
                
        }
        else {
            const depositArgs = {
                address,
                web3,
                isAll: !!deposit.isAll,
                amount: convertAmountToRawNumber(deposit.amount, deposit.token.decimals),
                contractAddress: deposit.vaultAddress,
              };
              if (vault.tokenAddress) {
                setDeposit(depositArgs)
                  .then(() => {
                    getBalances({ address, web3, tokens });
                    enqueueSnackbar(t('Vault-DepositSuccess'), { variant: 'success' });
                  })
                  .catch(error => enqueueSnackbar(t('Vault-DepositError', { error }), { variant: 'error' }));
              } else {
                setDepositNativeCoin(depositArgs)
                  .then(() => {
                      getBalances({ address, web3, tokens });
                      enqueueSnackbar(t('Vault-DepositSuccess'), { variant: 'success' });
                  })
                  .catch(error =>
                    enqueueSnackbar(t('Vault-DepositError', { error }), { variant: 'error' })
                  );
              }
        }

    }

    const subscribe = async () => {
        console.log(depositSubSettings);
        const depositResponse = await depositAssets(depositSubSettings)
       
        depositResponse &&  
        sheetRef.current?.close()
    }

    return (
        <View style={tw("mt-3")}>
            <View style={tw("flex-col justify-between py-3 px-5 bg-white mx-3 my-1 rounded-lg")}>
                <DepositSection wallet={wallet} vault={vault} amountSub={amount} web3={web3} setDepositSubSettings={setDepositSubSettings} setDisableButton={setDisableButton}/>
                <View style={tw("flex-row justify-between")}>
                <Text style={[tw("text-xl"),{fontFamily:'Nunito_600SemiBold'}]}>{subscriptionModuleLabels?.amount}</Text>
                <Text style={[tw("text-xl"),{fontFamily:'Nunito_600SemiBold'}]}>{amount} BNB</Text>
                </View>
                <View style={tw("flex-row justify-between")}>
                <Text style={[tw("text-xs"),{fontFamily:'Nunito_200ExtraLight'}]}>{subscriptionModuleLabels?.networkFee}</Text>
                <Text style={[tw("text-xs"),{fontFamily:'Nunito_200ExtraLight'}]}>{amountFee} BNB</Text>
                </View>
                <View style={tw("flex-row justify-between mt-5")}>
                    <Text style={[tw("text-xl"),{fontFamily:'Nunito_700Bold'}]}>{subscriptionModuleLabels?.totalAmount}</Text>
                    <Text style={[tw("text-xl"),{fontFamily:'Nunito_700Bold'}]}>{totalAmount}</Text>
                </View>
                <View style={tw("flex-row justify-between")}>
                    <Text>{subscriptionModuleLabels?.amountFee}</Text>
                    <Text style={[tw("text-xs"),{fontFamily:'Nunito_200ExtraLight'}]}>$ {amountFee}</Text>
                </View>
            </View>
            <View>

            </View>
            <View style={tw("flex-row justify-between")}>
                <TouchableOpacity style={tw("w-32 p-3 rounded-xl bg-green-400 items-center mt-5")} onPress={subscribe}>
                    {disableButton ? 
                        (<ActivityIndicator size={30} color="white"/>)
                        :
                        (<Text style={[tw("text-center text-white text-xl"),{fontFamily:'Nunito_600SemiBold'}]}>{subscriptionModuleLabels?.subscribe}</Text>)
                    }
                </TouchableOpacity>
                <TouchableOpacity onPress={()=>sheetRef.current?.close()} style={tw("w-32 p-3 bg-yellow-300 rounded-xl items-center mt-5")}>
                    <Text style={[tw("text-center text-white text-xl"),{fontFamily:'Nunito_600SemiBold'}]}>{subscriptionModuleLabels?.cancel}</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default SubscriptionModule
