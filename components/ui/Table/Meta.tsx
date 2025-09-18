import { Pagination } from "@/types/global/pagination";
import Button from "../Button";
import { generatePagination } from "@/lib/pagination/generatePagination";

interface MetaProps {
  pagination: Pagination;
  onPageChange: (page: number, length: number) => void;
}

export default function Meta({ pagination, onPageChange }: MetaProps) {
  const pages = generatePagination(pagination.current_page, pagination.last_page);
  const handleClick = (page: number | string) => {
    if (typeof page === 'number') onPageChange(page, pagination.per_page);
  }
  return (
    <div className="flex items-center justify-between mt-6">
      <div className="text-sm text-gray-400">
        {`Menampilkan ${pagination.from} sampai ${pagination.to} dari ${pagination.total} hasil`}
      </div>
      <div className="flex space-x-2">
        <Button
          disabled={pagination.current_page === 1}
          onClick={() => onPageChange(pagination.current_page - 1, pagination.per_page)}
          className="px-3 py-1 rounded bg-gray-800 text-gray-400 hover:bg-gray-700"
        >
          Previous
        </Button>
        {pages.map((page, index) => {
          return (
            <Button
              key={index}
              onClick={() => handleClick(page)}
              className={`px-3 py-1 rounded ${page === pagination.current_page
                ? 'bg-[#00a0e9] text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                } ${typeof page !== 'number' ? 'cursor-default' : ''}`}
            >
              {page}
            </Button>
          )
        })}
        {/* <Button className="px-3 py-1 rounded bg-[#00a0e9] text-white">
          1
        </Button>
        <Button className="px-3 py-1 rounded bg-gray-800 text-gray-400 hover:bg-gray-700">
          2
        </Button>
        <Button className="px-3 py-1 rounded bg-gray-800 text-gray-400 hover:bg-gray-700">
          3
        </Button> */}
        <Button
          disabled={pagination.current_page === pagination.last_page}
          onClick={() => onPageChange(pagination.current_page + 1, pagination.per_page)}
          className="px-3 py-1 rounded bg-gray-800 text-gray-400 hover:bg-gray-700"
        >
          Next
        </Button>
      </div>
    </div>
  )
}