import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { supabase } from "../../../lib/supabaseConfig";
import { uploadImage } from "../../../services/Helper";

interface product {
  id?: string;
  name: string;
  desc: string;
  image: string;
  price: string;
  created_at?: Date;
}
interface productState {
  products: product[];
  loading: boolean;
  error: null | string;
}

const initialState: productState = {
  products: [],
  loading: false,
  error: null,
};

export const productListThunk = createAsyncThunk(
  "product/list",
  async (_, thunkAPI) => {
    const { data, error } = await supabase.from("Products").select("*");
    if (error) return thunkAPI.rejectWithValue(error.message);
    return data;
  }
);

export const productCreateThunk = createAsyncThunk(
  "product/create",
  async (
    { formValue, productImg }: { formValue: product; productImg: File },
    thunkAPI
  ) => {
    //   console.log("product add thunk", formValue, productImg);
    let imgUrl = null;
    if (productImg) {
      imgUrl = await uploadImage(productImg);
    }

    const { error } = await supabase.from("Products").insert([
      {
        name: formValue.name,
        desc: formValue.desc,
        price: formValue.price,
        image: imgUrl,
      },
    ]);
    if (error) return thunkAPI.rejectWithValue(error.message);
    // console.log("product image", imgUrl);
  }
);

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(productListThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(productListThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
        console.log("FullFiled State", state);
      })
      .addCase(productListThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
    //   add
    builder
      .addCase(productCreateThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(productCreateThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(productCreateThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default productSlice.reducer;
