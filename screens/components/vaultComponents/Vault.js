import React, { useCallback,useState,useMemo } from 'react';
import {View, Image,Text,TouchableOpacity} from 'react-native'
import {byDecimals} from '../../../features/helpers/decimalHelper';
import BigNumber from 'bignumber.js';
// import {getRetireReason} from '../RetireReason';
// import {getVaultWarning} from '../VaultWarning';
import {formatTvl, formatApy} from '../../../features/helpers/format';
// import DepositSection from '../DepositSection';
// import WithdrawSection from '../WithdrawSection';
// import HarvestSection from '../HarvestSection';
import tw from 'tailwind-rn'
const Vault = ({vault,index,tokens,apy,getBalancesDone,getVaultsDataDone, getApysDone,artistPoolPreviewLabels}) => {
  const [isDeposit,setIsDeposit] = useState(true);
  const [isWith,setIsWith] = useState(false);
  const toggleCard = ()=> document.querySelector(`#modal-${index}`).showModal();
  const toggleCardClose = () => document.querySelector(`#modal-${index}`).close();
  const toggleTab = useCallback((typeAction)=> {typeAction.includes('dep') ? (setIsDeposit(true) || setIsWith(false)) : (setIsWith(true) || setIsDeposit(false)); },[isDeposit,isWith])
  const balanceSingle = byDecimals(tokens[vault.token].tokenBalance,vault.tokenDecimals);
  const sharesBalance = new BigNumber(tokens[vault.earnedToken].tokenBalance);
  //console.log(tokens[vault.earnedToken])
  // const vaultStateTitle = useMemo(() => {
  // //   let state = 
  // //     vault.status === 'eol'
  // //       ? t(getRetireReason(vault.retireReason))
  // //       : vault.depositsPaused
  // //       ? t('Vault-DepositsPausedTitle')
  // //       : vault.showWarning
  // //       ? t(getVaultWarning(vault.warning), { name: vault.name, platform: vault.platform })
  // //       : null;

  // //       if (vault.experimental) {
  // //         state = t('Vault-Experimental');
  // //       }
  // //   return state === null ? (
  // //     ''
  // //   ):
  // //     (t(state))
  // // }, [vault,/*t*/]);

  const balanceUsd = balanceSingle > 0 && getVaultsDataDone ? formatTvl(balanceSingle, vault.oraclePrice) : '';
  const deposited = byDecimals(sharesBalance.multipliedBy(new BigNumber(vault.pricePerFullShare)),vault.tokenDecimals);
  const depositedUsd = deposited > 0 && getVaultsDataDone ? formatTvl(deposited, vault.oraclePrice) : '';


  
  const formatDecimals = number => {
    return number >= 10 ? number.toFixed(4) : number.isEqualTo(0) ? 0 : number.toFixed(8);
  }
  return (
    <>
    <View>
      <View>
        {/* <AssetsGroupImg>
          {
            vault.assets.map((asset,i)=>(
              <AssetImg imgIndx={i} key={i} src={getSingleAssetSrc(asset.toUpperCase())}/>
            ))
          }
        </AssetsGroupImg>
        <ChainImg src={getSingleAssetSrc(currentNetwork.asset)}/> */}
        <View style={tw("bg-green-400  flex-col rounded-xl w-full h-full")}>
            {/* <View style={tw("flex-row items-center justify-evenly px-1 mt-4")}>
                <Image style={tw("w-14 h-14 rounded-full")} source={{uri:artistPhoto}}/>
                <Text style={[tw("text-lg pl-2 text-center"),{fontFamily:'Nunito_600SemiBold'}]}>{`${artistName} Pool`}</Text>
            </View> */}
            <View style={tw("flex-col px-10 mt-10")}>
                <View style={tw("flex-row w-full justify-between mb-5")}>
                    <Text style={[tw("text-lg pl-2 text-center"),{fontFamily:'Nunito_600SemiBold'}]}>{artistPoolPreviewLabels?.deposit}</Text>
                    <Text style={[tw("text-lg pl-2 text-center"),{fontFamily:'Nunito_600SemiBold'}]}>{formatDecimals(deposited)}</Text>
                </View>
                <View style={tw("flex-row w-full justify-between mb-5")}>
                    <Text style={[tw("text-lg pl-2 text-center"),{fontFamily:'Nunito_600SemiBold'}]}>{artistPoolPreviewLabels?.balance}</Text>
                    <Text style={[tw("text-lg pl-2 text-center"),{fontFamily:'Nunito_600SemiBold'}]}>{formatDecimals(balanceSingle)}</Text>
                </View>
                <View style={tw("flex-row w-full justify-between mb-5")}>
                    <Text style={[tw("text-lg pl-2 text-center"),{fontFamily:'Nunito_600SemiBold'}]}>{artistPoolPreviewLabels?.apy}</Text>
                    <Text style={[tw("text-lg pl-2 text-center"),{fontFamily:'Nunito_600SemiBold'}]}>{formatApy(apy?.totalApy)}</Text>
                </View>
                <View style={tw("flex-row w-full justify-between mb-5")}>
                    <Text style={[tw("text-lg pl-2 text-center"),{fontFamily:'Nunito_600SemiBold'}]}>{artistPoolPreviewLabels?.tvl}</Text>
                    <Text style={[tw("text-lg pl-2 text-center"),{fontFamily:'Nunito_600SemiBold'}]}>{formatTvl(vault.tvl, vault.oraclePrice)}</Text>
                </View>
                <View style={tw("flex-row w-full justify-between mb-5")}>
                    <TouchableOpacity>
                        
                    </TouchableOpacity>
                </View>


            </View>


        </View>
      </View>
    </View>
      
      {/* <ModalCard id={`modal-${index}`}>
        <Tabs isDep={isDeposit} isWith={isWith}>
          <div onClick={()=>toggleTab('dep')}>
            Deposit 
          </div>
          <div onClick={()=>toggleTab('wit')}>
            Withdraw 
          </div>
        </Tabs>
          {/* 
          <h2 style={{position:'relative',cursor:'pointer', top:'-15px',right:'-290px',zIndex:10,width:'10px'}} onClick={toggleCard}>X</h2>
        */} 
        {/* <ModalBody>
        {isDeposit ? (<DepositSection vault={vault}/>) :  (<WithdrawSection vault={vault} sharesBalance={sharesBalance}/>)}
          <HarvestSection vault={vault}/>
          <ButtonDetailsAction bgColor="#6483B4">
            <Link style={{all:'unset'}} to={`/${chain}/vault/${vault.id}`} >
              details
            </Link>
          </ButtonDetailsAction>
          <ButtonDetailsAction onClick={toggleCardClose} isClose={true}>
            Close
          </ButtonDetailsAction>
        </ModalBody>
      </ModalCard> */}
      
      </>
  )
}

export default Vault