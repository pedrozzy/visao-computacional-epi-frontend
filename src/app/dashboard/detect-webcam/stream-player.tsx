"use client";

type Props = {
  src: string;
};

export function StreamPlayer({ src }: Props) {
  return (
    <div className="w-full mx-auto rounded-lg overflow-hidden aspect-video bg-black">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key="stream"
        src={src}
        alt="Stream com análise"
        className="w-full h-full object-cover"
      />
    </div>
  );
}
