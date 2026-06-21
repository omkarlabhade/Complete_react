import {createStore} from  "redux";

const INITIAL_VALUE={
    counter: 0,
    privacy:false,
}

const counterreducer =(store=INITIAL_VALUE,action)=>{
    if (action.type === 'Increment') {
        return {counter:store.counter+1,privacy:store.privacy}
    }else if (action.type==='Decrement') {
        return {counter:store.counter-1,privacy:store.privacy}
    }
    else if (action.type==='Add') {
        return {counter:store.counter+Number(action.payload.num),privacy:store.privacy}
    }
    else if (action.type==='Subtract') {
        return {counter:store.counter-Number(action.payload.num) ,privacy:store.privacy}
    }
    else if (action.type==='Privacy') {
        return {counter:store.counter ,privacy:!store.privacy}
    }
    return store;
}

const counterstore = createStore(counterreducer) ;

export default counterstore;

