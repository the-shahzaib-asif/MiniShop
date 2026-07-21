import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loginUser } from '../api/authApi';

export const userLogin = createAsyncThunk(
    'auth/login',
    async (payload: { username: string, password: string }, { rejectWithValue }) => {
        try {
            const res = await loginUser(payload.username, payload.password);
            await AsyncStorage.setItem('USER_TOKEN',res?.token)
            return res;

        } catch (err: any) {
            return rejectWithValue(err?.response?.data?.message || 'Login Failed');
        }


    }

)

interface AuthState {
    token: string | null;
    user: any | null;
    loading: boolean;
    error: string | null;
}

const initialState: AuthState = {
    token: null,
    user: null,
    loading: false,
    error: null
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {


    },
    extraReducers: (builder) => {
        builder
            .addCase(userLogin.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
        .addCase(userLogin.fulfilled, (state, action) => {
               state.token = action.payload.token;
               state.user = action.payload;
               state.loading = false;
               state.error = null;  
            })
            .addCase(userLogin.rejected,(state, action)=>{
                state.loading=false;
                state.error=action.payload as string;
            })
        }

    });

    export default authSlice.reducer;