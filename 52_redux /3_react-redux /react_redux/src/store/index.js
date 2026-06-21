import {configureStore, createSlice} from '@reduxjs/toolkit'

const counterSlice = createSlice({
name:'counter',
initialState:{counterVal:0},
reducers:{
    Increment:(state,action)=>{
        state.counterVal++;
    },
    Decrement:(state,action)=>{
        state.counterVal--;
    },
    AddElement:(state,action)=>{
        state.counterVal += Number(action.payload.num);
    },
    SubtractElement:(state,action)=>{
        state.counterVal -= Number(action.payload.num)
    }
}
});

const privacySlice = createSlice({
    name:'privacy',
    initialState:false,
    reducers:{
        ToggleEvent:(state)=>{
            
                return state=!state
        }
    }
})




//const counterstore = createStore(counterreducer) ;
const counterstore = configureStore({reducer:{
counter : counterSlice.reducer,
privacy:privacySlice.reducer
}})

export const counterAction=counterSlice.actions
export const privacyAction=privacySlice.actions
export default counterstore;

// const INITIAL_VALUE={
//     counter: 0,
//     privacy:false,
// }

// const counterreducer =(store=INITIAL_VALUE,action)=>{
//     if (action.type === 'Increment') {
//         return {counter:store.counter+1,privacy:store.privacy}
//     }else if (action.type==='Decrement') {
//         return {counter:store.counter-1,privacy:store.privacy}
//     }
//     else if (action.type==='Add') {
//         return {counter:store.counter+Number(action.payload.num),privacy:store.privacy}
//     }
//     else if (action.type==='Subtract') {
//         return {counter:store.counter-Number(action.payload.num) ,privacy:store.privacy}
//     }
//     else if (action.type==='Privacy') {
//         return {counter:store.counter ,privacy:!store.privacy}
//     }
//     return store;
// }