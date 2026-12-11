import type { ReactNode } from "react";

const SectionHeader = ({ title, children, dark = false }: { title: string; children?: ReactNode; dark?: boolean }) => (
  <div className="max-w-2xl mx-auto text-center mb-12 md:mb-16">
    <h2 className={`text-3xl md:text-4xl font-semibold tracking-tight text-balance ${dark ? "text-white" : "text-foreground"}`}>
      {title}
    </h2>
    {children && (
      <p className={`mt-4 text-lg leading-relaxed text-pretty ${dark ? "text-white/75" : "text-slate-600"}`}>
        {children}
      </p>
    )}
  </div>
);

export default SectionHeader;
