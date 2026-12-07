import { defineConfig } from 'vite'

// у сайта несколько html страниц, их надо перечислить для сборки
export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        findingUs: 'finding-us.html',
        courses: 'courses.html',
        staff: 'staff.html',
        media: 'media.html',
        prospectus: 'prospectus.html',
      },
    },
  },
})
