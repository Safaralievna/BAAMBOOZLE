import {configureStore} from '@reduxjs/toolkit';
import game from "./gameSlice.js";

const store = configureStore({
    reducer: {
        game
    }
})

export default store;