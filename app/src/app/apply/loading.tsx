import { Spinner } from "@/components/ui/spinner";

export default function ApplyLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <Spinner />
    </div>
  );
}
