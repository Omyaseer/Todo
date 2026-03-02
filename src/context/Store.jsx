import { createContext, useEffect, useState } from "react";

export const TContext = createContext();

export const Store = ({ children }) => {

    const base_url = "http://localhost:1337/api";

    const [login, setLogin] = useState(() => {
        const stored = localStorage.getItem('auth');
        return stored ? JSON.parse(stored) : null;
    });

    const Login = (data) => {
        setLogin(data);
    };

    const Logout = () => {
        setLogin(null);
    };

    useEffect(() => {
        if (login) {
            localStorage.setItem('auth', JSON.stringify(login));
        } else {
            localStorage.removeItem('auth');
        }
    }, [login]);

    const value = {
        Login,
        Logout,
        base_url,
        token: login?.jwt,
        user: login?.user,
        isAuthenticated: !!login,
    };

    return (
        <TContext.Provider value={value}>
            {children}
        </TContext.Provider>
    );
};