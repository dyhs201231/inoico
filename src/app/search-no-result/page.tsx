import NoResult from "../components/result/no-result";

export default async function SearchNoResultPage({
  searchParams,
}: {
  searchParams: Promise<{ type: string }>;
}) {
  const { type } = await searchParams;

  return (
    <div className="col center h-screen w-full">
      <NoResult type={type} />
    </div>
  );
}
