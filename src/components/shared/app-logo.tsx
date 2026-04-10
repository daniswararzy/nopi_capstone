type AppLogoProps = {
  className?: string;
};

export default function AppLogo({ className }: AppLogoProps) {
  return (
    <div className={className}>
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-orange-500 text-orange-500">
          <span className="text-xl font-bold">N</span>
        </div>

        <div className="leading-tight">
          <h1 className="text-4xl font-semibold text-orange-500">NOPI</h1>
          <p className="text-xs uppercase tracking-wide text-orange-400">
            Bisnis Makin Lancar
          </p>
        </div>
      </div>
    </div>
  );
}