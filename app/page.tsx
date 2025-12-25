'use client';

import React, { useState } from 'react';
import { useCourses } from '@/context/CourseContext';
import Schedule from '@/components/Schedule';
import CourseForm from '@/components/CourseForm';
import CourseCard from '@/components/CourseCard';
import { Course } from '@/types/course';

export default function Home() {
  const { courses, addCourse, updateCourse, deleteCourse, importCourses, exportCourses } = useCourses();
  const [showAddForm, setShowAddForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [showCourseDetails, setShowCourseDetails] = useState(false);

  const handleAddCourse = (course: Omit<Course, 'id'>) => {
    addCourse(course);
  };

  const handleEditCourse = (course: Omit<Course, 'id'>) => {
    if (selectedCourse) {
      updateCourse(selectedCourse.id, course);
    }
  };

  const handleDeleteCourse = () => {
    if (selectedCourse) {
      deleteCourse(selectedCourse.id);
      setShowCourseDetails(false);
    }
  };

  const handleCourseClick = (course: Course) => {
    setSelectedCourse(course);
    setShowCourseDetails(true);
  };

  const handleEditClick = () => {
    setShowCourseDetails(false);
    setShowEditForm(true);
  };

  const handleImportClick = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const target = e.target as HTMLInputElement;
      const file = target.files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const content = e.target?.result as string;
            const importedCourses = JSON.parse(content);
            importCourses(importedCourses);
          } catch (error) {
            alert('Failed to import courses. Please check the file format.');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const handleExportClick = () => {
    const content = exportCourses();
    const blob = new Blob([content], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'course-schedule.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Course Schedule</h1>
          <p className="text-gray-600">Manage your courses with ease</p>
        </header>

        <div className="flex flex-wrap gap-4 mb-6">
          <button
            onClick={() => setShowAddForm(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Add New Course
          </button>
          <button
            onClick={handleImportClick}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
          >
            Import Schedule
          </button>
          <button
            onClick={handleExportClick}
            className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
          >
            Export Schedule
          </button>
        </div>

        <Schedule courses={courses} onCourseClick={handleCourseClick} />

        {showAddForm && (
          <CourseForm
            onSubmit={handleAddCourse}
            onClose={() => setShowAddForm(false)}
          />
        )}

        {showEditForm && selectedCourse && (
          <CourseForm
            course={selectedCourse}
            onSubmit={handleEditCourse}
            onClose={() => setShowEditForm(false)}
          />
        )}

        {showCourseDetails && selectedCourse && (
          <CourseCard
            course={selectedCourse}
            onEdit={handleEditClick}
            onDelete={handleDeleteCourse}
            onClose={() => setShowCourseDetails(false)}
          />
        )}
      </div>
    </div>
  );
}