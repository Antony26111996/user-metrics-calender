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

    // Generate colors for each bar
    const backgroundColors = [
      'rgba(74, 144, 217, 0.8)',
      'rgba(80, 200, 120, 0.8)',
      'rgba(255, 159, 64, 0.8)',
      'rgba(255, 99, 132, 0.8)',
      'rgba(153, 102, 255, 0.8)',
      'rgba(255, 205, 86, 0.8)',
    ];

    const borderColors = [
      'rgba(74, 144, 217, 1)',
      'rgba(80, 200, 120, 1)',
      'rgba(255, 159, 64, 1)',
      'rgba(255, 99, 132, 1)',
      'rgba(153, 102, 255, 1)',
      'rgba(255, 205, 86, 1)',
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

  // Chart options
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: `User Metrics for ${selectedDate}`,
        font: {
          size: 16,
          weight: 'bold',
        },
        color: '#333',
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleFont: {
          size: 14,
        },
        bodyFont: {
          size: 13,
        },
        padding: 12,
        cornerRadius: 8,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 12,
            weight: '500',
          },
          color: '#555',
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        },
        ticks: {
          font: {
            size: 12,
          },
          color: '#555',
          stepSize: 1,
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
