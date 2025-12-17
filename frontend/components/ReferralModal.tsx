/**
 * @file This file contains the ReferralModal component.
 * This modal opens when a user clicks the "Get Referral" button on an AlumniCard.
 * It provides a form for the user to fill out their details and upload a resume.
 */

import React, { useState, useRef, useEffect } from 'react';
import type { Alumni } from '../types';

/**
 * Props for the ReferralModal component.
 */
interface ReferralModalProps {
    isOpen: boolean;
    onClose: () => void;
    alumnus: Alumni;
}

/**
 * The ReferralModal component.
 * @param {ReferralModalProps} props - The props for the component.
 */
const ReferralModal = ({ isOpen, onClose, alumnus }: ReferralModalProps) => {
    const modalRef = useRef<HTMLDivElement>(null);
    // State to hold the name of the uploaded resume file.
    const [resumeName, setResumeName] = useState('');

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
     * Handles the file input change event to update the displayed resume name.
     * @param {React.ChangeEvent<HTMLInputElement>} e - The file input change event.
     */
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setResumeName(e.target.files[0].name);
        } else {
            setResumeName('');
        }
    };
    
    /**
     * Handles the form submission.
     * In a real app, this would send the data to a backend. Here, it shows an alert.
     * @param {React.FormEvent} e - The form event.
     */
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert(`Referral request for ${alumnus.name} at ${alumnus.company} submitted!`);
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
                    <h2 className="text-2xl font-bold text-brand-dark dark:text-white">Request Referral</h2>
                    <p className="text-sm text-gray-500 dark:text-dark-text mt-1">
                        From <span className="font-semibold">{alumnus.name}</span> at <span className="font-semibold">{alumnus.company}</span>
                    </p>
                </div>

                {/* Modal Body with Form */}
                <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
                    <div>
                        <label htmlFor="name" className="text-sm font-medium text-gray-700 dark:text-gray-300">Your Name</label>
                        <input id="name" type="text" required className="mt-1 block w-full px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm" placeholder="e.g., Alex Johnson" />
                    </div>
                    <div>
                        <label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">Your Email</label>
                        <input id="email" type="email" required className="mt-1 block w-full px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm" placeholder="e.g., student.email@paruluniversity.ac.in" />
                    </div>
                     <div>
                        <label htmlFor="message" className="text-sm font-medium text-gray-700 dark:text-gray-300">Why are you a good fit?</label>
                        <textarea id="message" rows={4} required className="mt-1 block w-full px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm" placeholder="Briefly explain your interest and qualifications..."></textarea>
                    </div>
                    <div>
                        <label htmlFor="resume-upload" className="text-sm font-medium text-gray-700 dark:text-gray-300">Upload Resume (PDF)</label>
                         <label className="mt-1 flex justify-center w-full h-32 px-6 transition bg-gray-50 dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-md appearance-none cursor-pointer hover:border-gray-400 dark:hover:border-gray-500 focus:outline-none">
                            <span className="flex items-center space-x-2">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-600 dark:text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
                                <span className="font-medium text-gray-600 dark:text-gray-400">
                                    {resumeName ? <span className="text-green-600">{resumeName}</span> : <>Drop files to Attach, or <span className="text-blue-600 underline">browse</span></>}
                                </span>
                            </span>
                            <input type="file" id="resume-upload" name="resume-upload" accept=".pdf" className="hidden" onChange={handleFileChange} required />
                        </label>
                    </div>
                </form>
                
                {/* Modal Footer with Action Buttons */}
                <div className="flex justify-end items-center gap-4 p-6 border-t border-gray-200 dark:border-gray-700 mt-auto">
                    <button type="button" onClick={onClose} className="py-2 px-5 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-slate-700 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-slate-600">Cancel</button>
                    <button type="submit" onClick={handleSubmit} className="py-2 px-5 text-sm font-medium text-white bg-brand-primary rounded-lg hover:bg-indigo-700">Submit Request</button>
                </div>

                {/* Close Button (X icon) */}
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
            </div>
        </div>
    );
};

export default ReferralModal;