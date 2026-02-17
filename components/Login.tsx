
import React from 'react';
import { MOCK_USERS } from '../constants';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-blue-800 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 text-center">
        <div className="mb-8">
          <div className="bg-indigo-100 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
            <i className="fa-solid fa-rocket text-indigo-600 text-3xl"></i>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">NovaCRM</h1>
          <p className="text-slate-500 mt-2">The Enterprise CRM, simplified.</p>
        </div>

        <div className="space-y-4">
          <button 
            onClick={() => onLogin(MOCK_USERS[0])}
            className="w-full flex items-center justify-center gap-3 bg-white border border-slate-300 py-3 px-4 rounded-lg hover:bg-slate-50 transition-all font-medium text-slate-700 shadow-sm"
          >
            <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="Google" />
            Sign in with Google (Admin)
          </button>
          
          <button 
            onClick={() => onLogin(MOCK_USERS[1])}
            className="w-full flex items-center justify-center gap-3 bg-white border border-slate-300 py-3 px-4 rounded-lg hover:bg-slate-50 transition-all font-medium text-slate-700 shadow-sm"
          >
            <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="Google" />
            Sign in with Google (Sales User)
          </button>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-100">
          <p className="text-sm text-slate-400">
            By signing in, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
