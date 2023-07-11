import { reducer as connectWalletReducer } from './connectWallet';
import {reducer as artistAMMConfigReducer} from './setArtistAMMConfig';
import {reducer as artistStrategyConfigReducer} from './setArtistStrategyConfig';
import {reducer as artistVaultConfigReducer} from './setArtistVaultConfig';

const reducers = [connectWalletReducer,artistAMMConfigReducer,artistStrategyConfigReducer,artistVaultConfigReducer];

const initialState = {
  address: '',
  web3: null,
  connected: false,
  networkId: 56,
  showBar:false,
};

export default function reducer(state = initialState, action) {
  let newState;
  switch (action.type) {
    // Handle cross-topic actions here
    default:
      newState = state;
      break;
  }
  /* istanbul ignore next */
  return reducers.reduce((s, r) => r(s, action), newState);
}
