import { privateRoutes } from './privateRoutes';
import publicRoutes from './publicRoutes';
import MainLayout from '../../layout/MainLayout';
import ProtectRoute from './ProtectRoute';

import { sellerRoutes } from './sellerRoutes';
import { adminRoutes } from './adminRoutes'; // Assuming adminRoutes is structured similarly to sellerRoutes

export const getRoutes = () => {

    // --- 1. Identify the InvoicePage component ---
    // We need to get the actual React component (InvoicePage) once.
    // We'll try to find it from either sellerRoutes or adminRoutes.
    // It's best if InvoicePage is directly imported if it's truly a shared component.
    // For now, let's assume it's initially defined in sellerRoutes and we extract its element.
    const sellerInvoiceRouteConfig = sellerRoutes.find(
        (route) => route.path === '/seller/dashboard/order/invoice/:orderId'
    );
    const InvoicePageComponent = sellerInvoiceRouteConfig ? sellerInvoiceRouteConfig.element : null;

    // If InvoicePageComponent is still null, it means it's not defined in sellerRoutes.
    // You might want a fallback here, or ensure it's always in sellerRoutes.
    if (!InvoicePageComponent) {
        console.error("InvoicePage component not found in sellerRoutes. Cannot configure invoice routes.");
        // You might return a minimal set of routes or throw an error here.
        return [...publicRoutes, { path: '/', element: <MainLayout />, children: [] }];
    }


    // --- 2. Filter out all standalone invoice routes from privateRoutes ---
    // This ensures these paths never get rendered inside MainLayout.
    const pathsToExcludeFromMainLayout = [
        '/seller/dashboard/order/invoice/:orderId',
        '/admin/dashboard/order/invoice/:orderId',
    ];

    const filteredPrivateRoutes = privateRoutes.filter(
        (route) => !pathsToExcludeFromMainLayout.includes(route.path)
    );

    // --- 3. Wrap the remaining (MainLayout-bound) private routes with ProtectRoute ---
    const protectedRoutesForLayout = filteredPrivateRoutes.map(r => {
        return {
            ...r,
            element: <ProtectRoute route={r}>{r.element}</ProtectRoute>
        };
    });

    // --- 4. Define the MainLayout wrapper route ---
    const mainLayoutWrapperRoute = {
        path: '/',
        element: <MainLayout />,
        children: protectedRoutesForLayout // These are the routes that get header/sidebar
    };

    // --- 5. Define the standalone InvoicePage routes for Seller and Admin ---

    // Seller Invoice Route (reusing the config found earlier)
    const standaloneSellerInvoiceRoute = {
        ...sellerInvoiceRouteConfig, // Use original config for path, exact etc.
        element: <ProtectRoute route={sellerInvoiceRouteConfig}>{InvoicePageComponent}</ProtectRoute>
    };

    // Admin Invoice Route (create a new one, using the same component)
    const adminInvoiceRouteBase = adminRoutes.find(
        (route) => route.path === '/admin/dashboard/order/invoice/:orderId'
    ) || { // If not found in adminRoutes, create a default base
        path: '/admin/dashboard/order/invoice/:orderId',
        status: 'admin', // Assume default admin status if not explicitly defined
    };

    const standaloneAdminInvoiceRoute = {
        ...adminInvoiceRouteBase,
        element: <ProtectRoute route={adminInvoiceRouteBase}>{InvoicePageComponent}</ProtectRoute>
    };


    // --- 6. Assemble the final array of all top-level routes ---
    const allAppRoutes = [
        ...publicRoutes,
        mainLayoutWrapperRoute, // Contains routes with MainLayout
        standaloneSellerInvoiceRoute, // Standalone seller invoice
        standaloneAdminInvoiceRoute,  // Standalone admin invoice
    ];

    return allAppRoutes;
};