import React from 'react';
import { useNavigation } from '../hooks/useNavigation';

// Example 1: Simple navigation to contact page
export const ContactButton: React.FC = () => {
  const { navigateToContact } = useNavigation();

  return (
    <button onClick={navigateToContact} className="btn-primary">
      Get a Free Quote
    </button>
  );
};

// Example 2: Navigation with multiple options
export const NavigationMenu: React.FC = () => {
  const {
    navigateToHome,
    navigateToAbout,
    navigateToServices,
    navigateToPortfolio,
    navigateToCareers,
  } = useNavigation();

  return (
    <nav>
      <button onClick={navigateToHome}>Home</button>
      <button onClick={navigateToAbout}>About</button>
      <button onClick={navigateToServices}>Services</button>
      <button onClick={navigateToPortfolio}>Portfolio</button>
      <button onClick={navigateToCareers}>Careers</button>
    </nav>
  );
};

// Example 3: Generic navigation for dynamic routes
export const ServiceCard: React.FC<{ serviceSlug: string }> = ({
  serviceSlug,
}) => {
  const { navigateTo } = useNavigation();

  const handleServiceClick = () => {
    navigateTo(`/services/${serviceSlug}`);
  };

  return (
    <div onClick={handleServiceClick} className="service-card">
      {/* Service card content */}
      <p>Click to view service details</p>
    </div>
  );
};

// Example 4: Navigation with state (passing data between routes)
export const ProjectCard: React.FC<{ project: any }> = ({ project }) => {
  const { navigateWithState } = useNavigation();

  const handleProjectClick = () => {
    navigateWithState('/portfolio/details', { project });
  };

  return (
    <div onClick={handleProjectClick} className="project-card">
      <h3>{project.title}</h3>
      <p>Click to view details</p>
    </div>
  );
};

// Example 5: Navigation controls (back/forward)
export const NavigationControls: React.FC = () => {
  const { goBack, goForward } = useNavigation();

  return (
    <div className="navigation-controls">
      <button onClick={goBack}>← Back</button>
      <button onClick={goForward}>Forward →</button>
    </div>
  );
};

// Example 6: Conditional navigation
export const ConditionalNavigation: React.FC<{ userLoggedIn: boolean }> = ({
  userLoggedIn,
}) => {
  const { navigateToContact, navigateTo } = useNavigation();

  const handleGetStarted = () => {
    if (userLoggedIn) {
      navigateTo('/dashboard');
    } else {
      navigateToContact();
    }
  };

  return (
    <button onClick={handleGetStarted}>
      {userLoggedIn ? 'Go to Dashboard' : 'Get Started'}
    </button>
  );
};
