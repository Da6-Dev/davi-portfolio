// src/components/Stats.jsx
import React, { useState, useEffect } from 'react';
import { onSnapshot } from 'firebase/firestore';
import { countersDocRef } from '../firebase';
import { EyeIcon, HeartIcon } from '@heroicons/react/24/solid';

function Stats() {
    const [stats, setStats] = useState(null);
    const [error, setError] = useState(false);

    useEffect(() => {
        const unsubscribe = onSnapshot(
            countersDocRef,
            (docSnap) => {
                if (docSnap.exists()) {
                    setStats(docSnap.data());
                } else {
                    setError(true);
                }
            },
            () => {
                setError(true);
            }
        );
        return () => unsubscribe();
    }, []);

    if (error) return null;

    return (
        <div className="flex justify-center items-center gap-6 mt-12 text-[var(--color-text-secondary)]">
            <div className="flex items-center gap-2">
                <EyeIcon className="w-6 h-6" />
                {stats ? (
                    <span className="font-semibold text-lg">{stats.views}</span>
                ) : (
                    <span className="inline-block w-8 h-5 rounded bg-white/10 animate-pulse" aria-label="loading views" />
                )}
            </div>
            <div className="flex items-center gap-2">
                <HeartIcon className="w-6 h-6 text-red-500" />
                {stats ? (
                    <span className="font-semibold text-lg">{stats.likes}</span>
                ) : (
                    <span className="inline-block w-8 h-5 rounded bg-white/10 animate-pulse" aria-label="loading likes" />
                )}
            </div>
        </div>
    );
}

export default Stats;
