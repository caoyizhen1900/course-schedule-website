'use client';

import React from 'react';
import { Course } from '@/types/course';

interface CourseCardProps {
  course: Course;
  onEdit: () => void;
  onDelete: () => void;
  onClose: () => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, onEdit, onDelete, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-xl">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-xl font-bold">Course Details</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="space-y-4">
          <div>
            <div className="text-sm font-medium text-gray-500 mb-1">Name</div>
            <div className="text-lg font-semibold">{course.name}</div>
          </div>
          
          <div>
            <div className="text-sm font-medium text-gray-500 mb-1">Teacher</div>
            <div>{course.teacher || 'N/A'}</div>
          </div>
          
          <div>
            <div className="text-sm font-medium text-gray-500 mb-1">Room</div>
            <div>{course.room || 'N/A'}</div>
          </div>
          
          <div>
            <div className="text-sm font-medium text-gray-500 mb-1">Day</div>
            <div>{['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][course.day]}</div>
          </div>
          
          <div>
            <div className="text-sm font-medium text-gray-500 mb-1">Time</div>
            <div>{course.startTime} - {course.endTime}</div>
          </div>
          
          <div>
            <div className="text-sm font-medium text-gray-500 mb-1">Color</div>
            <div className="flex items-center">
              <div 
                className="w-6 h-6 rounded-full mr-2"
                style={{ backgroundColor: course.color }}
              ></div>
              <div>{course.color}</div>
            </div>
          </div>
        </div>
        
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onEdit}
            className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition-colors"
          >
            Edit
          </button>
          <button
            onClick={onDelete}
            className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
