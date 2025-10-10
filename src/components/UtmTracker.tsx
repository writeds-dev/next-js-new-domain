'use client'; 

import { useEffect } from 'react';

export function UtmTracker() {
  useEffect(() => {
    // The window check is mostly redundant in a 'use client' file, 
    // but ensures safety.
    if (typeof window !== 'undefined') {
      // Only run the saving logic if the key hasn't been set yet.
      if (!localStorage.getItem('initial_url')) {
        const currentUrl = window.location.href;
        
        // Save the URL unconditionally to "lock in" the first landing page.
        localStorage.setItem('initial_url', currentUrl);

        if (currentUrl.includes('?')) {
            console.log('UTM Tracker: Initial URL with queries saved:', currentUrl);
        } else {
            console.log('UTM Tracker: Initial URL saved (no queries).');
        }
      }
    }
  }, []); 

  return null; 
}