export default function SearchError({ isError }: { isError: boolean }) {
  return (
    isError && (
      <div className="col center h-full">
        <p className="text-2xl">검색 결과가 없습니다.</p>
      </div>
    )
  );
}
