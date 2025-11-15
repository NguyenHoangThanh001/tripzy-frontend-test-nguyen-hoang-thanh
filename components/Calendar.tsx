import React, { useState } from 'react';

interface CalendarProps {
  onDateSelect?: (date: Date) => void;
}

const Calendar: React.FC<CalendarProps> = ({ onDateSelect }) => {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 11)); // December 2025

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    const firstDay = new Date(year, month, 1).getDay();
    return firstDay === 0 ? 6 : firstDay - 1; // Convert to Monday = 0
  };

  const generateCalendar = (year: number, month: number) => {
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const days = [];

    // Empty cells for days before the first day of month
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }

    return days;
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const handleDateClick = (day: number, monthOffset: number = 0) => {
    const selectedDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + monthOffset,
      day
    );
    onDateSelect?.(selectedDate);
  };

  const renderMonth = (monthOffset: number = 0) => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth() + monthOffset;
    const actualMonth = month < 0 ? month + 12 : month % 12;
    const actualYear = month < 0 ? year - 1 : month >= 12 ? year + 1 : year;
    
    const days = generateCalendar(actualYear, actualMonth);

    return (
      <div className="calendar-month">
        <div className="calendar-header">
          <h3>{monthNames[actualMonth]} {actualYear}</h3>
        </div>
        <div className="calendar-grid">
          {dayNames.map(day => (
            <div key={day} className="day-header">{day}</div>
          ))}
          {days.map((day, index) => (
            <div
              key={index}
              className={`calendar-day ${day ? 'active' : 'empty'} ${day === 8 || day === 15 || day === 22 || day === 29 ? 'highlighted' : ''}`}
              onClick={() => day && handleDateClick(day, monthOffset)}
            >
              {day}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="calendar-container">
      <div className="calendar-navigation">
        <button onClick={handlePrevMonth} className="nav-button">‹</button>
        <button onClick={handleNextMonth} className="nav-button">›</button>
      </div>
      <div className="calendar-wrapper">
        {renderMonth(0)}
        {renderMonth(1)}
      </div>
      
      <style jsx>{`
        .calendar-container {
          max-width: 600px;
          margin: 0 auto;
          font-family: Arial, sans-serif;
        }
        
        .calendar-navigation {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-bottom: 20px;
        }
        
        .nav-button {
          background: #f0f0f0;
          border: 1px solid #ccc;
          padding: 8px 15px;
          cursor: pointer;
          border-radius: 4px;
        }
        
        .nav-button:hover {
          background: #e0e0e0;
        }
        
        .calendar-wrapper {
          display: flex;
          gap: 20px;
          justify-content: center;
        }
        
        .calendar-month {
          flex: 1;
          max-width: 250px;
        }
        
        .calendar-header {
          text-align: center;
          margin-bottom: 10px;
        }
        
        .calendar-header h3 {
          margin: 0;
          font-size: 16px;
          font-weight: normal;
        }
        
        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 2px;
        }
        
        .day-header {
          text-align: center;
          font-size: 12px;
          padding: 5px;
          font-weight: bold;
          color: #666;
        }
        
        .calendar-day {
          text-align: center;
          padding: 8px;
          font-size: 12px;
          cursor: pointer;
          border-radius: 2px;
        }
        
        .calendar-day.active {
          background: #f9f9f9;
        }
        
        .calendar-day.active:hover {
          background: #e6f3ff;
        }
        
        .calendar-day.highlighted {
          color: #ff4444;
          font-weight: bold;
        }
        
        .calendar-day.empty {
          cursor: default;
        }
        
        @media (max-width: 600px) {
          .calendar-wrapper {
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>
    </div>
  );
};

export default Calendar;
