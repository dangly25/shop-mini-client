import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { ProductService } from "../Core/services/product.service";
import type { ProductInput } from "../Core/services/product.service";
import type { Category } from "../Core/interfaces/api.interface";
import type { Product } from "../Core/Models/products";
import { getErrorMessage } from "../Core/services/api";
import { formatPrice } from "../Core/utils/format";

const EMPTY: ProductInput = {
	name: "",
	price: 0,
	stock: 0,
	categoryId: 0,
	image: "",
	description: "",
};

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set([
	"image/jpeg",
	"image/png",
	"image/webp",
	"image/gif",
]);

export default function AdminProductsPage() {
	const [products, setProducts] = useState<Product[]>([]);
	const [categories, setCategories] = useState<Category[]>([]);
	const [form, setForm] = useState<ProductInput>(EMPTY);
	const [editingId, setEditingId] = useState<number | null>(null);
	const [selectedFile, setSelectedFile] = useState<File | null>(null);
	const [previewUrl, setPreviewUrl] = useState("");
	const [loading, setLoading] = useState(true);
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState("");
	const [message, setMessage] = useState("");

	const fileInputRef = useRef<HTMLInputElement | null>(null);

	const loadProducts = () => {
		setLoading(true);
		ProductService.getProducts({ page: 1, limit: 50 })
			.then((res) => setProducts(res.items))
			.catch((err) => setError(getErrorMessage(err)))
			.finally(() => setLoading(false));
	};

	useEffect(() => {
		loadProducts();
		ProductService.getCategories()
			.then((cats) => {
				setCategories(cats);
				setForm((prev) =>
					prev.categoryId === 0 && cats.length > 0
						? { ...prev, categoryId: cats[0].id }
						: prev,
				);
			})
			.catch((err) => setError(getErrorMessage(err)));
	}, []);

	// Tạo URL tạm để xem trước file vừa chọn và thu hồi bộ nhớ khi đổi/xóa file
	useEffect(() => {
		if (!selectedFile) {
			setPreviewUrl("");
			return;
		}
		const objectUrl = URL.createObjectURL(selectedFile);
		setPreviewUrl(objectUrl);
		return () => URL.revokeObjectURL(objectUrl);
	}, [selectedFile]);

	const clearFileInput = () => {
		setSelectedFile(null);
		if (fileInputRef.current) {
			fileInputRef.current.value = "";
		}
	};

	const resetForm = () => {
		setForm({
			...EMPTY,
			categoryId: categories[0]?.id ?? 0,
		});
		setEditingId(null);
		clearFileInput();
	};

	const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (!file) return;

		if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
			setError("Chỉ chấp nhận file ảnh (.jpg, .jpeg, .png, .webp, .gif)");
			e.target.value = "";
			return;
		}
		if (file.size > MAX_IMAGE_SIZE) {
			setError("Dung lượng ảnh tối đa 5MB");
			e.target.value = "";
			return;
		}

		setError("");
		setSelectedFile(file);
	};

	const handleClearImage = () => {
		clearFileInput();
		setForm((prev) => ({ ...prev, image: "" }));
	};

	const handleEdit = (p: Product) => {
		setEditingId(p.id);
		setMessage("");
		setError("");
		clearFileInput();

		const matchedCategoryId =
			p.categoryId ??
			categories.find((c) => c.name === p.category)?.id ??
			categories[0]?.id ??
			0;

		setForm({
			name: p.name,
			price: Number(p.price),
			stock: p.stock,
			categoryId: matchedCategoryId,
			image: p.image ?? "",
			description: p.description ?? "",
		});
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();
		setError("");
		setMessage("");

		if (form.name.trim().length < 2) {
			setError("Tên sản phẩm tối thiểu 2 ký tự");
			return;
		}
		if (!form.categoryId || form.categoryId <= 0) {
			setError("Vui lòng chọn danh mục sản phẩm");
			return;
		}

		setSubmitting(true);
		try {
			let imageUrl = (form.image ?? "").trim();
			if (selectedFile) {
				imageUrl = await ProductService.uploadImage(selectedFile);
			}

			const payload: ProductInput = {
				...form,
				name: form.name.trim(),
				price: Number(form.price),
				stock: Number(form.stock),
				categoryId: Number(form.categoryId),
				image: imageUrl,
				description: (form.description ?? "").trim(),
			};

			if (editingId) {
				await ProductService.updateProduct(editingId, payload);
				setMessage("Đã cập nhật sản phẩm cosplay");
			} else {
				await ProductService.createProduct(payload);
				setMessage("Đã thêm sản phẩm cosplay mới");
			}
			resetForm();
			loadProducts();
		} catch (err) {
			setError(getErrorMessage(err));
		} finally {
			setSubmitting(false);
		}
	};

	const handleDelete = async (p: Product) => {
		if (!confirm(`Xóa "${p.name}"?`)) return;
		setError("");
		setMessage("");
		try {
			await ProductService.deleteProduct(p.id);
			setMessage("Đã xóa sản phẩm");
			if (editingId === p.id) resetForm();
			loadProducts();
		} catch (err) {
			setError(getErrorMessage(err));
		}
	};

	const displayImage = previewUrl || (form.image ?? "").trim();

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
									price:
										e.target.value === ""
											? 0
											: Number(e.target.value),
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
									stock:
										e.target.value === ""
											? 0
											: Number(e.target.value),
								})
							}
							required
						/>
					</div>

					<div className="admin-field admin-field--full">
						<label htmlFor="product-category">Danh mục</label>
						<select
							id="product-category"
							value={form.categoryId}
							onChange={(e) =>
								setForm({
									...form,
									categoryId: Number(e.target.value),
								})
							}
							required
						>
							{categories.length === 0 ? (
								<option value={0}>
									-- Chưa có danh mục --
								</option>
							) : (
								<>
									<option value={0} disabled>
										-- Chọn danh mục --
									</option>
									{categories.map((cat) => (
										<option key={cat.id} value={cat.id}>
											{cat.name}
										</option>
									))}
								</>
							)}
						</select>
					</div>

					<div className="admin-field admin-field--full">
						<label htmlFor="product-image-file">
							Ảnh sản phẩm (tải lên từ máy hoặc dán URL)
						</label>

						<div className="admin-upload-box">
							<div className="admin-image-preview">
								{displayImage ? (
									<img
										src={displayImage}
										alt="Xem trước ảnh sản phẩm"
									/>
								) : (
									<span>Chưa có ảnh</span>
								)}
							</div>

							<div className="admin-upload-controls">
								<input
									ref={fileInputRef}
									id="product-image-file"
									type="file"
									accept="image/png,image/jpeg,image/webp,image/gif"
									onChange={handleFileChange}
								/>

								<input
									id="product-image"
									type="text"
									placeholder="Hoặc dán đường dẫn ảnh (https://...)"
									value={form.image ?? ""}
									onChange={(e) => {
										clearFileInput();
										setForm({
											...form,
											image: e.target.value,
										});
									}}
								/>

								<div className="admin-upload-meta">
									<small>
										{selectedFile
											? `Đã chọn: ${selectedFile.name}`
											: "Hỗ trợ JPG, PNG, WebP, GIF (tối đa 5MB)"}
									</small>
									{displayImage && (
										<button
											type="button"
											className="admin-btn admin-btn--sm admin-btn--outline"
											onClick={handleClearImage}
										>
											Bỏ ảnh
										</button>
									)}
								</div>
							</div>
						</div>
					</div>

					<div className="admin-field admin-field--full">
						<label htmlFor="product-desc">Mô tả</label>
						<textarea
							id="product-desc"
							rows={3}
							placeholder="Mô tả chất liệu, phụ kiện đi kèm, kích cỡ..."
							value={form.description ?? ""}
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
					<button
						className="admin-btn"
						type="submit"
						disabled={submitting}
					>
						{submitting
							? selectedFile
								? "Đang tải ảnh & lưu..."
								: "Đang lưu..."
							: editingId
								? "Lưu cập nhật"
								: "Thêm sản phẩm"}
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
									<th>Danh mục</th>
									<th>Giá</th>
									<th>Tồn kho</th>
									<th>Thao tác</th>
								</tr>
							</thead>
							<tbody>
								{products.length === 0 ? (
									<tr>
										<td colSpan={6} className="admin-empty">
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
													{p.image ? (
														<img
															src={p.image}
															alt={p.name}
															className="admin-thumb"
														/>
													) : (
														<div className="admin-thumb-placeholder">
															No img
														</div>
													)}
													<span>{p.name}</span>
												</div>
											</td>
											<td>
												<span className="admin-category-pill">
													{p.category ||
														categories.find(
															(c) =>
																c.id ===
																p.categoryId,
														)?.name ||
														"—"}
												</span>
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
