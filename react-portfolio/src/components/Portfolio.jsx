/* eslint-disable */
import React from 'react';
import Project from './Project';
import './Portfolio.css';
import weatherDashboardImage from '../assets/images/weather-dashboard.jpg';
import NoteTaker from './NoteTaker';
const projects = [
  {
    title: 'Weather Dashboard',
description: 'Displays weather conditions and storm information.',
    image: weatherDashboardImage,  // Ensure this path matches where you saved your image
    appLink: 'https://your-weather-app-link.com',     // Replace with actual link
    repoLink: 'https://github.com/your-github/weather-dashboard', // Replace with actual link
  },
  {
    title: 'Note Taker App',
    description: 'Create and manage notes in one place.',
    component: NoteTaker,         // Ensure this path matches where you saved your image
    appLink: 'https://your-note-taker-app-link.com',  // Replace with actual link
    repoLink: 'https://github.com/your-github/note-taker-app', // Replace with actual link
  },
];

const Portfolio = () => (
  <div className="projects">
    {projects.map((project, index) => (
      <Project key={index} {...project} />
    ))}
  </div>
);

export default Portfolio;
