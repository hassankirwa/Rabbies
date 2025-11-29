// src/components/Footer.tsx
export default function Footer() {
    return (
        <footer className="text-center p-6 bg-background-light dark:bg-background-dark border-t border-border-light dark:border-border-dark">
            <div className="text-sm text-text-muted-light dark:text-text-muted-dark space-x-4">
                <a className="hover:underline" href="#">Support</a>
                <span>·</span>
                <a className="hover:underline" href="#">Privacy Policy</a>
                <span>·</span>
                <a className="hover:underline" href="#">Terms of Use</a>
            </div>
        </footer>
    );
}
