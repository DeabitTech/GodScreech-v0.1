import { combineReducers } from 'redux';

import vaultReducer from './vault/reducer';
const reduceMap = {
   
    vault: vaultReducer,
};

export default combineReducers(reduceMap);