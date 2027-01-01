import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
const mount=async()=>{const m=await import('./App');const App=m.default;ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);};
const idle=(window as any).requestIdleCallback as any;
if(window.innerWidth>768){mount();}else if(idle){idle(()=>setTimeout(mount,3500),{timeout:3000});}else{setTimeout(mount,3500);}



