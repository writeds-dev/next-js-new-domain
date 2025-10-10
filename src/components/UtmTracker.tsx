

'use client'; 

import { useEffect } from 'react';
export function UtmTracker() {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      
      if (!localStorage.getItem('initial_url')) {
        const currentUrl = window.location.href;
        localStorage.setItem('initial_url', currentUrl);
        console.log('UTM Tracker: Initial URL saved:', currentUrl);
      }
    }
  }, []);
  return null; 
}