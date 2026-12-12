import AuthHeader from '@/modules/auth/components/molucules/signin/AuthHeader';
import AuthTabs from '@/modules/auth/components/molucules/signin/AuthTabs';
import AuthIntro from '@/modules/auth/components/molucules/signin/AuthIntro';

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-dvh bg-panel text-secondary">
      <div className="mx-auto w-full max-w-[1293px] px-5 pt-[75px] pb-16 sm:px-10 lg:px-[50px]">
        <section className="text-center">
          <AuthIntro />
        </section>
        <AuthHeader />
        <AuthTabs />
        {children}
      </div>
    </main>
  );
}