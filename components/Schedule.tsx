'use client';

import React from 'react';
import { Course, defaultTimeSlots, daysOfWeek } from '@/types/course';

interface ScheduleProps {
  courses: Course[];
  onCourseClick: (course: Course) => void;
}

const Schedule: React.FC<ScheduleProps> = ({ courses, onCourseClick }) => {
  // Calculate course position and height based on time
  const getCoursePosition = (course: Course) => {
    const [startHour, startMinute] = course.startTime.split(':').map(Number);
    const [endHour, endMinute] = course.endTime.split(':').map(Number);
    
    // Convert time to minutes since 00:00
    const startTotalMinutes = startHour * 60 + startMinute;
    const endTotalMinutes = endHour * 60 + endMinute;
    const duration = endTotalMinutes - startTotalMinutes;
    
    // Calculate position relative to 08:00 (first slot)
    const offset = startTotalMinutes - (8 * 60);
    
    return {
      top: `${(offset / 5) + 5}px`, // 5px per minute
      height: `${(duration / 5)}px`
    };
  };

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow-md p-4">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th className="border p-2 bg-gray-50 text-left w-24"></th>
            {daysOfWeek.map((day, index) => (
              <th key={index} className="border p-2 bg-gray-50 text-center">
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {defaultTimeSlots.map((slot, slotIndex) => (
            <tr key={slot.id} className="border-b">
              <td className="border p-2 bg-gray-50 text-center">
                {slot.startTime}<br/>
                <span className="text-xs text-gray-500">{slot.endTime}</span>
              </td>
              {daysOfWeek.map((day, dayIndex) => (
                <td 
                  key={dayIndex} 
                  className="border relative min-h-[60px] p-1"
                  style={{ height: '70px' }}
                >
                  {/* Render courses for this day and time slot */}
                  {courses
                    .filter(course => course.day === dayIndex)
                    .map(course => {
                      const position = getCoursePosition(course);
                      return (
                        <div
                          key={course.id}
                          className="absolute left-1 right-1 rounded-md p-1 text-xs cursor-pointer shadow-sm border border-opacity-20"
                          style={{
                            ...position,
                            backgroundColor: course.color,
                            borderColor: course.color,
                            zIndex: 10
                          }}
                          onClick={() => onCourseClick(course)}
                        >
                          <div className="font-bold truncate">{course.name}</div>
                          <div className="truncate">{course.teacher}</div>
                          <div className="text-xs truncate">{course.room}</div>
                        </div>
                      );
                    })}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Schedule;
