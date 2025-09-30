import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    status:false,
    userData:null
};

function login(state,action){
    state.status=true;
    state.userData = action.payload.userData;
}
function logout(state,action){
    state.status=false;
    state.userData = null;
}

const authSlice = createSlice({
    name:"auth",
    initialState,
    reducers:{
        loginUser:login,
        logoutUser:logout
    }
});

export const {loginUser,logoutUser} = authSlice.actions;
export default authSlice.reducer;
