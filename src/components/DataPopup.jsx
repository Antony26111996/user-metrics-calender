import React, { useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import {
  selectIsPopupOpen,
  selectSelectedDate,
  selectSelectedDateData,
  selectHasData,
  closePopup,
} from '../redux/calendarSlice';
import './DataPopup.css';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const DataPopup = () => {
  const dispatch = useDispatch();
  const isPopupOpen = useSelector(selectIsPopupOpen);
  const selectedDate = useSelector(selectSelectedDate);
  const selectedDateData = useSelector(selectSelectedDateData);
  const hasData = useSelector(selectHasData);

  // Prepare chart data from selected date data
  const chartData = useMemo(() => {
    if (!selectedDateData || !hasData) {
      return null;
    }

    // Extract user names and values from the data array
    const labels = selectedDateData.map((item) => Object.keys(item)[0]);
    const values = selectedDateData.map((item) => Object.values(item)[0]);

    // Google standard colors for each bar
    const backgroundColors = [
      '#4285f4', // Google Blue
      '#34a853', // Google Green
      '#fbbc04', // Google Yellow
      '#ea4335', // Google Red
      '#9c27b0', // Purple
      '#00acc1', // Cyan
    ];

    const borderColors = [
      '#1a73e8',
      '#1e8e3e',
      '#f9a825',
      '#d93025',
      '#7b1fa2',
      '#00838f',
    ];

    return {
      labels,
      datasets: [
        {
          label: 'User Metrics',
          data: values,
          backgroundColor: backgroundColors.slice(0, values.length),
          borderColor: borderColors.slice(0, values.length),
          borderWidth: 2,
          borderRadius: 6,
        },
      ],
    };
  }, [selectedDateData, hasData]);

  // Chart options - Google style
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'User Metrics',
        font: {
          size: 14,
          weight: '500',
          family: "'Google Sans', 'Roboto', sans-serif",
        },
        color: '#202124',
        padding: {
          bottom: 20,
        },
      },
      tooltip: {
        backgroundColor: '#202124',
        titleFont: {
          size: 13,
          family: "'Google Sans', 'Roboto', sans-serif",
        },
        bodyFont: {
          size: 12,
          family: "'Google Sans', 'Roboto', sans-serif",
        },
        padding: 10,
        cornerRadius: 4,
        displayColors: true,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 11,
            weight: '500',
            family: "'Google Sans', 'Roboto', sans-serif",
          },
          color: '#5f6368',
        },
        border: {
          display: false,
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: '#e0e0e0',
          drawBorder: false,
        },
        ticks: {
          font: {
            size: 11,
            family: "'Google Sans', 'Roboto', sans-serif",
          },
          color: '#5f6368',
          stepSize: 2,
          padding: 8,
        },
        border: {
          display: false,
        },
      },
    },
  };

  // Handle close popup
  const handleClose = () => {
    dispatch(closePopup());
  };

  // Handle overlay click (close when clicking outside)
  const handleOverlayClick = (e) => {
    if (e.target.classList.contains('popup-overlay')) {
      handleClose();
    }
  };

  // Don't render if popup is not open
  if (!isPopupOpen) {
    return null;
  }

  return (
    <div className="popup-overlay" onClick={handleOverlayClick}>
      <div className="popup-container">
        <button className="popup-close-btn" onClick={handleClose}>
          &times;
        </button>

        <div className="popup-header">
          <h2>Date: {selectedDate}</h2>
        </div>

        <div className="popup-content">
          {hasData && chartData ? (
            <div className="chart-container">
              <Bar data={chartData} options={chartOptions} />
            </div>
          ) : (
            <div className="no-data-warning">
              <div className="warning-icon">&#9888;</div>
              <h3>No Data Found</h3>
              <p>No data found for the selected date: <strong>{selectedDate}</strong></p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DataPopup;
