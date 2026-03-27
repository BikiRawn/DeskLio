import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type {ClientsDocument} from '../type/type'

type ClientDataType = ClientsDocument

interface ClientData {
  clients: ClientDataType[]
}

const initialState: ClientData = {
  clients: []
}

const clientSlice = createSlice({
  name: "clients",
  initialState,
  reducers: {
    
    addClient: (state, action: PayloadAction<ClientDataType>) => {
      state.clients.push(action.payload)
    },

    setClients: (state, action: PayloadAction<ClientDataType[]>) => {
      state.clients = action.payload
    },


    deleteClient: (state, action: PayloadAction<string>) => {
      state.clients = state.clients.filter(
        (client) => client.$id !== action.payload
      )
    }

  }
})

export const { setClients, addClient, deleteClient } = clientSlice.actions

export default clientSlice.reducer