import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Grid } from 'lucide-react';

interface Event {
  id: number;
  name: string;
  date: string;
  time: string;
  creator: string;
  location: string;
  description: string;
  category: string;
  attendees: number;
  featured: boolean;
  image?: string;
  house: 'Phoenix' | 'Faerie' | 'Unicorn' | 'Thunderbird';
  link?: string;
}

interface CalendarProps {
  events: Event[];
  onDateClick: (date: string, events: Event[]) => void;
}

type ViewMode = 'month' | 'year';

const Calendar: React.FC<CalendarProps> = ({ events, onDateClick }) => {
  const [currentYear, setCurrentYear] = useState(2024);
  const [currentMonth, setCurrentMonth] = useState(1); // February (0-indexed)
  const [viewMode, setViewMode] = useState<ViewMode>('month');

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay();
  };

  const getEventsForDate = (date: string) => {
    return events.filter(event => event.date === date);
  };

  const formatDate = (year: number, month: number, day: number) => {
    const monthStr = String(month + 1).padStart(2, '0');
    const dayStr = String(day).padStart(2, '0');
    return `${year}-${monthStr}-${dayStr}`;
  };

  const houseColors = {
    Faerie: 'bg-green-500',
    Phoenix: 'bg-red-500',
    Thunderbird: 'bg-yellow-500',
    Unicorn: 'bg-purple-500'
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    if (direction === 'next') {
      if (currentMonth === 11) {
        setCurrentMonth(0);
        setCurrentYear(prev => prev + 1);
      } else {
        setCurrentMonth(prev => prev + 1);
      }
    } else {
      if (currentMonth === 0) {
        setCurrentMonth(11);
        setCurrentYear(prev => prev - 1);
      } else {
        setCurrentMonth(prev => prev - 1);
      }
    }
  };

  const renderMonthView = () => {
    const daysInMonth = getDaysInMonth(currentMonth, currentYear);
    const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
    const days = [];

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(
        <div key={`empty-${i}`} className="h-16 w-full"></div>
      );
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateString = formatDate(currentYear, currentMonth, day);
      const dayEvents = getEventsForDate(dateString);
      const hasEvents = dayEvents.length > 0;
      const today = new Date();
      const isToday = today.getFullYear() === currentYear && 
                     today.getMonth() === currentMonth && 
                     today.getDate() === day;

      days.push(
        <motion.div
          key={day}
          className={`h-16 w-full p-2 cursor-pointer border border-gray-600 relative transition-all duration-200 ${
            hasEvents 
              ? 'bg-gradient-to-br from-orange-900 to-yellow-900 hover:from-orange-800 hover:to-yellow-800' 
              : 'bg-gray-800 hover:bg-gray-700'
          } ${isToday ? 'ring-2 ring-yellow-400' : ''}`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => hasEvents && onDateClick(dateString, dayEvents)}
        >
          <div className={`pixel-font text-sm ${isToday ? 'text-yellow-400 font-bold' : 'text-white'}`}>
            {day}
          </div>
          {hasEvents && (
            <div className="absolute bottom-1 left-1 flex flex-wrap gap-0.5">
              {dayEvents.slice(0, 4).map((event, index) => (
                <div
                  key={event.id}
                  className={`w-2 h-2 rounded-sm ${
                    houseColors[event.house]
                  }`}
                  title={`${event.name} (${event.house} House)`}
                />
              ))}
              {dayEvents.length > 4 && (
                <div className="w-2 h-2 rounded-sm bg-gray-400 text-xs flex items-center justify-center text-white">
                  +
                </div>
              )}
            </div>
          )}
          {dayEvents.length > 0 && (
            <div className="absolute top-1 right-1 text-xs text-yellow-400 font-bold">
              {dayEvents.length}
            </div>
          )}
        </motion.div>
      );
    }

    return (
      <div className="max-w-5xl mx-auto">
        <div className="modern-pixel-card bg-gray-900 p-6">
          {/* Month Header */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => navigateMonth('prev')}
              className="modern-pixel-btn bg-orange-600 hover:bg-orange-500 text-white p-3"
            >
              <ChevronLeft size={20} />
            </button>
            
            <h2 className="pixel-font text-2xl text-white">
              {months[currentMonth]} {currentYear}
            </h2>
            
            <button
              onClick={() => navigateMonth('next')}
              className="modern-pixel-btn bg-orange-600 hover:bg-orange-500 text-white p-3"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Weekday headers */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {weekdays.map(day => (
              <div key={day} className="h-10 flex items-center justify-center pixel-font text-sm text-gray-400 bg-gray-800 border border-gray-600">
                {day}
              </div>
            ))}
          </div>
          
          {/* Calendar days */}
          <div className="grid grid-cols-7 gap-1">
            {days}
          </div>
        </div>
      </div>
    );
  };

  const renderYearView = () => {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {months.map((monthName, monthIndex) => {
          const daysInMonth = getDaysInMonth(monthIndex, currentYear);
          const firstDay = getFirstDayOfMonth(monthIndex, currentYear);
          const days = [];

          // Empty cells for days before the first day of the month
          for (let i = 0; i < firstDay; i++) {
            days.push(
              <div key={`empty-${i}`} className="h-6 w-6"></div>
            );
          }

          // Days of the month
          for (let day = 1; day <= daysInMonth; day++) {
            const dateString = formatDate(currentYear, monthIndex, day);
            const dayEvents = getEventsForDate(dateString);
            const hasEvents = dayEvents.length > 0;

            days.push(
              <motion.div
                key={day}
                className={`h-6 w-6 flex items-center justify-center text-xs cursor-pointer relative ${
                  hasEvents 
                    ? 'bg-gradient-to-br from-orange-600 to-yellow-600 text-white font-bold rounded-sm' 
                    : 'hover:bg-gray-700 text-gray-300 rounded-sm'
                }`}
                whileHover={{ scale: hasEvents ? 1.2 : 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => hasEvents && onDateClick(dateString, dayEvents)}
              >
                <span className="relative z-10">{day}</span>
                {hasEvents && (
                  <div className="absolute -bottom-0.5 -right-0.5 flex gap-0.5">
                    {dayEvents.slice(0, 2).map((event, index) => (
                      <div
                        key={event.id}
                        className={`w-1 h-1 rounded-full ${
                          houseColors[event.house]
                        }`}
                        title={`${event.house} House`}
                      />
                    ))}
                    {dayEvents.length > 2 && (
                      <div className="w-1 h-1 rounded-full bg-gray-400" />
                    )}
                  </div>
                )}
              </motion.div>
            );
          }

          return (
            <motion.div
              key={monthIndex}
              className="modern-pixel-card bg-gray-900 p-4"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: monthIndex * 0.03 }}
            >
              <h3 className="pixel-font text-sm text-center mb-3 text-orange-400">
                {monthName}
              </h3>
              
              {/* Weekday headers */}
              <div className="grid grid-cols-7 gap-0.5 mb-2">
                {weekdays.map(day => (
                  <div key={day} className="h-4 flex items-center justify-center text-xs text-gray-500">
                    {day.charAt(0)}
                  </div>
                ))}
              </div>
              
              {/* Calendar days */}
              <div className="grid grid-cols-7 gap-0.5">
                {days}
              </div>
            </motion.div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4">
      {/* View Mode Toggle & Navigation */}
      <motion.div 
        className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* View Mode Toggle */}
        <div className="flex bg-gray-800 rounded-lg p-1 modern-pixel-border">
          <button
            onClick={() => setViewMode('month')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all duration-200 ${
              viewMode === 'month'
                ? 'bg-orange-600 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <CalendarIcon size={16} />
            <span className="pixel-font text-xs">MONTH</span>
          </button>
          <button
            onClick={() => setViewMode('year')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all duration-200 ${
              viewMode === 'year'
                ? 'bg-orange-600 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Grid size={16} />
            <span className="pixel-font text-xs">YEAR</span>
          </button>
        </div>

        {/* Year Navigation (for year view) */}
        {viewMode === 'year' && (
          <div className="flex items-center gap-4">
            <button
              onClick={() => setCurrentYear(prev => prev - 1)}
              className="modern-pixel-btn bg-orange-600 hover:bg-orange-500 text-white p-2"
            >
              <ChevronLeft size={16} />
            </button>
            
            <h2 className="pixel-font text-xl text-white min-w-[80px] text-center">
              {currentYear}
            </h2>
            
            <button
              onClick={() => setCurrentYear(prev => prev + 1)}
              className="modern-pixel-btn bg-orange-600 hover:bg-orange-500 text-white p-2"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </motion.div>

      {/* Calendar Content */}
      <motion.div
        key={viewMode}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {viewMode === 'month' ? renderMonthView() : renderYearView()}
      </motion.div>

      {/* Legend */}
      <motion.div 
        className="mt-8 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <div className="modern-pixel-card bg-gray-900 p-6 inline-block">
          <h4 className="pixel-font text-sm mb-4 text-white">FPT Houses</h4>
          <div className="flex flex-wrap justify-center gap-4 text-xs">
            {Object.entries(houseColors).map(([house, color]) => (
              <div key={house} className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-sm ${color}`}></div>
                <span className="text-gray-300">{house}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-3 text-center">
            Each dot represents an event hosted by that house
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Calendar;
