// src/components/BrandingPanel.tsx
export default function BrandingPanel() {
    return (
        <div className="hidden md:flex flex-col items-center justify-center bg-secondary-bg-light dark:bg-secondary-bg-dark p-10 lg:p-16">
            <div className="w-full max-w-sm text-center">
                <div className="mx-auto size-16 mb-6 text-primary">
                    <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                        <path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z" fill="currentColor"></path>
                    </svg>
                </div>
                <h1 className="text-3xl font-black tracking-tighter text-text-light dark:text-text-dark">RabiesVax Manager</h1>
                <p className="mt-4 text-lg text-text-muted-light dark:text-text-muted-dark">
                    Official Portal for Veterinary & Animal Control Professionals.
                </p>
            </div>
        </div>
    );
}
