/**
 * @file This file contains the ConnectModal component.
 * This modal opens when a user clicks the "Connect" button on an AlumniCard.
 * It provides a simple form for the user to send a direct message to an alumnus.
 */

import React, { useRef, useEffect } from 'react';
import type { Alumni } from '../types';

/**
 * Props for the ConnectModal component.
 */
interface ConnectModalProps {
    isOpen: boolean;
    onClose: () => void;
    alumnus: Alumni;
}

/**
 * The ConnectModal component.
 * @param {ConnectModalProps} props - The props for the component.
 */
const ConnectModal = ({ isOpen, onClose, alumnus }: ConnectModalProps) => {
    const modalRef = useRef<HTMLDivElement>(null);

    // Effect to handle closing the modal with the 'Escape' key.
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        if (isOpen) {
            document.addEventListener('keydown', handleKeyDown);
        }
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, onClose]);
    
     /**
      * Handles the form submission for the connection request.
      * In a real app, this would trigger an API call. Here, it shows an alert.
      * @param {React.FormEvent} e - The form event.
      */
     const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert(`Connection request sent to ${alumnus.name}!`);
        onClose();
    };


    if (!isOpen) return null;

    return (
        // Modal container with overlay
        <div
            className="fixed inset-0 bg-black/70 z-40 flex items-center justify-center p-4 animate-fade-in"
            onClick={onClose} // Close modal on overlay click
        >
            <div
                ref={modalRef}
                className="bg-white dark:bg-dark-card rounded-2xl shadow-2xl w-full max-w-lg animate-fade-in-down relative max-h-[90vh] flex flex-col"
                style={{ animationDuration: '0.3s' }}
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
            >
                {/* Modal Header */}
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <h2 className="text-2xl font-bold text-brand-dark dark:text-white">Connect with {alumnus.name}</h2>
                    <p className="text-sm text-gray-500 dark:text-dark-text mt-1">Send a message for mentorship or advice.</p>
                </div>

                {/* Modal Body with Form */}
                <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
                     <div>
                        <label htmlFor="subject" className="text-sm font-medium text-gray-700 dark:text-gray-300">Subject</label>
                        <input id="subject" type="text" required className="mt-1 block w-full px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm" placeholder="e.g., Question about Product Management" />
                    </div>
                    <div>
                        <label htmlFor="connect-message" className="text-sm font-medium text-gray-700 dark:text-gray-300">Your Message</label>
                        <textarea id="connect-message" rows={6} required className="mt-1 block w-full px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm" placeholder={`Hi ${alumnus.name.split(' ')[0]},\n\nI am a current student at Parul University and I would love to connect...`}></textarea>
                    </div>
                </form>

                {/* Modal Footer with Action Buttons */}
                <div className="flex justify-end items-center gap-4 p-6 border-t border-gray-200 dark:border-gray-700 mt-auto">
                    <button type="button" onClick={onClose} className="py-2 px-5 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-slate-700 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-slate-600">Cancel</button>
                    <button type="submit" onClick={handleSubmit} className="py-2 px-5 text-sm font-medium text-white bg-brand-primary rounded-lg hover:bg-indigo-700">Send Message</button>
                </div>

                 {/* Close Button (X icon) */}
                 <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
            </div>
        </div>
    );
};

export default ConnectModal;