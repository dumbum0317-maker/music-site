import Image from "next/image";

type AtmosphereProps = {
  hero?: boolean;
};

export function Atmosphere({ hero = false }: AtmosphereProps) {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-void">
      {hero ? (
        <Image
          src="/images/hero-void.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-60 mix-blend-screen"
        />
      ) : null}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_14%,rgba(122,15,20,0.25),transparent_34%),radial-gradient(circle_at_80%_70%,rgba(37,26,46,0.24),transparent_32%),linear-gradient(180deg,rgba(3,3,3,0.2),#030303_75%)]" />
      <div className="absolute left-1/2 top-1/2 h-[62vw] max-h-[760px] w-[62vw] max-w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blood/20 blur-[120px] animate-breathe" />
      <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-violetfade/30 blur-[110px] animate-drift" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-wine/50 blur-[120px]" />
      <div className="noise-layer absolute inset-0 opacity-[0.16]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[length:100%_4px] opacity-25" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bone/25 to-transparent" />
    </div>
  );
}
