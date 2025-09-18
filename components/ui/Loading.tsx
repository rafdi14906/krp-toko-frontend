interface LoadingProps {
  dataName: string;
}

export default function Loading({dataName}: LoadingProps) {
  return (
    <div className="flex justify-center items-center h-64">
      <p>Memuat data {dataName}...</p>
    </div>
  );
}