import Web3 from 'web3';
import { useCallback } from 'react';
import { useDispatch, useSelector, shallowEqual } from 'react-redux';
import {
    ARTIST_AMM_CONFIG_BEGIN,
    ARTIST_AMM_CONFIG_SUCCESS,
    ARTIST_AMM_CONFIG_FAILURE,
} from './constants';
import { artistStrategyConfig } from '../../web3/artistAMMConfig';


export const setArtistStrategyConfig = (web3)=>{
   
    return dispatch => {
        dispatch({type: ARTIST_AMM_CONFIG_BEGIN});
        
            //const web3 = new Web3(new Web3(new Web3.providers.HttpProvider("https://data-seed-prebsc-1-s1.binance.org:8545/")))
            const promise = new Promise((resolve,reject)=> {
                artistStrategyConfig(web3)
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



export const useSetArtistStrategyConfig = () => {
    const dispatch = useDispatch();
    const {setArtistStrategyConfigPendig,web3} = useSelector(state => ({
        setArtistStrategyConfigPendig: state.home.setArtistStrategyConfigPendig,
        web3: state.home.web3
    }));
  
    const boundAction = useCallback(({artistAddress}) => dispatch(setArtistStrategyConfig(web3,artistAddress),[dispatch]));
    return { setArtistStrategyConfigPendig , setArtistAMMConfig: boundAction };

};

export function reducer(state, action) {
    switch (action.type) {
      case ARTIST_AMM_CONFIG_BEGIN:
        return {
          ...state,
          setArtistStrategyConfigPendig: true,
        };
  
      case ARTIST_AMM_CONFIG_SUCCESS:
        return {
          ...state,
          setArtistStrategyConfigPendig: false,
        };
      case ARTIST_AMM_CONFIG_FAILURE:
        return {
          ...state,
          setArtistStrategyConfigPendig: false,
        };
       
      default:
        return state;
    }
  }
