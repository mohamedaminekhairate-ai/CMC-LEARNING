import React from 'react';

export const CoursesPage = () => {
  const courses = [
    {
      id: '1',
      title: 'Introduction to React',
      description: 'Learn the basics of React and Hooks.',
      teacher: 'Hassan Amrani',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=400&h=250&auto=format&fit=crop'
    },
    {
      id: '2',
      title: 'Advanced Tailwind CSS',
      description: 'Master utility-first CSS for modern web design.',
      teacher: 'Fatima Zahra',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=400&h=250&auto=format&fit=crop'
    }
  ];

  return (
    <div className="space-y-8 p-8 max-w-7xl mx-auto">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Available Courses</h1>
          <p className="text-slate-500">Master new skills with our expert-led courses.</p>
        </div>
        <button className="btn btn-primary">Create New Course</button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div key={course.id} className="card overflow-hidden !p-0 border hover:shadow-md transition-shadow">
            <img src={course.image} alt={course.title} className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">{course.title}</h3>
              <p className="text-slate-600 mb-4 line-clamp-2">{course.description}</p>
              <div className="flex justify-between items-center text-sm text-slate-500">
                <span>By {course.teacher}</span>
                <span className="flex items-center text-yellow-500 font-bold">
                  ★ {course.rating}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
