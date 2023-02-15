import Web3 from 'web3';
import { useCallback } from 'react';
import { useDispatch, useSelector, shallowEqual } from 'react-redux';
import {
    ARTIST_AMM_CONFIG_BEGIN,
    ARTIST_AMM_CONFIG_SUCCESS,
    ARTIST_AMM_CONFIG_FAILURE,
} from './constants';
import { artistAMMConfig } from '../../web3/artistAMMConfig';


export const setArtistAMMConfig = (web3, tokenName,tokenSymbol,artistAddress)=>{
   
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



export const useSetArtistAMMConfig = () => {
    const dispatch = useDispatch();
    const {setArtistAMMConfigPendig,web3} = useSelector(state => ({
        setArtistAMMConfigPendig: state.home.setArtistAMMConfigPendig,
        web3: state.home.web3
    }));
  
    const boundAction = useCallback(({tokenName,tokenSymbol,artistAddress}) => dispatch(setArtistAMMConfig(web3,tokenName,tokenSymbol,artistAddress),[dispatch]));
    return { setArtistAMMConfigPendig , setArtistAMMConfig: boundAction };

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
