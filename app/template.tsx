import IslandNav from "@/app/components/island-nav";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <IslandNav />
    </>
  );
}
