
import { products } from "../../Core/data/products";

import { KeyValueDropdown } from "@/Core/BaseModel";

import GenericList from "../common/GenericList";

export default function CategoryList() {

    // Bước 1: Lấy danh sách category không trùng nhau
    const uniqueCategories = [
        ...new Set(products.map((p) => p.category))
    ];

    // Bước 2: Chuyển thành KeyValueDropdown
    const categoryItems: KeyValueDropdown<string>[] =
        uniqueCategories.map(
            (category, ) =>
                new KeyValueDropdown(
                    category,
                    category
                )
        );
        
    // uniqueCategories.map(
    //     (category) => new KeyValueDropdown(category, category)
    // );

    return (
        <section className="container category-section">

            <h2 className="section-title">
                Danh mục sản phẩm
            </h2>

            <GenericList<KeyValueDropdown<string>>
                items={categoryItems}
                getKey={(item) => item.key}
                renderItem={(item) => (
                    <button className="category-item">
                        {item.value}
                    </button>
                )}
                emptyMessage="Chưa có danh mục"
                className="category-list"
            />

        </section>
    );
}
