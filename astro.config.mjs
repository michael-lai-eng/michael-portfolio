import { defineConfig } from 'astro/config';

export default defineConfig({
    build: {
        assets: 'assets'  // 把 _astro 改成 assets，避免底線開頭的問題
    }
});