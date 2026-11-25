
import type { ReactNode } from "react";

type GenericListProps<T> = {
    items: T[];
    getKey: (item: T) => string | number;
    renderItem: (item: T) => ReactNode;
    emptyMessage?: string;
    className?: string;
};

export default function GenericList<T,>({
    items,
    getKey,
    renderItem,
    emptyMessage = "Không có dữ liệu",
    className = "generic-list"
}: GenericListProps<T>) {

    if (items.length === 0) {
        return <p>{emptyMessage}</p>;
    }

    return (
        <div className={className}>
            {items.map((item) => (
                <div key={getKey(item)}>
                    {renderItem(item)}
                </div>
            ))}
        </div>
    );
}

/* T: kiểu dữ liệu tổng quát.

items: mảng dữ liệu.

getKey: lấy ID của phần tử.

renderItem: quyết định giao diện của phần tử.

ReactNode: cho phép render JSX. */