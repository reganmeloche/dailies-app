
export interface Config {
    googleClientId: string;
    redirectUri: string;
    authScope: string;
}

const config: Config = {
    googleClientId: import.meta.env.VITE_GOOGLE_CLIENT_ID || '713027425012-4uash17qdi229fnpvrj329k31i0lii3h.apps.googleusercontent.com',
    redirectUri: import.meta.env.VITE_REDIRECT_URI || 'http://localhost:5173',
    authScope: import.meta.env.VITE_AUTH_SCOPE || 'https://www.googleapis.com/auth/drive.readonly',
};

export default config;