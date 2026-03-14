import axiosInstance from '../../../services/axiosInstance';

export const courseService = {
  getCourses: async () => {
    const response = await axiosInstance.get('/courses');
    return response.data;
  },
  getCourseById: async (id) => {
    const response = await axiosInstance.get(`/courses/${id}`);
    return response.data;
  },
  createCourse: async (courseData) => {
    const response = await axiosInstance.post('/courses', courseData);
    return response.data;
  }
};
