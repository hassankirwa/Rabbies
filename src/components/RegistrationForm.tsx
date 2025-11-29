// src/components/RegistrationForm.tsx
"use client";
import { useState } from 'react';

export default function RegistrationForm() {
    const [role, setRole] = useState('');

    return (
        <div className="w-full bg-background-light dark:bg-background-dark flex items-center justify-center p-6 sm:p-10 lg:p-16">
            <div className="w-full max-w-lg">
                {/* Page Heading */}
                <div className="mb-8">
                    <h2 className="text-text-light dark:text-text-dark text-4xl font-black leading-tight tracking-[-0.033em]">Create Your Professional Account</h2>
                    <p className="text-text-muted-light dark:text-text-muted-dark text-base font-normal leading-normal mt-3">
                        This form is for veterinary staff and animal control officers only. Pet owners should register <a className="text-primary font-medium hover:underline" href="#">here</a>.
                    </p>
                </div>
                {/* Form */}
                <form className="space-y-6">
                    <div>
                        <h3 className="text-lg font-bold text-text-light dark:text-text-dark mb-4 border-b border-border-light dark:border-border-dark pb-2">Account Details</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <label className="flex flex-col flex-1">
                                <p className="text-sm font-medium leading-normal pb-2">Full Name</p>
                                <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-light dark:text-text-dark focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-background-light dark:bg-secondary-bg-dark h-12 placeholder:text-text-muted-light dark:placeholder:text-text-muted-dark px-4 text-base font-normal leading-normal" placeholder="Dr. Jane Doe" />
                            </label>
                            <label className="flex flex-col flex-1">
                                <p className="text-sm font-medium leading-normal pb-2">Work Email</p>
                                <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-light dark:text-text-dark focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-background-light dark:bg-secondary-bg-dark h-12 placeholder:text-text-muted-light dark:placeholder:text-text-muted-dark px-4 text-base font-normal leading-normal" placeholder="jane.doe@vetclinic.com" type="email" />
                            </label>
                            <label className="flex flex-col flex-1">
                                <p className="text-sm font-medium leading-normal pb-2">Create Password</p>
                                <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-light dark:text-text-dark focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-background-light dark:bg-secondary-bg-dark h-12 placeholder:text-text-muted-light dark:placeholder:text-text-muted-dark px-4 text-base font-normal leading-normal" placeholder="Enter a secure password" type="password" />
                                <p className="text-xs text-text-muted-light dark:text-text-muted-dark mt-1">8+ characters, one uppercase, one number.</p>
                            </label>
                            <label className="flex flex-col flex-1">
                                <p className="text-sm font-medium leading-normal pb-2">Confirm Password</p>
                                <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-light dark:text-text-dark focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-background-light dark:bg-secondary-bg-dark h-12 placeholder:text-text-muted-light dark:placeholder:text-text-muted-dark px-4 text-base font-normal leading-normal" placeholder="Re-enter your password" type="password" />
                            </label>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-text-light dark:text-text-dark mb-4 border-b border-border-light dark:border-border-dark pb-2">Professional Information</h3>
                        <div className="space-y-4">
                            <div>
                                <p className="text-sm font-medium leading-normal pb-2">Your Role</p>
                                <div className="flex flex-wrap gap-3">
                                    <label className="text-sm font-medium leading-normal flex items-center justify-center rounded-lg border border-border-light dark:border-border-dark px-4 h-11 text-text-light dark:text-text-dark has-[:checked]:border-[2px] has-[:checked]:border-primary dark:has-[:checked]:border-primary relative cursor-pointer">
                                        Veterinarian
                                        <input className="invisible absolute" name="professional_role" type="radio" value="veterinarian" onChange={(e) => setRole(e.target.value)} />
                                    </label>
                                    <label className="text-sm font-medium leading-normal flex items-center justify-center rounded-lg border border-border-light dark:border-border-dark px-4 h-11 text-text-light dark:text-text-dark has-[:checked]:border-[2px] has-[:checked]:border-primary dark:has-[:checked]:border-primary relative cursor-pointer">
                                        Veterinary Technician
                                        <input className="invisible absolute" name="professional_role" type="radio" value="tech" onChange={(e) => setRole(e.target.value)} />
                                    </label>
                                    <label className="text-sm font-medium leading-normal flex items-center justify-center rounded-lg border border-border-light dark:border-border-dark px-4 h-11 text-text-light dark:text-text-dark has-[:checked]:border-[2px] has-[:checked]:border-primary dark:has-[:checked]:border-primary relative cursor-pointer">
                                        Receptionist
                                        <input className="invisible absolute" name="professional_role" type="radio" value="receptionist" onChange={(e) => setRole(e.target.value)} />
                                    </label>
                                    <label className="text-sm font-medium leading-normal flex items-center justify-center rounded-lg border border-border-light dark:border-border-dark px-4 h-11 text-text-light dark:text-text-dark has-[:checked]:border-[2px] has-[:checked]:border-primary dark:has-[:checked]:border-primary relative cursor-pointer">
                                        Animal Control Officer
                                        <input className="invisible absolute" name="professional_role" type="radio" value="aco" onChange={(e) => setRole(e.target.value)} />
                                    </label>
                                </div>
                            </div>
                            {/* Conditional Field */}
                            {(role === 'veterinarian' || role === 'tech') && (
                                <label className="flex flex-col flex-1">
                                    <p className="text-sm font-medium leading-normal pb-2">Veterinary License Number <span className="text-text-muted-light dark:text-text-muted-dark font-normal">(if applicable)</span></p>
                                    <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-light dark:text-text-dark focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-background-light dark:bg-secondary-bg-dark h-12 placeholder:text-text-muted-light dark:placeholder:text-text-muted-dark px-4 text-base font-normal leading-normal" placeholder="e.g., V12345" />
                                </label>
                            )}
                        </div>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-text-light dark:text-text-dark mb-4 border-b border-border-light dark:border-border-dark pb-2">Affiliation</h3>
                        <label className="flex flex-col min-w-40 flex-1">
                            <p className="text-sm font-medium leading-normal pb-2">Clinic / Organization Name</p>
                            <div className="relative">
                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-muted-light dark:text-text-muted-dark">search</span>
                                <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-light dark:text-text-dark focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-background-light dark:bg-secondary-bg-dark h-12 placeholder:text-text-muted-light dark:placeholder:text-text-muted-dark pl-10 pr-4 text-base font-normal leading-normal" placeholder="Search for your organization" />
                            </div>
                            <a className="text-sm text-primary hover:underline mt-2" href="#">Can't find it? Add a new clinic/organization.</a>
                        </label>
                    </div>
                    <div className="pt-4">
                        <div className="flex items-start">
                            <input className="h-4 w-4 rounded border-border-light dark:border-border-dark text-primary focus:ring-primary mt-1" id="terms" name="terms" type="checkbox" />
                            <label className="ml-3 text-sm text-text-muted-light dark:text-text-muted-dark" htmlFor="terms">
                                By creating an account, you agree to our <a className="font-medium text-primary hover:underline" href="#">Terms of Service</a> and <a className="font-medium text-primary hover:underline" href="#">Privacy Policy</a>.
                            </label>
                        </div>
                    </div>
                    <button className="flex w-full min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-4 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary/50 dark:focus:ring-offset-background-dark">
                        <span className="truncate">Create My Account</span>
                    </button>
                </form>
            </div>
        </div>
    );
}
