import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  base: "/rzod-using-zod-with-formik/",
  plugins: [react()],
});
