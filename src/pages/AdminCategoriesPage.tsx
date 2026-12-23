import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { CategoryService } from "../Core/services/category.service";
import type { Category } from "../Core/interfaces/api.interface";
import { getErrorMessage } from "../Core/services/api";

export default function AdminCategoriesPage() {
	const [categories, setCategories] = useState<Category[]>([]);
	const [name, setName] = useState("");
	const [editingId, setEditingId] = useState<number | null>(null);
	const [loading, setLoading] = useState(true);
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState("");
	const [message, setMessage] = useState("");

	const loadCategories = () => {
		setLoading(true);
		CategoryService.getCategories()
			.then((data) => setCategories(data))
			.catch((err) => setError(getErrorMessage(err)))
			.finally(() => setLoading(false));
	};

	useEffect(() => {
		loadCategories();
	}, []);

	const resetForm = () => {
		setName("");
		setEditingId(null);
	};

	const handleEdit = (cat: Category) => {
		setEditingId(cat.id);
		setName(cat.name);
		setError("");
		setMessage("");
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();
		setError("");
		setMessage("");

		const trimmed = name.trim();
		if (trimmed.length < 2) {
			setError("Tên danh mục tối thiểu 2 ký tự");
			return;
		}
		if (trimmed.length > 100) {
			setError("Tên danh mục tối đa 100 ký tự");
			return;
		}

		setSubmitting(true);
		try {
			if (editingId) {
				await CategoryService.updateCategory(editingId, {
					name: trimmed,
				});
				setMessage("Đã cập nhật danh mục");
			} else {
				await CategoryService.createCategory({ name: trimmed });
				setMessage("Đã thêm danh mục mới");
			}
			resetForm();
			loadCategories();
		} catch (err) {
			setError(getErrorMessage(err));
		} finally {
			setSubmitting(false);
		}
	};

	const handleDelete = async (cat: Category) => {
		const count = Number(cat.productCount ?? 0);
		if (count > 0) {
			setError(
				`Không thể xóa "${cat.name}" vì đang có ${count} sản phẩm. Hãy chuyển hoặc xóa sản phẩm trước.`,
			);
			return;
		}
		if (!confirm(`Xóa danh mục "${cat.name}"?`)) return;

		setError("");
		setMessage("");
		try {
			await CategoryService.deleteCategory(cat.id);
			setMessage("Đã xóa danh mục");
			if (editingId === cat.id) resetForm();
			loadCategories();
		} catch (err) {
			setError(getErrorMessage(err));
		}
	};

	return (
		<div className="container admin-page">
			<div className="admin-header">
				<h2 className="section-title">Quản trị danh mục</h2>
				<span className="admin-count">
					{categories.length} danh mục
				</span>
			</div>

			<form className="admin-card" onSubmit={handleSubmit}>
				<h3 className="admin-card-title">
					{editingId
						? `Sửa danh mục #${editingId}`
						: "Thêm danh mục mới"}
				</h3>

				<div className="admin-form-grid">
					<div className="admin-field admin-field--full">
						<label htmlFor="category-name">Tên danh mục</label>
						<input
							id="category-name"
							type="text"
							placeholder="VD: Wig Cosplay, Trang phục Genshin, Phụ kiện..."
							value={name}
							onChange={(e) => setName(e.target.value)}
							maxLength={100}
							required
						/>
					</div>
				</div>

				{error && (
					<p className="admin-alert admin-alert--error">{error}</p>
				)}
				{message && (
					<p className="admin-alert admin-alert--success">
						{message}
					</p>
				)}

				<div className="admin-form-actions">
					<button
						className="admin-btn"
						type="submit"
						disabled={submitting}
					>
						{submitting
							? "Đang lưu..."
							: editingId
								? "Lưu cập nhật"
								: "Thêm danh mục"}
					</button>
					{editingId && (
						<button
							type="button"
							className="admin-btn admin-btn--outline"
							onClick={resetForm}
							disabled={submitting}
						>
							Hủy sửa
						</button>
					)}
				</div>
			</form>

			<div className="admin-card">
				<h3 className="admin-card-title">Danh sách danh mục</h3>
				<div className="admin-table-wrap">
					{loading ? (
						<p className="admin-empty">Đang tải danh mục...</p>
					) : (
						<table className="admin-table">
							<thead>
								<tr>
									<th>ID</th>
									<th>Tên danh mục</th>
									<th>Số sản phẩm</th>
									<th>Thao tác</th>
								</tr>
							</thead>
							<tbody>
								{categories.length === 0 ? (
									<tr>
										<td colSpan={4} className="admin-empty">
											Chưa có danh mục nào.
										</td>
									</tr>
								) : (
									categories.map((cat) => {
										const count = Number(
											cat.productCount ?? 0,
										);
										return (
											<tr key={cat.id}>
												<td className="admin-id">
													#{cat.id}
												</td>
												<td>{cat.name}</td>
												<td>
													<span
														className={`admin-stock-pill ${
															count > 0
																? "admin-stock-pill--in"
																: "admin-stock-pill--out"
														}`}
													>
														{count > 0
															? `${count} sản phẩm`
															: "Trống"}
													</span>
												</td>
												<td>
													<div className="admin-row-actions">
														<button
															type="button"
															className="admin-btn admin-btn--sm admin-btn--outline"
															onClick={() =>
																handleEdit(cat)
															}
														>
															Sửa
														</button>
														<button
															type="button"
															className="admin-btn admin-btn--sm admin-btn--danger"
															disabled={count > 0}
															title={
																count > 0
																	? "Không thể xóa danh mục đang có sản phẩm"
																	: "Xóa danh mục"
															}
															onClick={() =>
																handleDelete(
																	cat,
																)
															}
														>
															Xóa
														</button>
													</div>
												</td>
											</tr>
										);
									})
								)}
							</tbody>
						</table>
					)}
				</div>
			</div>
		</div>
	);
}
