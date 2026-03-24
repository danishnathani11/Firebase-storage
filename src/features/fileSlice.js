// fileSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { storage } from "../firebase/firebaseConfig";
import { ref, uploadBytes, getDownloadURL, listAll, deleteObject } from "firebase/storage";

// Upload File
export const uploadFile = createAsyncThunk(
  "files/uploadFile",
  async (file) => {
    const storageRef = ref(storage, `documents/${file.name}`);
    await uploadBytes(storageRef, file);
    const url = await getDownloadURL(storageRef);

    return {
      name: file.name,
      url,
      type: file.type,
      size: file.size,
      date: new Date().toLocaleString(),
    };
  }
);

// Fetch Files
export const fetchFiles = createAsyncThunk(
  "files/fetchFiles",
  async () => {
    const folderRef = ref(storage, "documents/");
    const res = await listAll(folderRef);

    const files = await Promise.all(
      res.items.map(async (item) => {
        const url = await getDownloadURL(item);
        return { name: item.name, url };
      })
    );

    return files;
  }
);

// Delete File
export const deleteFile = createAsyncThunk(
  "files/deleteFile",
  async (fileName) => {
    const fileRef = ref(storage, `documents/${fileName}`);
    await deleteObject(fileRef);
    return fileName;
  }
);

const fileSlice = createSlice({
  name: "files",
  initialState: {
    files: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(uploadFile.fulfilled, (state, action) => {
        state.files.push(action.payload);
      })
      .addCase(fetchFiles.fulfilled, (state, action) => {
        state.files = action.payload;
      })
      .addCase(deleteFile.fulfilled, (state, action) => {
        state.files = state.files.filter((file) => file.name !== action.payload);
      });
  },
});

export default fileSlice.reducer;