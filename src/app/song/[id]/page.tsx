export default function SongDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="flex h-screen w-screen items-center justify-center text-5xl font-bold">
      SongDetailPage {params.id}
    </div>
  );
}
