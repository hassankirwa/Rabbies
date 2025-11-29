// src/components/Header.tsx
export default function Header() {
    return (
        <header className="flex items-center justify-between whitespace-nowrap px-6 sm:px-10 py-4 border-b border-border-light dark:border-border-dark">
            <div className="flex items-center gap-4">
                <div className="size-6 text-primary">
                    <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                        <path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z" fill="currentColor"></path>
                    </svg>
                </div>
                <h2 className="text-xl font-bold tracking-[-0.015em] text-text-light dark:text-text-dark">RabiesVax Manager</h2>
            </div>
            <div className="flex items-center gap-2 text-sm">
                <span className="text-text-muted-light dark:text-text-muted-dark">Already have an account?</span>
                <a className="font-bold text-primary hover:underline" href="#">Log In</a>
            </div>
        </header>
    );
}
