import React, { useMemo, useState,useEffect } from 'react'
//import { useTranslation } from 'react-i18next'
//import { useConnectWallet } from '../../features/redux/home/hooks';
//useSetZapDeposit,useGetZapEstimate,useLastHarvest
import { useGetApproval,useSetDeposit, useGetBalances,useSetZapDeposit,useGetZapEstimate, } from '../../../features/redux/vault/hooks';
import BigNumber from 'bignumber.js';
import useDeepCompareEffect from 'use-deep-compare-effect';
import { convertAmountToRawNumber } from '../../../features/helpers/decimalHelper';
import tw from 'tailwind-rn'
//import { AmmButtonContainer, ButtonMainAction, CheckboxGroup, Container, DepositForm,DepositTitle, FeeInfoSection, FeeSingleInfo, HiddenCheckbox, InputValueContainer, StyledCheckbox, StyledCheckboxContainer, StyledCheckboxLabel } from './style';
//import { useSnackbar } from 'notistack';

import { View,Text,TouchableOpacity,Pressable,ActivityIndicator } from 'react-native';
const DepositSection = ({vault,wallet,amountSub,web3,setDepositSubSettings,setDisableButton}) => {
  
    const [checked,setChecked] = useState(false)
    //const {enqueueSnackbar} = useSnackbar()
    //const {t} = useTranslation();
    //const {web3,address} = useConnectWallet();
    const {tokens,tokenBalance,getBalances} = useGetBalances();
    const {getApproval,getApprovalPending} = useGetApproval();
    const {setDeposit,setDepositNativeCoin,setDepositPending} = useSetDeposit();
    const {setZapDeposit,setZapDepositPending} = useSetZapDeposit();
    const { getZapDepositEstimate, getZapEstimatePending } = useGetZapEstimate();
    const [loading,setLoading] = useState(false);
    //const {getPerformanceFee} = useLastHarvest();
    const {zap,eligibleTokens} = useMemo(()=>{
        const zap = vault?.zap;
        //console.log(zap);
        return {
            zap,
            eligibleTokens: [
                {
                    name: vault?.name,
                    symbol: vault?.token,
                    address: vault?.tokenAddress,
                    decimals: vault?.tokenDecimals,
                    logoURI: vault?.logo,
                },
                ...(zap ? zap.tokens : []),
            ],
        };
    },[vault?.logo, vault?.name, vault?.token, vault?.tokenAddress, vault?.tokenDecimals, vault?.zap]);
   
    //const disableDeposit = !vault?.zapEstimate && eligibleTokens.length>1
   
    const isNApproval =   eligibleTokens.length>1 ? tokens[eligibleTokens[0]?.symbol].allowance[vault?.earnContractAddress] : 0;
    const [depositSettings,setDepositSettings] = useState({
        tokenIndex: 0,
        isZap: false,
        token: eligibleTokens && eligibleTokens[0],
        amount: new BigNumber(0),
        slider: 0,
        input: '0.0',
        vaultAddress: vault?.earnContractAddress,
        depositAddress: vault?.earnContractAddress,
        isNeedApproval: new BigNumber(
          isNApproval
        ).isZero(),
        slippageTolerance: 0.01,
        swapAmountOut: vault?.zapEstimate?.swapAmountOut,
    })


    useDeepCompareEffect(()=>{
        if (depositSettings.amount.isZero()) return;
        if (depositSettings.isZap) {
           
            getZapDepositEstimate({
                    wallet,
                    zapAddress: zap?.zapAddress,
                    vaultAddress: vault?.earnContractAddress,
                    tokenAddress: depositSettings.token.address,
                    tokenAmount: convertAmountToRawNumber(
                    depositSettings.amount,
                    depositSettings.token.decimals
                    ),
                });
            
        }
    },[depositSettings.amount,vault, new Date().getMinutes()]);

    useEffect(() => {
        if(vault){

                const allowance = tokens ? new BigNumber(
                    tokens[depositSettings.token.symbol]?.allowance[depositSettings.depositAddress]
                    ) : 0;
                    setDepositSettings(prevState => ({
                        ...prevState,
                        isNeedApproval: allowance.isZero() || prevState.amount.isGreaterThan(allowance),
                        amount:new BigNumber(amountSub).decimalPlaces(18)
                    }));
                    setDepositSubSettings(prevState => ({
                        ...prevState,
                        isNeedApproval: allowance.isZero() || prevState.amount?.isGreaterThan(allowance),
                        amount:new BigNumber(amountSub).decimalPlaces(18)
            }));
            if (depositSettings.isZap ) {
                getZapDepositEstimate({
                    wallet,
                    zapAddress: zap?.zapAddress,
                    vaultAddress: vault?.earnContractAddress,
                    tokenAddress: depositSettings.token.address,
                    tokenAmount: convertAmountToRawNumber(
                        new BigNumber(amountSub).decimalPlaces(18),
                        depositSettings.token.decimals
                        ),
                });
                
                setDisableButton(!vault?.zapEstimate && eligibleTokens.length>1)    
                     
                setDepositSubSettings(prevState=>({
                    ...prevState,
                    swapAmountOut: vault.zapEstimate?.swapAmountOut
                }))
                        
            }
        }
    }, [depositSettings.depositAddress, depositSettings.token.symbol, tokens,vault?.zapEstimate]);

    useEffect(()=> {
        if(wallet && zap && eligibleTokens) {
            const tokens = {};
            eligibleTokens.map(token => {
                tokens[token.symbol] = {
                    tokenAddress: token.wrappedSymbol ? null : token.address,
                    tokenBalance: 0,
                    allowance: {
                        [zap.zapAddress]: token.wrappedSymbol ? Infinity : 0,
                    },
                    decimals: token.decimals,
                    ...tokens[token.symbol],
                };
            });
            getBalances({address:wallet.address,tokens});
            //getPerformanceFee({web3,vaultAddress:vault.earnContractAddress});
        }
    }, [wallet,getBalances, zap, eligibleTokens])
    
    const handleTokenChange = token => {
        
        const isZap = eligibleTokens.length > 0;
        const spender = isZap ? zap?.zapAddress : vault?.earnContractAddress;
        const allowance = new BigNumber(tokens[token.symbol].allowance[spender]);

        setDepositSettings(prevState => ({
        ...prevState,
        tokenIndex: eligibleTokens?.findIndex(tok=>tok.symbol===token.symbol),
        isZap: isZap,
        token: token,
        //amount: new BigNumber(0), it's necessary put here the price calculated in whitch token selected
         slider: 0,
        input: '0.0',
        depositAddress: spender,
        isNeedApproval: allowance.isZero(),
        }));
        setDepositSubSettings(prevState => ({
            ...prevState,
            tokenIndex: eligibleTokens?.findIndex(tok=>tok.symbol===token.symbol),
            isZap: isZap,
            token: token,
            //amount: new BigNumber(0), it's necessary put here the price calculated in whitch token selected
             slider: 0,
            input: '0.0',
            depositAddress: spender,
            isNeedApproval: allowance.isZero(),
        }));
    }

    // const handleSliderChange = event => {
       
    //     let sliderInt = Number(event.target.value); 
    //     handleSliderChangeCommitted(sliderInt)
    // };

    // const handleSliderChangeCommitted = (sliderInt) => {
    //     const total = tokenBalance(depositSettings.token.symbol);
    //     let amount = new BigNumber(0);
    //     if (sliderInt > 0 && sliderInt < 100) {
    //       amount = total.times(sliderInt).div(100).decimalPlaces(8);
    //     }
    //     if (sliderInt === 100) {
    //       amount = total;
    //     }
    //     const allowance = new BigNumber(
    //       tokens[depositSettings.token.symbol].allowance[depositSettings.depositAddress]
    //     );
    
    //     setDepositSettings(prevState => ({
    //       ...prevState,
    //       amount: amount,
    //       slider: sliderInt,
    //       input: amount.toFormat(),
    //       isNeedApproval: allowance.isZero(),
    //     }));
    // };

    // const handleMax = (e) => {
    //     e.preventDefault();
    //     handleSliderChangeCommitted(100);
    // };

    // const handleInputAmountChange = event => {
    //     const input = event.target.value.replace(/[,]+/, '').replace(/[^0-9.]+/, '');
    //     let amount = new BigNumber(input);
    //     const total = tokenBalance(depositSettings.token.symbol);
    //     if (amount.isNaN()) amount = new BigNumber(0);
    
    //     amount = amount.decimalPlaces(depositSettings.token.decimals);
    //     if (amount.isGreaterThan(total)) amount = total;
    
    //     const sliderInt = total.isZero() ? 0 : amount.times(100).dividedToIntegerBy(total).toNumber();
    //     const allowance = new BigNumber(
    //       tokens[depositSettings.token.symbol].allowance[depositSettings.depositAddress]
    //     );
    
    //     setDepositSettings(prevState => ({
    //       ...prevState,
    //       amount: amount,
    //       slider: sliderInt,
    //       input: amount.isEqualTo(input) ? input : amount.toFormat(),
    //       isNeedApproval: allowance.isZero(),
    //     }));
    // };

    const handleApproval = async () => {
        await getApproval({
            address:wallet.address,
            wallet,
          tokenAddress: depositSettings.token.address,
          contractAddress: depositSettings.depositAddress,
          tokenSymbol: depositSettings.token.symbol,
        })
        .catch(error =>console.log("yeaah"));
        alert("success")
    };

    const handleDepositAmount = e => {
        e.preventDefault();
       depositAssets(depositSettings);
    };

    const depositAssets = deposit => {
        if(vault.depositPaused) {
            console.error('Deposits paused!');
            return;
        }

        if(deposit.isZap) {

           
            const swapAmountOut =vault.zapEstimate?.swapAmountOut;
            const swapAmountOutMin = new BigNumber(
                swapAmountOut - swapAmountOut * deposit.slippageTolerance
            );
            const zapDepositArgs = {
                vaultAddress: deposit.vaultAddress,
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
                    alert("subscribtion successfull")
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
    
   
    const tokenSelectionClassess = "text-center text-xl border-2 rounded-xl p-3 mb-2 w-44 border-yellow-300"

    return (
        <View>
            {vault ? (
                <>
                <View style={tw("flex flex-col")}>
                <Text style={[tw("text-xl"),{fontFamily:'Nunito_600SemiBold'}]}>Subscribe with your LP or ZAP</Text>
                
                <View style={tw("flex justify-center items-center w-full flex-col")} >
                    {
                        eligibleTokens?.map((token,i) => (
                            <TouchableOpacity style={[tw(tokenSelectionClassess),{fontFamily:'Nunito_600SemiBold'}]} key={i} onPress={()=>{handleTokenChange(token);}}>
                               
                                
                                <Text style={[tw("text-left"),{fontFamily:'Nunito_600SemiBold'}]} for="flexRadioDefault2">
                                {tokenBalance(token?.symbol?.toUpperCase()).decimalPlaces(8, BigNumber.ROUND_DOWN).toFormat()}{' '}{token?.symbol}
                                </Text>
                            </TouchableOpacity>
                        ))
                    }
                </View>
                <View style={tw("flex flex-row")}>
                    <TouchableOpacity style={tw("w-1/2 p-3 rounded-xl bg-green-400 items-center mt-5 ")} onPress={()=>window.open(vault?.buyTokenUrl)}>
                        {/* {t('Buy-Token')} */}
                        <Text style={[tw("text-center text-white text-xl"),{fontFamily:'Nunito_600SemiBold'}]}>
                        Buy token

                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={tw("w-1/2 p-3 rounded-xl bg-yellow-300 items-center mt-5")} onPress={()=>window.open(vault?.addLiquidityUrl)}>
                        {/* {t('Add-Liquidity')}  */}
                        <Text style={[tw("text-center text-white text-xl"),{fontFamily:'Nunito_600SemiBold'}]}>
                            Add liquidity
                        </Text>
                    </TouchableOpacity>
                </View>
                {/* <InputValueContainer>
                    <input placeholder='0.00' type='number' value={depositSettings.input} onChange={handleInputAmountChange} />
                    <button onClick={handleMax}>Max</button>
                </InputValueContainer> */}
            </View>
            <View style={tw("mt-2 p-2 flex flex-row bg-white rounded-lg flex-wrap")}>
                <View style={tw("flex flex-col text-left w-1/2")}>
                    <Text style={[tw(""),{fontFamily:'Nunito_600SemiBold'}]}>deposit fee</Text>
                    <Text style={tw("text-2xl")}>0%</Text>
                </View>
                <View style={tw("flex flex-col text-left w-1/2")}>
                    <Text style={[tw(""),{fontFamily:'Nunito_600SemiBold'}]}>withdrawal fee</Text>
                    <Text style={tw("text-2xl")}>0%</Text>
                </View>
                <View style={tw("flex flex-col text-left w-1/2")}>
                    <Text style={[tw(""),{fontFamily:'Nunito_600SemiBold'}]}>perfomance fee</Text>
                    <Text style={tw("text-2xl")}>{vault?.performanceFee ? `${parseInt(vault?.performanceFee)/10}%` : `4.5%`}</Text>
                </View>
            </View>
            <View style={tw("flex flex-row items-center justify-center")}>
               {depositSettings.isNeedApproval ?
                    (
                        <TouchableOpacity style={tw("w-full p-3 rounded-xl bg-green-400 items-center mt-5 text-white")} onPress={handleApproval}><Text style={[tw("text-center text-white text-xl"),{fontFamily:'Nunito_600SemiBold'}]}>{loading ? <ActivityIndicator size={30} color="white"/> : 'approve'}</Text></TouchableOpacity>
                        )
                        :
                    (
                        null
                        // <TouchableOpacity  style={tw("w-full p-3 rounded-xl bg-yellow-300 items-center mt-5 text-white")} onPress={handleDepositAmount} disabled={disableDeposit}>
                        //     {/* {t('Vault-DepositButton')} */}
                        //     <Text style={[tw("text-center text-white text-xl"),{fontFamily:'Nunito_600SemiBold'}]}>{disableDeposit ? <ActivityIndicator size={30} color="white"/> : loading ? <ActivityIndicator size={30} color="white"/> : 'deposit now'}</Text>
                        // </TouchableOpacity>
                        
                    )

               }
             
            </View>
            </>)
            : (
                <View style={tw("flex flex-col mx-3")}>
                     <Text style={[tw("text-3xl text-center"),{fontFamily:'Nunito_600SemiBold'}]}>no vault available</Text>

                </View>
            )
        }
        </View>
    )
}

export default DepositSection
