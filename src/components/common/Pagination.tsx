type Props = {
	page: number;
	totalPages: number;
	onChange: (page: number) => void;
};

/**
 * Component thanh phân trang cho phép chuyển giữa các trang danh sách sản phẩm.
 */
export default function Pagination({ page, totalPages, onChange }: Props) {
	if (totalPages <= 1) return null;

	return (
		<div className="pagination">
			<button
				type="button"
				disabled={page <= 1}
				onClick={() => onChange(page - 1)}
			>
				← Trước
			</button>

			<span>
				Trang <strong>{page}</strong> / {totalPages}
			</span>

			<button
				type="button"
				disabled={page >= totalPages}
				onClick={() => onChange(page + 1)}
			>
				Sau →
			</button>
		</div>
	);
}
