import {
  BarChart3,
  Boxes,
  Factory,
  LayoutDashboard,
  type LucideIcon,
  Settings,
  ShoppingCart,
  Truck,
  Users,
  Wallet,
  PackagePlus,
} from "lucide-react";

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  /** Fase del plan en la que se construye el módulo. */
  phase: number;
  description: string;
};

export const navigation: NavItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    phase: 3,
    description: "Ventas, utilidad, inventario y pedidos de un vistazo.",
  },
  {
    title: "Productos",
    href: "/productos",
    icon: Boxes,
    phase: 4,
    description: "Catálogo, existencias, movimientos y alertas de stock bajo.",
  },
  {
    title: "Ventas",
    href: "/ventas",
    icon: ShoppingCart,
    phase: 5,
    description: "Cotizaciones, pedidos, pagos, cancelaciones y devoluciones.",
  },
  {
    title: "Clientes",
    href: "/clientes",
    icon: Users,
    phase: 5,
    description: "Datos de contacto, historial de compras y observaciones.",
  },
  {
    title: "Finanzas",
    href: "/finanzas",
    icon: Wallet,
    phase: 6,
    description: "Ingresos, gastos, cuentas por cobrar y pagar, aportes y retiros.",
  },
  {
    title: "Proveedores",
    href: "/proveedores",
    icon: Factory,
    phase: 6,
    description: "Contactos, condiciones, cotizaciones y evaluación.",
  },
  {
    title: "Compras",
    href: "/compras",
    icon: PackagePlus,
    phase: 6,
    description: "Órdenes de compra y recepción de mercancía.",
  },
  {
    title: "Entregas",
    href: "/entregas",
    icon: Truck,
    phase: 7,
    description: "Entregas por zona, responsable, costo y estado.",
  },
  {
    title: "Reportes",
    href: "/reportes",
    icon: BarChart3,
    phase: 7,
    description: "Ventas, ganancias, rentabilidad e inventario, con exportación.",
  },
  {
    title: "Configuración",
    href: "/configuracion",
    icon: Settings,
    phase: 2,
    description: "Negocio, usuarios, roles, zonas de entrega y bitácora.",
  },
];

export function findNavItem(pathname: string): NavItem | undefined {
  return navigation.find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`));
}
