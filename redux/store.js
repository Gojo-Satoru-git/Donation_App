import { configureStore, combineReducers } from '@reduxjs/toolkit';
import userReducer from './reducers/user';
import asyncStorage from '@react-native-async-storage/async-storage';
import { persistReducer, persistStore } from 'redux-persist';
import profileReducer from './reducers/profile';
import { logger } from 'redux-logger';
import categoryReducer from './reducers/category';
import SingleDonationReducer from '../redux/reducers/SingleDonation';
const configuration = {
  key: 'root',
  storage: asyncStorage,
  version: 1,
  blacklist: ['category', 'SingleDonation'],
};
const rootReducer = combineReducers({
  user: userReducer,
  profile: profileReducer,
  category: categoryReducer,
  SingleDonation: SingleDonationReducer,
});
const persistedReducer = persistReducer(configuration, rootReducer);
const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({ serializableCheck: false }).concat(logger),
  devTools: process.env.NODE_ENV !== 'production',
});

export default store;
export const persistor = persistStore(store);
