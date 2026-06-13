import { Spinner } from "@/components/ui/Spinner";

export default function Loading() {
  return (
    <div className="flex justify-center items-center w-full h-full min-h-screen ">
      <Spinner dotSize="w-3.5 h-3.5 lg:w-4 lg:h-4" />
    </div>

  )
}