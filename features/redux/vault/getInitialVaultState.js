import { getEligibleZap } from './getZapActions';
import {
    VAULT_FETCH_INITVAULTS_DATA_BEGIN,
    VAULT_FETCH_INITVAULTS_DATA_SUCCESS,
    VAULT_FETCH_INITVAULTS_DATA_FAILURE,
  } from './constants';
  import { getNetworkCoin} from '../../helpers/getNetworkData';
import { supabase } from '../../../supabase';
const nativeCoin = getNetworkCoin();
export const getInitialVaultState = async (dispatch,getState) => {
        //console.log("state before ", getState())
        dispatch({
            type: VAULT_FETCH_INITVAULTS_DATA_BEGIN,
        });
        supabase.from('vaults').select().then(data=>{
            const tokens = {};
            const zapMap = {};
            const vaults = data.data
            supabase.from('tokens').select().then(data=>{
                let artistTokens = data.data[0].tokensList
                //console.log('e quindi ', artistTokens)
               Object.assign(tokens,artistTokens) 
                //console.log('alloraaa ', tokens)
                vaults.map(
                  (   {
                      token,
                      tokenDecimals,
                      tokenAddress,
                      earnedToken,
                      earnContractAddress,
                      earnedTokenAddress,
                      withdrawalFee,
                      depositFee,
                      
                    },
                    index
                    ) => {
                      if(!withdrawalFee) vaults[index].withdrawalFee = '0.1%';
                      if(!depositFee) vaults[index].depositFee = '0%';
                      
                      tokens[token] = {
                        symbol: token,
                        decimals: tokenDecimals,
                        tokenAddress: tokenAddress,
                        tokenBalance: 0,
                        allowance: {
                          ...tokens[token]?.allowance,
                          [earnContractAddress]: tokenAddress ? 0 : Infinity,
                        }
                        
                      }
                      
                    tokens[earnedToken] = {
                        symbol: earnedToken,
                        decimals: 18,
                        tokenAddress: earnedTokenAddress,
                        tokenBalance: 0,
                        allowance: {
                          [earnContractAddress]: 0,
                        },
                      };
                    const zap = getEligibleZap(vaults[index],tokens);
                   
                    if (zap) {
                      tokens[token].allowance[zap.zapAddress] = tokenAddress ? 0 : Infinity;
                      tokens[earnedToken].allowance[zap.zapAddress] = 0;
                      vaults[index]['zap'] = zap;
                      zapMap[vaults[index].id] = zap;
                    }
                    
                    
                  }
                  );
                  
                  dispatch({
                    type: VAULT_FETCH_INITVAULTS_DATA_SUCCESS,
                    data: [vaults,tokens],
                  });
            })
           
        })
        .catch((err)=>{
            console.log('ma sono quiii',err)
            dispatch({
                type: VAULT_FETCH_INITVAULTS_DATA_FAILURE,
              });
        })        

        // const allZaps = Object.keys(zapMap);
};


export const reducer = (state, action) => {
    switch (action.type) {
      case VAULT_FETCH_INITVAULTS_DATA_BEGIN:
        return {
          ...state,
          getVaultsDataPending: true,
        };
  
      case VAULT_FETCH_INITVAULTS_DATA_SUCCESS:
        // const vaults = state.vaults.map((vault, i) => ({
        //   ...vault,
        //   ...action.data[i],
        // }));
        let toks = action.data[1]
        toks["BNB"] = nativeCoin;
        return {
          ...state,
          vaults:action.data[0],
          tokens:toks,
          getVaultsDataPending: false,
          getVaultsDataDone: true,
        };
  
      case VAULT_FETCH_INITVAULTS_DATA_FAILURE:
        return {
          ...state,
          getVaultsDataPending: false,
        };
  
      default:
        return state;
    }
  }
