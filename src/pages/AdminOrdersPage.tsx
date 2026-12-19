import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { ProductService } from "../Core/services/product.service";
import type { ProductInput } from "../Core/services/product.service";
import type { Product } from "../Core/Models/products";
import { getErrorMessage } from "../Core/services/api";
import { formatPrice } from "../Core/utils/format";

const EMPTY: ProductInput = {
	name: "",
	price: 0,
	stock: 0,
	categoryId: 1,
	image: "",
	description: "",
};

export default function AdminProductsPage() {
	const [products, setProducts] = useState<Product[]>([]);
	const [form, setForm] = useState<ProductInput>(EMPTY);
	const [editingId, setEditingId] = useState<number | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [message, setMessage] = useState("");

	const load = () => {
		setLoading(true);
		ProductService.getProducts({ page: 1, limit: 50 })
			.then((res) => setProducts(res.items))
			.catch((err) => setError(getErrorMessage(err)))
			.finally(() => setLoading(false));
	};

	useEffect(() => {
		load();
	}, []);

	const resetForm = () => {
		setForm(EMPTY);
		setEditingId(null);
	};

	const handleEdit = (p: Product) => {
		setEditingId(p.id);
		setMessage("");
		setError("");
		setForm({
			name: p.name,
			price: p.price,
			stock: p.stock,
			categoryId: p.categoryId ?? 1,
			image: p.image ?? "",
			description: p.description ?? "",
		});
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();
		setError("");
		setMessage("");
		try {
			if (editingId) {
				await ProductService.updateProduct(editingId, form);
				setMessage("Đã cập nhật sản phẩm cosplay");
			} else {
				await ProductService.createProduct(form);
				setMessage("Đã thêm sản phẩm cosplay mới");
			}
			resetForm();
			load();
		} catch (err) {
			setError(getErrorMessage(err));
		}
	};

	const handleDelete = async (p: Product) => {
		if (!confirm(`Xóa "${p.name}"?`)) return;
		setError("");
		setMessage("");
		try {
			await ProductService.deleteProduct(p.id);
			setMessage("Đã xóa sản phẩm");
			load();
		} catch (err) {
			setError(getErrorMessage(err));
		}
	};

	return (
		<div className="container admin-page">
			<div className="admin-header">
				<h2 className="section-title">Quản trị sản phẩm Cosplay</h2>
				<span className="admin-count">{products.length} sản phẩm</span>
			</div>

			<form className="admin-card" onSubmit={handleSubmit}>
				<h3 className="admin-card-title">
					{editingId
						? `Sửa sản phẩm #${editingId}`
						: "Thêm trang phục / phụ kiện mới"}
				</h3>

				<div className="admin-form-grid">
					<div className="admin-field admin-field--full">
						<label htmlFor="product-name">Tên sản phẩm</label>
						<input
							id="product-name"
							type="text"
							placeholder="VD: Trang phục Cosplay Furina Fontaine"
							value={form.name}
							onChange={(e) =>
								setForm({ ...form, name: e.target.value })
							}
							required
						/>
					</div>

					<div className="admin-field">
						<label htmlFor="product-price">Giá bán (VNĐ)</label>
						<input
							id="product-price"
							type="number"
							min={0}
							value={form.price}
							onChange={(e) =>
								setForm({
									...form,
									price: Number(e.target.value),
								})
							}
							required
						/>
					</div>

					<div className="admin-field">
						<label htmlFor="product-stock">Tồn kho</label>
						<input
							id="product-stock"
							type="number"
							min={0}
							value={form.stock}
							onChange={(e) =>
								setForm({
									...form,
									stock: Number(e.target.value),
								})
							}
							required
						/>
					</div>

					<div className="admin-field">
						<label htmlFor="product-category">
							Mã danh mục (categoryId)
						</label>
						<input
							id="product-category"
							type="number"
							min={1}
							value={form.categoryId}
							onChange={(e) =>
								setForm({
									...form,
									categoryId: Number(e.target.value),
								})
							}
							required
						/>
					</div>

					<div className="admin-field">
						<label htmlFor="product-image">
							Đường dẫn ảnh (URL hoặc để trống)
						</label>
						<input
							id="product-image"
							type="text"
							placeholder="https://..."
							value={form.image}
							onChange={(e) =>
								setForm({ ...form, image: e.target.value })
							}
						/>
					</div>

					<div className="admin-field admin-field--full">
						<label htmlFor="product-desc">Mô tả</label>
						<textarea
							id="product-desc"
							rows={3}
							placeholder="Mô tả chất liệu, phụ kiện đi kèm, kích cỡ..."
							value={form.description}
							onChange={(e) =>
								setForm({
									...form,
									description: e.target.value,
								})
							}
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
					<button className="admin-btn" type="submit">
						{editingId ? "Lưu cập nhật" : "Thêm sản phẩm"}
					</button>
					{editingId && (
						<button
							type="button"
							className="admin-btn admin-btn--outline"
							onClick={resetForm}
						>
							Hủy sửa
						</button>
					)}
				</div>
			</form>

			<div className="admin-card">
				<h3 className="admin-card-title">Danh sách sản phẩm</h3>
				<div className="admin-table-wrap">
					{loading ? (
						<p className="admin-empty">Đang tải sản phẩm...</p>
					) : (
						<table className="admin-table">
							<thead>
								<tr>
									<th>ID</th>
									<th>Tên trang phục</th>
									<th>Giá</th>
									<th>Tồn kho</th>
									<th>Thao tác</th>
								</tr>
							</thead>
							<tbody>
								{products.length === 0 ? (
									<tr>
										<td colSpan={5} className="admin-empty">
											Chưa có sản phẩm nào.
										</td>
									</tr>
								) : (
									products.map((p) => (
										<tr key={p.id}>
											<td className="admin-id">
												#{p.id}
											</td>
											<td>
												<div className="admin-product-cell">
													{p.image && (
														<img
															src={p.image}
															alt={p.name}
															className="admin-thumb"
														/>
													)}
													<span>{p.name}</span>
												</div>
											</td>
											<td className="admin-price">
												{formatPrice(Number(p.price))}
											</td>
											<td>
												<span
													className={`admin-stock-pill ${
														p.stock > 0
															? "admin-stock-pill--in"
															: "admin-stock-pill--out"
													}`}
												>
													{p.stock > 0
														? `Còn ${p.stock}`
														: "Hết hàng"}
												</span>
											</td>
											<td>
												<div className="admin-row-actions">
													<button
														type="button"
														className="admin-btn admin-btn--sm admin-btn--outline"
														onClick={() =>
															handleEdit(p)
														}
													>
														Sửa
													</button>
													<button
														type="button"
														className="admin-btn admin-btn--sm admin-btn--danger"
														onClick={() =>
															handleDelete(p)
														}
													>
														Xóa
													</button>
												</div>
											</td>
										</tr>
									))
								)}
							</tbody>
						</table>
					)}
				</div>
			</div>
		</div>
	);
}
