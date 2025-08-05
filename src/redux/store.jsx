import { legacy_createStore, combineReducers } from 'redux';
import rootReducer from './rootReducer';

const store = legacy_createStore(rootReducer);
export default store;