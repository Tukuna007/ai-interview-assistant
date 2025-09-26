// src/store/slices/interviewSlice.js
import { createSlice } from '@reduxjs/toolkit';

const interviewSlice = createSlice({
  name: 'interview',
  initialState: {
    currentQuestion: null,
    questionIndex: 0,
    timer: 0,
    isTimerActive: false,
    isPaused: false,
    questions: [],
    stage: 'upload', // upload, info-collection, interview, completed
    difficulty: 'easy' // easy, medium, hard
  },
  reducers: {
    setStage: (state, action) => {
      state.stage = action.payload;
    },
    setQuestions: (state, action) => {
      state.questions = action.payload;
    },
    setCurrentQuestion: (state, action) => {
      state.currentQuestion = action.payload;
    },
    nextQuestion: (state) => {
      state.questionIndex += 1;
      if (state.questionIndex < state.questions.length) {
        state.currentQuestion = state.questions[state.questionIndex];
        // Set difficulty based on question index
        if (state.questionIndex < 2) state.difficulty = 'easy';
        else if (state.questionIndex < 4) state.difficulty = 'medium';
        else state.difficulty = 'hard';
        
        // Set timer based on difficulty
        const timers = { easy: 20, medium: 60, hard: 120 };
        state.timer = timers[state.difficulty];
      }
    },
    setTimer: (state, action) => {
      state.timer = action.payload;
    },
    startTimer: (state) => {
      state.isTimerActive = true;
      state.isPaused = false;
    },
    pauseTimer: (state) => {
      state.isTimerActive = false;
      state.isPaused = true;
    },
    resetInterview: (state) => {
      state.currentQuestion = null;
      state.questionIndex = 0;
      state.timer = 0;
      state.isTimerActive = false;
      state.isPaused = false;
      state.questions = [];
      state.stage = 'upload';
      state.difficulty = 'easy';
    }
  }
});

export const { 
  setStage, setQuestions, setCurrentQuestion, nextQuestion, 
  setTimer, startTimer, pauseTimer, resetInterview 
} = interviewSlice.actions;
export default interviewSlice.reducer;
