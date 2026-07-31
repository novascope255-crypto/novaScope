import React, { useEffect } from 'react';
import { TEACHER_INFO } from '../data/initialData';

export const SeoMeta: React.FC = () => {
  useEffect(() => {
    // Dynamic Page Title
    document.title = "Home Tuition in Kathmandu | Teacher Abhishek - Math, Physics & Chemistry";

    // Structured JSON-LD Schema
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      "name": "Home Tuition in Kathmandu",
      "description": "Premium 1-on-1 home tuition in Kathmandu for Mathematics, Physics, and Chemistry by Teacher Abhishek. Specializing in SEE, NEB (+2 Science), A-Levels, and Entrance prep.",
      "url": window.location.href,
      "telephone": TEACHER_INFO.phone,
      "email": TEACHER_INFO.email,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Kathmandu",
        "addressRegion": "Bagmati Province",
        "addressCountry": "Nepal"
      },
      "areaServed": [
        "Kathmandu",
        "Lalitpur",
        "Bhaktapur",
        "Baneshwor",
        "Lazimpat",
        "Jhamsikhel",
        "Ghattekulo",
        "Boudha"
      ],
      "founder": {
        "@type": "Person",
        "name": "Abhishek"
      },
      "knowsAbout": ["Mathematics", "Physics", "Chemistry", "SEE Board", "NEB Class 11 & 12 Science"]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schemaData);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return null;
};
