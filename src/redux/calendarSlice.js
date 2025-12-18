import { createSlice } from '@reduxjs/toolkit';
import metricsData from '../data/metricsData.json';

const initialState = {
  metricsData: metricsData,
  selectedDate: null,
  isPopupOpen: false,
  selectedDateData: null,
  hasData: false,
};

const calendarSlice = createSlice({
  name: 'calendar',
  initialState,
  reducers: {
    selectDate: (state, action) => {
      const dateKey = action.payload;
      state.selectedDate = dateKey;

      // Check if data exists for the selected date
      if (state.metricsData[dateKey]) {
        state.selectedDateData = state.metricsData[dateKey];
        state.hasData = true;
      } else {
        state.selectedDateData = null;
        state.hasData = false;
      }
      state.isPopupOpen = true;
    },
    closePopup: (state) => {
      state.isPopupOpen = false;
      state.selectedDate = null;
      state.selectedDateData = null;
      state.hasData = false;
    },
    setMetricsData: (state, action) => {
      state.metricsData = action.payload;
    },
  },
});

export const { selectDate, closePopup, setMetricsData } = calendarSlice.actions;

// Selectors
export const selectMetricsData = (state) => state.calendar.metricsData;
export const selectSelectedDate = (state) => state.calendar.selectedDate;
export const selectIsPopupOpen = (state) => state.calendar.isPopupOpen;
export const selectSelectedDateData = (state) => state.calendar.selectedDateData;
export const selectHasData = (state) => state.calendar.hasData;

// Get all dates that have data
export const selectDatesWithData = (state) => Object.keys(state.calendar.metricsData);

export default calendarSlice.reducer;
