import { createSlice } from "@reduxjs/toolkit";
import { defaultQuestions } from "../../data/questions.js";

const gameSlice = createSlice({
    name: "Game",
    initialState: {
        teams: [
            { id: 1, name: "Team 1", score: 0 },
            { id: 2, name: "Team 2", score: 0 },
        ],
        questions: defaultQuestions,
        selectedQuestion: null,
        currentTeam: 0,
        showAnswer: false
    },
    reducers: {
        setSelectedQuestion: (state, action) => {
            state.selectedQuestion = action.payload;
            state.showAnswer = false;
        },

        showAnswer: (state) => {
            state.showAnswer = true;
        },

        markAsCorrect: (state) => {
            state.teams[state.currentTeam].score += state.selectedQuestion.points;
            state.currentTeam = state.currentTeam === 0 ? 1 : 0;
            state.selectedQuestion = null;
        },

        markAsWrong: (state) => {
            state.currentTeam = state.currentTeam === 0 ? 1 : 0;
            state.selectedQuestion = null;
        }
    },
});

export const {
    setSelectedQuestion,
    markAsCorrect,
    markAsWrong,
    showAnswer
} = gameSlice.actions;

export default gameSlice.reducer;