import React, { useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Clock, MapPin, Users } from 'lucide-react';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';
import { useApp } from '../contexts/hooks';
import Card from '../components/Card';

const SportsCalendar = () => {
  const { data } = useApp();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Get all matches and events
  const allEvents = [
    ...data.liveMatches.map(match => ({
      ...match,
      type: 'live',
      date: new Date(),
      time: match.time
    })),
    ...data.upcomingMatches.map(match => ({
      ...match,
      type: 'upcoming',
      date: new Date(match.date),
      time: match.time
    }))
  ];

  const getEventsForDate = (date) => {
    return allEvents.filter(event =>
      isSameDay(new Date(event.date), date)
    );
  };

  const selectedDateEvents = getEventsForDate(selectedDate);

  const renderCalendar = () => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const dateFormat = "d";
    const rows = [];
    let days = [];
    let day = startDate;

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const cloneDay = day;
        const dayEvents = getEventsForDate(day);
        const isSelected = isSameDay(day, selectedDate);
        const isToday = isSameDay(day, new Date());
        const isCurrentMonth = isSameMonth(day, monthStart);

        days.push(
          <div
            key={day.toString()}
            className={`min-h-[80px] p-2 border border-gray-200 dark:border-gray-700 cursor-pointer transition-colors duration-200 ${
              !isCurrentMonth
                ? 'text-gray-400 dark:text-gray-600 bg-gray-50 dark:bg-gray-800/50'
                : isSelected
                ? 'bg-primary-100 dark:bg-primary-900/20 border-primary-300 dark:border-primary-700'
                : isToday
                ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-300 dark:border-blue-700'
                : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'
            }`}
            onClick={() => setSelectedDate(cloneDay)}
          >
            <div className={`text-sm font-medium mb-1 ${
              isSelected ? 'text-primary-700 dark:text-primary-300' :
              isToday ? 'text-blue-700 dark:text-blue-300' :
              isCurrentMonth ? 'text-gray-900 dark:text-white' : 'text-gray-400 dark:text-gray-600'
            }`}>
              {format(day, dateFormat)}
            </div>

            {dayEvents.length > 0 && (
              <div className="space-y-1">
                {dayEvents.slice(0, 2).map((event, index) => (
                  <div
                    key={index}
                    className={`text-xs px-1 py-0.5 rounded text-white font-medium ${
                      event.type === 'live' ? 'bg-red-500' : 'bg-green-500'
                    }`}
                    title={`${event.homeTeam.name} vs ${event.awayTeam.name}`}
                  >
                    {event.homeTeam.name.split(' ')[0]} vs {event.awayTeam.name.split(' ')[0]}
                  </div>
                ))}
                {dayEvents.length > 2 && (
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    +{dayEvents.length - 2} more
                  </div>
                )}
              </div>
            )}
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div key={day.toString()} className="grid grid-cols-7">
          {days}
        </div>
      );
      days = [];
    }
    return <div className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden">{rows}</div>;
  };

  const nextMonth = () => {
    setCurrentDate(addMonths(currentDate, 1));
  };

  const prevMonth = () => {
    setCurrentDate(subMonths(currentDate, 1));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center space-x-2">
            <Calendar className="w-8 h-8 text-blue-500" />
            <span>Sports Calendar</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Schedule of upcoming matches and events
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2">
          <Card>
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={prevMonth}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                {format(currentDate, 'MMMM yyyy')}
              </h2>

              <button
                onClick={nextMonth}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Days of Week Header */}
            <div className="grid grid-cols-7 mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="p-2 text-center text-sm font-medium text-gray-500 dark:text-gray-400">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            {renderCalendar()}
          </Card>
        </div>

        {/* Selected Date Events */}
        <div>
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              {format(selectedDate, 'EEEE, MMMM d, yyyy')}
            </h3>

            {selectedDateEvents.length > 0 ? (
              <div className="space-y-4">
                {selectedDateEvents.map((event, index) => (
                  <div key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        event.type === 'live'
                          ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                          : 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                      }`}>
                        {event.type === 'live' ? 'LIVE' : 'UPCOMING'}
                      </span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {event.league}
                      </span>
                    </div>

                    <div className="space-y-2 mb-3">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{event.homeTeam.name}</span>
                        <span className="text-lg font-bold">-</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{event.awayTeam.name}</span>
                        <span className="text-lg font-bold">-</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <span>{event.stadium}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Calendar className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  No events scheduled for this date
                </p>
              </div>
            )}
          </Card>

          {/* Quick Stats */}
          <Card className="mt-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              This Month
            </h3>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Total Matches</span>
                <span className="font-medium">{allEvents.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Live Matches</span>
                <span className="font-medium text-red-500">
                  {allEvents.filter(e => e.type === 'live').length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Upcoming</span>
                <span className="font-medium text-green-500">
                  {allEvents.filter(e => e.type === 'upcoming').length}
                </span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SportsCalendar;
