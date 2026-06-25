import { CookingPot } from 'lucide-react';

const EmptyState = ({ title, description }) => {
  return (
    <div className="glass-panel flex min-h-[280px] flex-col items-center justify-center p-8 text-center">
      <div className="mb-5 grid h-16 w-16 place-items-center rounded-3xl bg-white/10 text-orange-300">
        <CookingPot className="h-8 w-8" />
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">{description}</p>
    </div>
  );
};

export default EmptyState;
