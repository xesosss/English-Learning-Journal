import { configureStore, createSlice } from "@reduxjs/toolkit";

const wordInitialState = {
  words: [],
  filteredWords: [],
};

const errorInitialState = {
  hasError: false,
  errorMessage: "",
};

const noticeInitialState = {
  hasNotice: false,
  noticeMessage: "",
};

const userInitialState = {
  isLoggedIn: false,
  uid: null,
  email: null,
};

export const wordSlice = createSlice({
  name: "words",
  initialState: wordInitialState,
  reducers: {
    addNewWord(state, action) {
      state.words.push(action.payload);
      state.filteredWords = [...state.words];
    },
    setWords(state, action) {
      state.words = action.payload;
      state.filteredWords = [...action.payload];
    },
    changeWordCategory(state, action) {
      const existingWord = state.words.find(
        (word) => word.id === action.payload.id,
      );
      const existingFilteredWord = state.filteredWords.find(
        (word) => word.id === action.payload.id,
      );

      if (existingWord) {
        existingWord.category = action.payload.category;
      }

      if (existingFilteredWord) {
        existingFilteredWord.category = action.payload.category;
      }
    },
    deleteWord(state, action) {
      state.words = state.words.filter((word) => word.id !== action.payload);
      state.filteredWords = state.filteredWords.filter(
        (word) => word.id !== action.payload,
      );
    },
    searchWord(state, action) {
      const searchTerm = action.payload.trim().toLowerCase();
      state.filteredWords = state.words.filter(
        (word) =>
          word.word.trim().toLowerCase().startsWith(searchTerm) ||
          word.translation.trim().toLowerCase().startsWith(searchTerm),
      );
    },
    resetWords(state) {
      state.filteredWords = [...state.words];
    },
    clearWords(state) {
      state.words = [];
      state.filteredWords = [];
    },
  },
});

export const errorSlice = createSlice({
  name: "error",
  initialState: errorInitialState,
  reducers: {
    addError(state, action) {
      state.hasError = true;
      state.errorMessage = action.payload;
    },
    removeError(state) {
      state.hasError = false;
      state.errorMessage = "";
    },
  },
});

export const noticeSlice = createSlice({
  name: "notice",
  initialState: noticeInitialState,
  reducers: {
    addNotice(state, action) {
      state.hasNotice = true;
      state.noticeMessage = action.payload;
    },
    removeNotice(state) {
      state.hasNotice = false;
      state.noticeMessage = "";
    },
  },
});

export const userSlice = createSlice({
  name: "user",
  initialState: userInitialState,
  reducers: {
    setUser(state, action) {
      state.isLoggedIn = true;
      state.uid = action.payload.uid;
      state.email = action.payload.email;
    },
    clearUser(state) {
      state.isLoggedIn = false;
      state.uid = null;
      state.email = null;
    },
  },
});

const store = configureStore({
  reducer: {
    user: userSlice.reducer,
    words: wordSlice.reducer,
    error: errorSlice.reducer,
    notice: noticeSlice.reducer,
  },
});

export default store;
export const wordsActions = wordSlice.actions;
export const errorActions = errorSlice.actions;
export const noticeActions = noticeSlice.actions;
export const userActions = userSlice.actions;
