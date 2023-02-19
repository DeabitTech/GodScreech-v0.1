import Web3 from 'web3';
import { useCallback } from 'react';
import { useDispatch, useSelector, shallowEqual } from 'react-redux';
import {
    ARTIST_VAULT_CONFIG_BEGIN,
    ARTIST_VAULT_CONFIG_SUCCESS,
    ARTIST_VAULT_CONFIG_FAILURE,
} from './constants';
import { artistVaultConfig } from '../../web3/artistVaultConfig';


export const setArtistVaultConfig = (web3, tokenName,tokenSymbol,artistAddress)=>{
   //console.log("alloooooora vault li")
    return dispatch => {
        dispatch({type: ARTIST_VAULT_CONFIG_BEGIN});
        
            //const web3 = new Web3(new Web3(new Web3.providers.HttpProvider("https://data-seed-prebsc-1-s1.binance.org:8545/")))
            const promise = new Promise((resolve,reject)=> {
                artistVaultConfig(web3,tokenName,tokenSymbol,artistAddress)
                .then(()=>{
                    dispatch({ type: ARTIST_VAULT_CONFIG_SUCCESS});
                    resolve()
                })
                .catch(error=>{
                    console.log(error)
                    dispatch({ type: ARTIST_VAULT_CONFIG_FAILURE });
                    reject(error.message || error);
                })

            });

            return promise;
            


        
    }
};



export const useSetArtistVaultConfig = () => {
    const dispatch = useDispatch();
    const {setArtistVaultConfigPendig} = useSelector(state => ({
        setArtistVaultConfigPendig: state.home.setArtistVaultConfigPendig,
       
    }));
  
    const boundAction = useCallback((web3,tokenName,tokenSymbol,artistAddress) => dispatch(setArtistVaultConfig(web3,tokenName,tokenSymbol,artistAddress),[dispatch]));
    return { setArtistVaultConfigPendig , setArtistVaultConfig: boundAction };

};

export function reducer(state, action) {
    switch (action.type) {
      case ARTIST_VAULT_CONFIG_BEGIN:
        return {
          ...state,
          setArtistVaultConfigPendig: true,
        };
  
      case ARTIST_VAULT_CONFIG_SUCCESS:
        return {
          ...state,
          setArtistVaultConfigPendig: false,
        };
      case ARTIST_VAULT_CONFIG_FAILURE:
        return {
          ...state,
          setArtistVaultConfigPendig: false,
        };
       
      default:
        return state;
    }
  }
