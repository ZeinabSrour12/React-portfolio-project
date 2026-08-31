import { useState } from 'react';
import projectOne from '../assets/project-1.jpg';
import projectTwo from '../assets/project-2.jpg';
import projectThree from '../assets/project-3.jpg';

const sections = [
  {
    label: '1st Section',
    text: '',
    projects: [
      projectOne,
      projectTwo,
      projectThree,
      projectOne,
      projectTwo,
      projectThree
    ],
  },
  {
    label: '2nd Section',
    text: '',
    projects: [],
  },
  {
    label: '3rd Section',
    text: 'My name is Islam , I live in mansoura,this is the 11th proj in react Dev..',
    projects: [],
  },
];

export default function Projects() {
  const [activeTab, setActiveTab] = useState(0);
  const active = sections[activeTab];

  return (
    <section className="projects-section" id="projects">
      <div className="container projects__inner">
      
        <h2>Projects</h2>

        

        <div className="project-tabs" role="tablist">
          {sections.map((section, index) => (
            <button
              key={section.label}
              type="button"
              className={activeTab === index ? 'active' : ''}
              onClick={() => setActiveTab(index)}
            >
              {section.label}
            </button>
          ))}
        </div>
<p className="projects__description">
          {active.text}
        </p>

        {active.projects.length > 0 && (
          <div className="projects-grid">
            {active.projects.map((image, index) => (
              <a
                className="project-card"
                href="#connect"
                key={`${activeTab}-${index}`}
              >
                <img
                  src={image}
                  alt={`Portfolio project ${index + 1}`}
                />

                <span className="project-card__overlay">
                  <strong>Project {index + 1}</strong>
                  <small>Design & Development</small>
                </span>

              </a>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}