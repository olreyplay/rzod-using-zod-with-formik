import { useFormik } from "formik";
import { z } from "zod";

const signupSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export default function App() {
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    validate: (values) => {
      const result = signupSchema.safeParse(values);

      if (result.success) return {};

      const fieldErrors = result.error.flatten().fieldErrors;

      const errors = {};
      for (const key in fieldErrors) {
        if (fieldErrors[key]?.length) {
          errors[key] = fieldErrors[key][0];
        }
      }

      return errors;
    },

    onSubmit: (values) => {
      console.log("✅ Valid submit:", values);
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <h2>Sign Up</h2>

      <label>
        Email
        <input
          type="email"
          name="email"
          onChange={formik.handleChange}
          value={formik.values.email}
        />
      </label>
      {formik.errors.email && <p>{formik.errors.email}</p>}

      <label>
        Password
        <input
          type="password"
          name="password"
          onChange={formik.handleChange}
          value={formik.values.password}
        />
      </label>
      {formik.errors.password && <p>{formik.errors.password}</p>}

      <button type="submit">Create account</button>
    </form>
  );
}
