import React from 'react';

export const ForumPage = () => {
  const questions = [
    { id: 1, title: 'How to use Redux Toolkit?', author: 'Ali', replies: 5, votes: 12 },
    { id: 2, title: 'Tailwind CSS vs Vanilla CSS?', author: 'Sarah', replies: 8, votes: 24 },
  ];

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Community Forum</h1>
      <div className="space-y-4">
        {questions.map((q) => (
          <div key={q.id} className="card flex justify-between items-center border hover:border-indigo-300">
            <div>
              <h3 className="text-lg font-bold">{q.title}</h3>
              <p className="text-sm text-slate-500">Asked by {q.author}</p>
            </div>
            <div className="flex gap-4">
              <span className="text-indigo-600 font-bold">{q.votes} Votes</span>
              <span className="text-slate-500 font-bold">{q.replies} Replies</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
