import React from 'react';
import { useParams } from 'react-router-dom';

export const CourseDetailsPage = () => {
  const { id } = useParams();

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <div className="aspect-video w-full bg-slate-200 rounded-xl flex items-center justify-center">
        <span className="text-slate-500 font-medium text-lg">Course Video Preview (ID: {id})</span>
      </div>
      <h1 className="text-4xl font-bold">Advanced Web Development with React</h1>
      <div className="card">
        <h2 className="text-xl font-bold mb-4">Course Description</h2>
        <p className="text-slate-600 leading-relaxed">
          Deep dive into the world of front-end engineering. This course covers everything from basic component design to advanced state management patterns.
        </p>
      </div>
    </div>
  );
};
