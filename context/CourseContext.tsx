'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Course, defaultColors } from '@/types/course';

interface CourseContextType {
  courses: Course[];
  addCourse: (course: Omit<Course, 'id'>) => void;
  updateCourse: (id: string, course: Partial<Course>) => void;
  deleteCourse: (id: string) => void;
  importCourses: (courses: Course[]) => void;
  exportCourses: () => string;
}

const CourseContext = createContext<CourseContextType | undefined>(undefined);

export const CourseProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [courses, setCourses] = useState<Course[]>([]);

  // Load courses from localStorage on initial render
  useEffect(() => {
    const savedCourses = localStorage.getItem('courses');
    if (savedCourses) {
      try {
        setCourses(JSON.parse(savedCourses));
      } catch (error) {
        console.error('Failed to parse saved courses:', error);
      }
    }
  }, []);

  // Save courses to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('courses', JSON.stringify(courses));
  }, [courses]);

  const addCourse = (course: Omit<Course, 'id'>) => {
    const newCourse: Course = {
      ...course,
      id: Date.now().toString(),
      color: course.color || defaultColors[Math.floor(Math.random() * defaultColors.length)]
    };
    setCourses([...courses, newCourse]);
  };

  const updateCourse = (id: string, updatedCourse: Partial<Course>) => {
    setCourses(courses.map(course => 
      course.id === id ? { ...course, ...updatedCourse } : course
    ));
  };

  const deleteCourse = (id: string) => {
    setCourses(courses.filter(course => course.id !== id));
  };

  const importCourses = (importedCourses: Course[]) => {
    // Validate imported courses
    const validCourses = importedCourses.filter(course => 
      course.id && course.name && course.day !== undefined && 
      course.startTime && course.endTime
    );
    setCourses(validCourses);
  };

  const exportCourses = () => {
    return JSON.stringify(courses, null, 2);
  };

  const contextValue: CourseContextType = {
    courses,
    addCourse,
    updateCourse,
    deleteCourse,
    importCourses,
    exportCourses
  };

  return (
    <CourseContext.Provider value={contextValue}>
      {children}
    </CourseContext.Provider>
  );
};

export const useCourses = () => {
  const context = useContext(CourseContext);
  if (context === undefined) {
    throw new Error('useCourses must be used within a CourseProvider');
  }
  return context;
};
