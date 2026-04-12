import {configureStore} from '@reduxjs/toolkit'
import authSliceReducer from '../store/authSlice'
import addProjectSliceReducer from '../store/addProjectSlice'
import addClientSliceReducer from '../store/addClientSlice'

const store = configureStore({
    reducer:{
        auth:authSliceReducer,
        projects:addProjectSliceReducer,
        clients:addClientSliceReducer
    }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;