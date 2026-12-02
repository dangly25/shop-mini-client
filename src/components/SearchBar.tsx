
import type { SortOrder } from "@/Core/interfaces";

type Props = {
  keyword: string;
  category: string;
  sort: SortOrder | "";
  categories: string[];
  onKeywordChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: SortOrder | "") => void;
};

export default function SearchBar(props: Props) {
  return (
    <div className="search-bar">
      <div className="search-input-wrapper">
        <span className="search-icon">⌕</span>

        <input
          type="text"
          placeholder="Tìm kiếm trang phục cosplay..."
          value={props.keyword}
          onChange={(e) => props.onKeywordChange(e.target.value)}
        />
      </div>

      <select
        value={props.category}
        onChange={(e) => props.onCategoryChange(e.target.value)}
      >
        <option value="">Tất cả danh mục</option>

        {props.categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <select
        value={props.sort}
        onChange={(e) =>
          props.onSortChange(e.target.value as SortOrder | "")
        }
      >
        <option value="">Sắp xếp mặc định</option>
        <option value="asc">Giá: thấp đến cao</option>
        <option value="desc">Giá: cao đến thấp</option>
      </select>
    </div>
  );
}
