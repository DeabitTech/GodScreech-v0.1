import Web3 from 'web3';
import { useCallback } from 'react';
import { useDispatch, useSelector, shallowEqual } from 'react-redux';
import {
    ARTIST_AMM_CONFIG_BEGIN,
    ARTIST_AMM_CONFIG_SUCCESS,
    ARTIST_AMM_CONFIG_FAILURE,
} from './constants';
import { artistAMMConfig,getCoupleArtistAMMConfig } from '../../web3/artistAMMConfig';


export const setArtistAMMConfig = (web3, tokenName,tokenSymbol,artistAddress)=>{
   console.log(tokenName,tokenSymbol,artistAddress)
    return dispatch => {
        dispatch({type: ARTIST_AMM_CONFIG_BEGIN});
        
            //const web3 = new Web3(new Web3(new Web3.providers.HttpProvider("https://data-seed-prebsc-1-s1.binance.org:8545/")))
            const promise = new Promise((resolve,reject)=> {
                artistAMMConfig(web3,tokenName,tokenSymbol,artistAddress)
                .then(()=>{
                    dispatch({ type: ARTIST_AMM_CONFIG_SUCCESS});
                    resolve()
                })
                .catch(error=>{
                    console.log(error)
                    dispatch({ type: ARTIST_AMM_CONFIG_FAILURE });
                    reject(error.message || error);
                })

            });

            return promise;
            


        
    }
};


export const getArtistAMMConfig = (web3, artistAddress) => {
    return dispatch => {
      dispatch({type: ARTIST_AMM_CONFIG_BEGIN});
      
          //const web3 = new Web3(new Web3(new Web3.providers.HttpProvider("https://data-seed-prebsc-1-s1.binance.org:8545/")))
          const promise = new Promise((resolve,reject)=> {
            getCoupleArtistAMMConfig({web3,artistAddress})
              .then((couple)=>{
                  dispatch({ type: ARTIST_AMM_CONFIG_SUCCESS});
                  resolve(couple)
              })
              .catch(error=>{
                  console.log(error)
                  dispatch({ type: ARTIST_AMM_CONFIG_FAILURE });
                  reject(error.message || error);
              })

          });

          return promise;
          
      
    }
}


export const useSetArtistAMMConfig = () => {
    const dispatch = useDispatch();
    const {setArtistAMMConfigPendig} = useSelector(state => ({
        setArtistAMMConfigPendig: state.home.setArtistAMMConfigPendig,
    }));
  
    const boundAction = useCallback((web3,tokenName,tokenSymbol,artistAddress) => dispatch(setArtistAMMConfig(web3,tokenName,tokenSymbol,artistAddress),[dispatch]));
    const boundGetAction = useCallback((web3,artistAddress) => dispatch(getArtistAMMConfig(web3,artistAddress),[dispatch]));
    return { setArtistAMMConfigPendig , setArtistAMMConfig: boundAction, getArtistAMMConfig:boundGetAction };

};

export function reducer(state, action) {
    switch (action.type) {
      case ARTIST_AMM_CONFIG_BEGIN:
        return {
          ...state,
          setArtistAMMConfigPendig: true,
        };
  
      case ARTIST_AMM_CONFIG_SUCCESS:
        return {
          ...state,
          setArtistAMMConfigPendig: false,
        };
      case ARTIST_AMM_CONFIG_FAILURE:
        return {
          ...state,
          setArtistAMMConfigPendig: false,
        };
       
      default:
        return state;
    }
  }
