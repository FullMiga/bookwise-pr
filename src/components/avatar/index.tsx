import Image, { ImageProps } from "next/image";

type AvatarProps = ImageProps;

export function Avatar({ width, height, src }: AvatarProps) {
  return (
    <div className="w-10 h-10 rounded-full overflow-hidden flex bg-gradient-to-b from-[#7FD1CC] to-[#9694F5] p-[1px]">
      <Image
        className="object-cover rounded-full"
        src={src}
        width={width}
        height={height}
        alt=""
      />
    </div>
  );
}
