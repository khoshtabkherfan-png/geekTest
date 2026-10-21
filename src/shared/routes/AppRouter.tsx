import { createBrowserRouter } from "react-router-dom";
import { HomePage } from "@/features/Home";
import { ConsultationPage } from "@/features/ConsultationPage";
import { Layout } from "@/components/layout/Layout";
import { lazy } from "react";



const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Layout>
        <HomePage />
      </Layout>
    ),
  },
  {
    path: "/free-consultation",
    element: <ConsultationPage />,
  },

]);

export default router;
