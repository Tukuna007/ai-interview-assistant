// src/store/slices/candidateSlice.js
import { createSlice } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

const candidateSlice = createSlice({
  name: 'candidates',
  initialState: {
    candidates: [],
    currentCandidate: null
  },
  reducers: {
    createCandidate: (state, action) => {
      const newCandidate = {
        id: uuidv4(),
        name: '',
        email: '',
        phone: '',
        resumeText: '',
        status: 'pending', // pending, in-progress, completed
        score: 0,
        summary: '',
        answers: [],
        createdAt: new Date().toISOString(),
        ...action.payload
      };
      state.candidates.push(newCandidate);
      state.currentCandidate = newCandidate;
    },
    updateCandidate: (state, action) => {
      const { id, updates } = action.payload;
      const candidateIndex = state.candidates.findIndex(c => c.id === id);
      if (candidateIndex >= 0) {
        state.candidates[candidateIndex] = { ...state.candidates[candidateIndex], ...updates };
        if (state.currentCandidate?.id === id) {
          state.currentCandidate = state.candidates[candidateIndex];
        }
      }
    },
    setCurrentCandidate: (state, action) => {
      state.currentCandidate = action.payload;
    },
    addAnswer: (state, action) => {
      const { candidateId, answer } = action.payload;
      const candidate = state.candidates.find(c => c.id === candidateId);
      if (candidate) {
        candidate.answers.push(answer);
      }
    }
  }
});

export const { createCandidate, updateCandidate, setCurrentCandidate, addAnswer } = candidateSlice.actions;
export default candidateSlice.reducer;
