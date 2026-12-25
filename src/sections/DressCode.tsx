import dressCodeOriginal from '../assets/dresscode/dress-code-original.png';
import { SectionNavArrow } from '../components/SectionNavArrow';

export function DressCode({ onNavigate }: { onNavigate: (id: string) => void }) {
  return (
    <section
      id="dress-code"
      aria-label="Dress Code"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-between overflow-x-clip bg-[#FDF2E8] pb-[max(2.2rem,env(safe-area-inset-bottom))]"
      style={{
        paddingTop: 'env(safe-area-inset-top)',
      }}
    >
      <div className="mx-auto flex w-full max-w-[740px] flex-1 flex-col items-center justify-center sm:px-6 sm:pt-6">
        <img
          src={dressCodeOriginal}
          alt="Guia de Dress Code do casamento de Átila e Cíntia"
          width={1024}
          height={1536}
          loading="eager"
          decoding="async"
          className="block h-auto w-full max-w-full select-none"
        />
      </div>

      <SectionNavArrow currentSectionId="dress-code" onNavigate={onNavigate} className="mt-4 sm:mt-6" />
    </section>
  );
}
