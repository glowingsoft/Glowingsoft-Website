import { useNavigate } from 'react-router-dom';

/**
 * Custom hook for common navigation actions
 * @returns Object containing navigation functions
 */
export const useNavigation = () => {
  const navigate = useNavigate();

  const navigateToContact = () => {
    navigate('/contact-us#contact-form');
  };

  const scrollToContactForm = () => {
    const section = document.getElementById('contact-form');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigateToContact();
    }
  };

  const navigateToHome = () => {
    navigate('/');
  };

  const navigateToAbout = () => {
    navigate('/about-us');
  };

  const navigateToServices = () => {
    navigate('/services');
  };

  const navigateToPortfolio = () => {
    navigate('/portfolio');
  };

  const navigateToCareers = () => {
    navigate('/careers');
  };

  const navigateToRemoteTeam = () => {
    navigate('/remote-team');
  };

  const navigateToStaffAugmentation = () => {
    navigate('/staff-augmentation');
  };

  // Generic navigation function for custom paths
  const navigateTo = (path: string) => {
    navigate(path);
  };

  // Navigation with state (for passing data between routes)
  const navigateWithState = (path: string, state?: any) => {
    navigate(path, { state });
  };

  // Go back in history
  const goBack = () => {
    navigate(-1);
  };

  // Go forward in history
  const goForward = () => {
    navigate(1);
  };

  return {
    navigateToContact,
    scrollToContactForm,
    navigateToHome,
    navigateToAbout,
    navigateToServices,
    navigateToPortfolio,
    navigateToCareers,
    navigateToRemoteTeam,
    navigateToStaffAugmentation,
    navigateTo,
    navigateWithState,
    goBack,
    goForward,
  };
};
