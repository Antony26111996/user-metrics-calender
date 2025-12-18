import { createSlice, createSelector } from '@reduxjs/toolkit';
import defaultMetricsData from '../data/metricsData.json';

// Load user data from localStorage
const loadUserDataFromStorage = () => {
  try {
    const savedData = localStorage.getItem('userMetricsData');
    return savedData ? JSON.parse(savedData) : {};
  } catch (error) {
    console.error('Error loading data from localStorage:', error);
    return {};
  }
};

// Save user data to localStorage
const saveUserDataToStorage = (data) => {
  try {
    localStorage.setItem('userMetricsData', JSON.stringify(data));
  } catch (error) {
    console.error('Error saving data to localStorage:', error);
  }
};

// Merge default data with user data (user data takes priority)
const mergeData = (defaultData, userData) => {
  return { ...defaultData, ...userData };
};

// Initial user data from localStorage
const initialUserData = loadUserDataFromStorage();

const initialState = {
  defaultData: defaultMetricsData,
  userData: initialUserData,
  metricsData: mergeData(defaultMetricsData, initialUserData),
  selectedDate: null,
  isPopupOpen: false,
  selectedDateData: null,
  hasData: false,
  isAddDataModalOpen: false,
  addDataDate: null,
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
    openAddDataModal: (state, action) => {
      state.addDataDate = action.payload || null;
      state.isAddDataModalOpen = true;
    },
    closeAddDataModal: (state) => {
      state.isAddDataModalOpen = false;
      state.addDataDate = null;
    },
    addUserData: (state, action) => {
      const { date, data } = action.payload;

      // Add to user data
      state.userData[date] = data;

      // Update merged metrics data
      state.metricsData = mergeData(state.defaultData, state.userData);

      // Save to localStorage
      saveUserDataToStorage(state.userData);

      // Close modal
      state.isAddDataModalOpen = false;
      state.addDataDate = null;
    },
    deleteUserData: (state, action) => {
      const dateKey = action.payload;

      // Only delete if it's user data (not default data)
      if (state.userData[dateKey]) {
        delete state.userData[dateKey];

        // Update merged metrics data
        state.metricsData = mergeData(state.defaultData, state.userData);

        // Save to localStorage
        saveUserDataToStorage(state.userData);
      }
    },
    clearAllUserData: (state) => {
      state.userData = {};
      state.metricsData = { ...state.defaultData };
      localStorage.removeItem('userMetricsData');
    },
  },
});

export const {
  selectDate,
  closePopup,
  openAddDataModal,
  closeAddDataModal,
  addUserData,
  deleteUserData,
  clearAllUserData,
} = calendarSlice.actions;

// Selectors
export const selectMetricsData = (state) => state.calendar.metricsData;
export const selectSelectedDate = (state) => state.calendar.selectedDate;
export const selectIsPopupOpen = (state) => state.calendar.isPopupOpen;
export const selectSelectedDateData = (state) => state.calendar.selectedDateData;
export const selectHasData = (state) => state.calendar.hasData;
export const selectIsAddDataModalOpen = (state) => state.calendar.isAddDataModalOpen;
export const selectAddDataDate = (state) => state.calendar.addDataDate;
export const selectUserData = (state) => state.calendar.userData;
export const selectDefaultData = (state) => state.calendar.defaultData;

// Get all dates that have data (memoized to prevent unnecessary re-renders)
export const selectDatesWithData = createSelector(
  [selectMetricsData],
  (metricsData) => Object.keys(metricsData)
);

// Check if a date has user data (not default)
export const selectIsUserData = (state, dateKey) => !!state.calendar.userData[dateKey];

export default calendarSlice.reducer;
