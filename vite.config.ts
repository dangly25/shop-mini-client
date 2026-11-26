// import react from '@vitejs/plugin-react'
// import { defineConfig } from 'vite'
// import path from 'path'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
//   resolve: {
//     alias: {
//       "@": path.resolve(import.meta.dirname, "./src"),
//       "@components": path.resolve(import.meta.dirname, "./src/components"),
//       "@core": path.resolve(import.meta.dirname, "./src/Core"),
//     }
//   }
// })
// cách mới hơn 
/* Nếu dự án của bạn sau này có rất nhiều alias và
bạn thấy phiền khi phải sửa ở cả 2 chỗ, sử dụng thêm plugin vite-tsconfig-paths:

2. Khai báo trong vite.config.ts:ts
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  resolve: {
    tsconfigPaths: true,
  },
})

Hãy thận trọng khi sử dụng mã.
Khi dùng plugin này, Vite sẽ tự động đọc toàn bộ paths từ tsconfig.app.json. Từ đó về sau, mỗi lần muốn thêm đường dẫn mới, bạn chỉ cần sửa duy nhất trong file tsconfig.app.json. */

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  resolve: {
    tsconfigPaths: true,
  },
})
