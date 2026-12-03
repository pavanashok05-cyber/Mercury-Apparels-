import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import { SiteContentProvider } from "@/context/SiteContentContext";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Home } from "@/pages/Home";
import { About } from "@/pages/About";
import { Manufacturing } from "@/pages/Manufacturing";
import { Products } from "@/pages/Products";
import { ProductDetail } from "@/pages/ProductDetail";
import { ProductionProcess } from "@/pages/ProductionProcess";
import { QualityControl } from "@/pages/QualityControl";
import { Gallery } from "@/pages/Gallery";
import { BulkOrders } from "@/pages/BulkOrders";
import { Contact } from "@/pages/Contact";
import { NotFound } from "@/pages/NotFound";
const AdminLogin = lazy(() =>
  import("@/pages/admin/Login").then((module) => ({
    default: module.AdminLogin,
  })),
);
const AdminLayout = lazy(() =>
  import("@/pages/admin/AdminLayout").then((module) => ({
    default: module.AdminLayout,
  })),
);
const Dashboard = lazy(() =>
  import("@/pages/admin/Dashboard").then((module) => ({
    default: module.Dashboard,
  })),
);
const AdminProducts = lazy(() =>
  import("@/pages/admin/AdminProducts").then((module) => ({
    default: module.AdminProducts,
  })),
);
const ProductEditor = lazy(() =>
  import("@/pages/admin/ProductEditor").then((module) => ({
    default: module.ProductEditor,
  })),
);
const AdminEnquiries = lazy(() =>
  import("@/pages/admin/AdminEnquiries").then((module) => ({
    default: module.AdminEnquiries,
  })),
);
const SiteContentEditor = lazy(() =>
  import("@/pages/admin/SiteContentEditor").then((module) => ({
    default: module.SiteContentEditor,
  })),
);
const Media = lazy(() =>
  import("@/pages/admin/Media").then((module) => ({
    default: module.Media,
  })),
);

function AdminRouteFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f6f4ef]">
      <span className="h-8 w-8 animate-spin rounded-full border border-ink-950/15 border-t-ink-950" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SiteContentProvider>
        <AuthProvider>
          <Suspense fallback={<AdminRouteFallback />}>
            <Routes>
            <Route element={<PublicLayout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="manufacturing" element={<Manufacturing />} />
              <Route path="products" element={<Products />} />
              <Route path="products/:slug" element={<ProductDetail />} />
              <Route path="production-process" element={<ProductionProcess />} />
              <Route path="quality-control" element={<QualityControl />} />
              <Route path="gallery" element={<Gallery />} />
              <Route path="bulk-orders" element={<BulkOrders />} />
              <Route path="contact" element={<Contact />} />
            </Route>

            <Route path="admin/login" element={<AdminLogin />} />
            <Route path="admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="products/new" element={<ProductEditor />} />
              <Route path="products/:id/edit" element={<ProductEditor />} />
              <Route path="enquiries" element={<AdminEnquiries />} />
              <Route path="content" element={<SiteContentEditor />} />
              <Route path="media" element={<Media />} />
            </Route>

            <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </AuthProvider>
      </SiteContentProvider>
    </BrowserRouter>
  );
}
