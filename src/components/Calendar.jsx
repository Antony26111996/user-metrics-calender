import React, { useState, useCallback, useMemo } from 'react';
import { Calendar as BigCalendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import { useDispatch, useSelector } from 'react-redux';
import { selectDate, selectDatesWithData, openAddDataModal } from '../redux/calendarSlice';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import './Calendar.css';

// Setup moment localizer for react-big-calendar
const localizer = momentLocalizer(moment);

const Calendar = () => {
  const dispatch = useDispatch();
  const datesWithData = useSelector(selectDatesWithData);

  // State for calendar navigation and view
  const [currentDate, setCurrentDate] = useState(new Date());
  const [currentView, setCurrentView] = useState('month');

  // Convert date string (DD-MM-YYYY) to Date object
  const parseDateString = (dateStr) => {
    const [day, month, year] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day);
  };

  // Get all dates that have data as Date objects
  const highlightedDates = useMemo(() => {
    return datesWithData.map(dateStr => parseDateString(dateStr));
  }, [datesWithData]);

  // Check if a date has data
  const hasDataForDate = useCallback((date) => {
    return highlightedDates.some(
      highlightedDate =>
        highlightedDate.getDate() === date.getDate() &&
        highlightedDate.getMonth() === date.getMonth() &&
        highlightedDate.getFullYear() === date.getFullYear()
    );
  }, [highlightedDates]);

  // Format date to DD-MM-YYYY string
  const formatDateToString = (date) => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  // Handle date selection
  const handleSelectSlot = useCallback((slotInfo) => {
    const dateKey = formatDateToString(slotInfo.start);
    dispatch(selectDate(dateKey));
  }, [dispatch]);

  // Handle navigation (Today, Back, Next buttons)
  const handleNavigate = useCallback((newDate) => {
    setCurrentDate(newDate);
  }, []);

  // Handle view change (Month, Week, Day buttons)
  const handleViewChange = useCallback((newView) => {
    setCurrentView(newView);
  }, []);

  // Handle Add Data button click
  const handleAddData = () => {
    dispatch(openAddDataModal(null));
  };

  // Custom day cell styling to highlight dates with data
  const dayPropGetter = useCallback((date) => {
    if (hasDataForDate(date)) {
      return {
        className: 'has-data',
        style: {
          backgroundColor: '#e6f3ff',
        },
      };
    }
    return {};
  }, [hasDataForDate]);

  // Create events from dates with data (for visual indicators)
  const events = useMemo(() => {
    return datesWithData.map(dateStr => {
      const date = parseDateString(dateStr);
      return {
        title: 'Data Available',
        start: date,
        end: date,
        allDay: true,
      };
    });
  }, [datesWithData]);

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <div className="header-content">
          <h1 className="calendar-title">User Metrics Calendar</h1>
          <p className="calendar-subtitle">Click on any date to view user metrics</p>
        </div>
        <button className="add-data-btn" onClick={handleAddData}>
          + Add Data
        </button>
      </div>
      <BigCalendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 600 }}
        selectable
        date={currentDate}
        view={currentView}
        onNavigate={handleNavigate}
        onView={handleViewChange}
        onSelectSlot={handleSelectSlot}
        onSelectEvent={(event) => {
          const dateKey = formatDateToString(event.start);
          dispatch(selectDate(dateKey));
        }}
        dayPropGetter={dayPropGetter}
        views={['month', 'week', 'day']}
        popup
      />
      <div className="calendar-legend">
        <div className="legend-item">
          <div className="legend-color data-available"></div>
          <span>Data Available</span>
        </div>
        <div className="legend-item">
          <div className="legend-color today"></div>
          <span>Today</span>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
