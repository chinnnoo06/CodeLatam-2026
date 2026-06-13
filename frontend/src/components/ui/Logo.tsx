import Image from "next/image"

export const Logo = () => {
  return (
    <Image
      src="/logo.webp"
      alt="Logo CodeLatam"
      width={400}
      height={120}
      className="w-full h-auto"
      priority
    />

  )
}
