import Web3 from 'web3';
import { useCallback } from 'react';
import { useDispatch, useSelector, shallowEqual } from 'react-redux';
import {
    ARTIST_STRATEGY_CONFIG_BEGIN,
    ARTIST_STRATEGY_CONFIG_SUCCESS,
    ARTIST_STRATEGY_CONFIG_FAILURE,
} from './constants';
import { artistStrategyConfig,getCoupleArtistVaultConfig } from '../../web3/artistStrategyConfig';


export const setArtistStrategyConfig = (web3,artistAddress)=>{
   
    return dispatch => {
        dispatch({type: ARTIST_STRATEGY_CONFIG_BEGIN});
        
            //const web3 = new Web3(new Web3(new Web3.providers.HttpProvider("https://data-seed-prebsc-1-s1.binance.org:8545/")))
            const promise = new Promise((resolve,reject)=> {
                artistStrategyConfig(web3,artistAddress)
                .then(()=>{
                    dispatch({ type: ARTIST_STRATEGY_CONFIG_SUCCESS});
                    resolve()
                })
                .catch(error=>{
                    console.log(error)
                    dispatch({ type: ARTIST_STRATEGY_CONFIG_FAILURE });
                    reject(error.message || error);
                })

            });

            return promise;
            


        
    }
};

export const getArtistVaultConfig = (web3, artistAddress) => {
  
  return dispatch => {
    dispatch({type: ARTIST_STRATEGY_CONFIG_BEGIN});
    
        //const web3 = new Web3(new Web3(new Web3.providers.HttpProvider("https://data-seed-prebsc-1-s1.binance.org:8545/")))
        const promise = new Promise((resolve,reject)=> {
          getCoupleArtistVaultConfig(web3,artistAddress)
            .then((couple)=>{
                dispatch({ type: ARTIST_STRATEGY_CONFIG_SUCCESS});
                console.log(couple)
                resolve(couple)
            })
            .catch(error=>{
                console.log(error)
                dispatch({ type: ARTIST_STRATEGY_CONFIG_FAILURE });
                reject(error.message || error);
            })

        });

        return promise;
        
    
  }
}



export const useSetArtistStrategyConfig = () => {
    const dispatch = useDispatch();
    const {setArtistStrategyConfigPendig} = useSelector(state => ({
        setArtistStrategyConfigPendig: state.home.setArtistStrategyConfigPendig,
      
    }));
  
    const boundAction = useCallback((web3,artistAddress) => dispatch(setArtistStrategyConfig(web3,artistAddress),[dispatch]));
    const boundGetAction = useCallback((web3,artistAddress)=>dispatch(getArtistVaultConfig(web3,artistAddress),[dispatch]));
    return { setArtistStrategyConfigPendig , setArtistStrategyConfig: boundAction,getArtistVaultConfig:boundGetAction };

};

export function reducer(state, action) {
    switch (action.type) {
      case ARTIST_STRATEGY_CONFIG_BEGIN:
        return {
          ...state,
          setArtistStrategyConfigPendig: true,
        };
  
      case ARTIST_STRATEGY_CONFIG_SUCCESS:
        return {
          ...state,
          setArtistStrategyConfigPendig: false,
        };
      case ARTIST_STRATEGY_CONFIG_FAILURE:
        return {
          ...state,
          setArtistStrategyConfigPendig: false,
        };
       
      default:
        return state;
    }
  }
