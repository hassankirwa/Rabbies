// src/app/page.tsx
import Header from '@/components/Header';
import BrandingPanel from '@/components/BrandingPanel';
import RegistrationForm from '@/components/RegistrationForm';
import Footer from '@/components/Footer';

export default function ProfessionalRegistrationPage() {
    return (
        <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root">
            <Header />
            <main className="flex-grow w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 min-h-[calc(100vh-69px)]">
                    <BrandingPanel />
                    <RegistrationForm />
                </div>
            </main>
            <Footer />
        </div>
    );
}
