import React from 'react';
import './App.css';
import { GoogleOAuthProvider } from '@react-oauth/google';
//import Navbar from './components/Navbar';
import Content from './components/Content';
import config from './config';

// TODO: May want to add an error check for googleClientId in config..
const App: React.FC = () => {
  return (
    <GoogleOAuthProvider clientId={config.googleClientId}>
      	<div className="app-content">
			<Content />
		</div>
    </GoogleOAuthProvider>
  );
};

export default App;