import React, { useCallback, useMemo } from 'react';
import { Calendar as BigCalendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import { useDispatch, useSelector } from 'react-redux';
import { selectDate, selectDatesWithData } from '../redux/calendarSlice';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import './Calendar.css';

// Setup moment localizer for react-big-calendar
const localizer = momentLocalizer(moment);

const Calendar = () => {
  const dispatch = useDispatch();
  const datesWithData = useSelector(selectDatesWithData);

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
      <h1 className="calendar-title">User Metrics Calendar</h1>
      <p className="calendar-subtitle">Click on any date to view user metrics. Highlighted dates have data available.</p>
      <BigCalendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 600 }}
        selectable
        onSelectSlot={handleSelectSlot}
        onSelectEvent={(event) => {
          const dateKey = formatDateToString(event.start);
          dispatch(selectDate(dateKey));
        }}
        dayPropGetter={dayPropGetter}
        views={['month', 'week', 'day']}
        defaultView="month"
        popup
      />
    </div>
  );
};

export default Calendar;
