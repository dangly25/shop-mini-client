
import { products } from "../data/products";
import type { Product } from "../Models/products";

import {
    SuccessResult,
    NotFoundResult
} from "../BaseModel";

export class ProductService {

    // Lấy toàn bộ sản phẩm
    static getAll() {
        return new SuccessResult<Product[]>(
            "Lấy danh sách sản phẩm thành công",
            products
        );
    }

    // Lấy sản phẩm theo ID
    static getById(id: number) {
        const product = products.find(
            (item) => item.id === id
        );

        if (!product) {
            return new NotFoundResult<Product>(
                "Không tìm thấy sản phẩm"
            );
        }

        return new SuccessResult<Product>(
            "Lấy thông tin sản phẩm thành công",
            product
        );
    }
}
