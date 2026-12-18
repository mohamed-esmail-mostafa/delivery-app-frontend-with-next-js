
'use client';

import {
    createContext,
    useContext,
    type ReactNode,
} from 'react';

import { authClient } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';

type Session = typeof authClient.$Infer.Session;

interface AuthContextType {
    user: Session['user'] | null;
    session: Session['session'] | null;
    isLoading: boolean;
    isAuthenticated: boolean;
    refetch: () => void;
    signOut: () => Promise<void>;
    // refetchSession: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {

    const router = useRouter();
    const {
        data: session,
        isPending,
        refetch,
    } = authClient.useSession();


    // const signOut = async () => {
    //     await authClient.signOut();
    // };

     const signOut = async () => {
        try {
            const result = await authClient.signOut();

            if (result.error) {
                throw new Error(
                    result.error.message || 'Failed to sign out'
                );
            }

            await refetch();

            router.replace('/auth/login');
            router.refresh();

        } catch (error) {
            console.error('Sign out error:', error);
            throw error;
        }
    };


    
    const value: AuthContextType = {
        user: session?.user ?? null,
        session: session?.session ?? null,
        isLoading: isPending,
        isAuthenticated: !!session,
        refetch,
        signOut,
    };

    

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

// export function useAuth() {
//     const context = useContext(AuthContext);

//     if (!context) {
//         throw new Error('useAuth must be used within AuthProvider');
//     }

//     return context;
// }