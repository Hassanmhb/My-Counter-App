import { configureStore } from '@reduxjs/toolkit'

import myreduce from "./CountSlice"

const Store = configureStore( {
reducer:{
  mycount:myreduce
}
})

export default Store
