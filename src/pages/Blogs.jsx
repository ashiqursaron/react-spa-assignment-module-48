import React from "react";

export default function Blogs() {
  const blogs = [
    {
      id: 1,
      title: "The Importance of Regular Health Checkups",
      summary:
        "Routine health checkups help in early detection of diseases and promote long-term wellness.",
      image: "https://images.unsplash.com/photo-1550831107-1553da8c8464",
    },
    {
      id: 2,
      title: "How to Choose the Right Doctor for You",
      summary:
        "Selecting a suitable doctor requires trust, experience, and patient-friendly communication.",
      image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136",
    },
    {
      id: 3,
      title: "Managing Stress for Better Health",
      summary:
        "Stress can impact physical and mental health. Learn effective ways to manage it.",
      image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528",
    },
  ];

  return (
    <section className="px-8 py-12">
      <h1 className="text-3xl font-bold text-center mb-8">Health Blogs</h1>
      <div className="grid md:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition-shadow"
          >
            <img src={blog.image} alt={blog.title} className="h-48 w-full object-cover" />
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-2">{blog.title}</h2>
              <p className="text-gray-600 mb-4">{blog.summary}</p>
              <button className="text-blue-600 hover:underline">Read More →</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
