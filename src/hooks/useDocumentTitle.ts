import { useEffect } from 'react';

export const useDocumentTitle = (title: string, restore = true) => {
  useEffect(() => {
    const originalTitle = document.title;
    document.title = title;

    return () => {
      if (restore) {
        document.title = originalTitle;
      }
    };
  }, [title, restore]);
};
