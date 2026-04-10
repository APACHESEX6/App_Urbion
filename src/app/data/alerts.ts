import { AlertType, AlertCategory } from "../components/AlertCard";

export interface Alert {
  id: string;
  type: AlertType;
  category: AlertCategory;
  title: string;
  description: string;
  location: string;
  time: string;
  image?: string;
  duration?: string;
}

export const mockAlerts: Alert[] = [
  {
    id: "1",
    type: "critical",
    category: "water",
    title: "⚠️ Corte de Agua Programado",
    description: "Se realizará mantenimiento en la red de distribución. El servicio estará suspendido durante 6 horas.",
    location: "Barrio Centro",
    time: "Hace 15 min",
    image: "https://images.unsplash.com/photo-1758826898770-c76ce24b4eff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlciUyMHBpcGUlMjBpbmZyYXN0cnVjdHVyZXxlbnwxfHx8fDE3NzQ1NDkwNDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "14:00 - 20:00",
  },
  {
    id: "2",
    type: "critical",
    category: "electricity",
    title: "🔌 Corte de Luz por Emergencia",
    description: "Falla en transformador principal. Técnicos trabajando en reparación urgente.",
    location: "Zona Norte",
    time: "Hace 30 min",
    image: "https://images.unsplash.com/photo-1640236889589-893a760312ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMG91dGFnZSUyMGVsZWN0cmljaXR5JTIwbGluZXN8ZW58MXx8fHwxNzc0NTU5OTg4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "Hasta las 18:00",
  },
  {
    id: "3",
    type: "critical",
    category: "emergency",
    title: "🚨 Derrumbe en Vía Principal",
    description: "Deslizamiento de tierra obstruye completamente la vía. Tránsito cerrado. Usar rutas alternas.",
    location: "Av. Principal Km 12",
    time: "Hace 1 hora",
    image: "https://images.unsplash.com/photo-1706580513951-a8a3a7bb9fc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5kc2xpZGUlMjByb2FkJTIwZGFtYWdlfGVufDF8fHx8MTc3NDU1OTk4OXww&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "Indefinido",
  },
  {
    id: "4",
    type: "warning",
    category: "construction",
    title: "🏗️ Obras en Calle Principal",
    description: "Reparación de pavimento. Vía habilitada solo para residentes. Desvíos señalizados.",
    location: "Calle 5ta",
    time: "Hace 2 horas",
    image: "https://images.unsplash.com/photo-1769921515533-679700d54301?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXQlMjBjb25zdHJ1Y3Rpb24lMjByb2Fkd29ya3xlbnwxfHx8fDE3NzQ1NTk5ODl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "5 días",
  },
  {
    id: "5",
    type: "info",
    category: "event",
    title: "🎉 Festival Cultural de Barrio",
    description: "Gran celebración comunitaria con música, comida y actividades para toda la familia. ¡No te lo pierdas!",
    location: "Plaza Central",
    time: "Hace 3 horas",
    image: "https://images.unsplash.com/photo-1761503390713-a1fd8b8bb6c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBldmVudCUyMGZlc3RpdmFsfGVufDF8fHx8MTc3NDUxMDk1OXww&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "Sábado 15:00",
  },
  {
    id: "6",
    type: "warning",
    category: "emergency",
    title: "🚑 Emergencia Médica Atendida",
    description: "Servicios de emergencia en el lugar. Vía temporalmente cerrada. Se solicita precaución.",
    location: "Av. Libertad esq. 3ra",
    time: "Hace 4 horas",
    image: "https://images.unsplash.com/photo-1597188558265-f0fb7428a243?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWVyZ2VuY3klMjB2ZWhpY2xlJTIwYW1idWxhbmNlfGVufDF8fHx8MTc3NDU1OTk5MHww&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "30 min aprox",
  },
  {
    id: "7",
    type: "warning",
    category: "traffic",
    title: "🚗 Tráfico Pesado",
    description: "Congestionamiento vehicular severo debido a hora pico. Se recomienda usar rutas alternas.",
    location: "Autopista Sur",
    time: "Hace 5 horas",
    image: "https://images.unsplash.com/photo-1645225400050-541fa1bf3131?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFmZmljJTIwamFtJTIwY2l0eXxlbnwxfHx8fDE3NzQ1NTk5OTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "17:00 - 19:00",
  },
  {
    id: "8",
    type: "info",
    category: "water",
    title: "💧 Instalación de Medidores",
    description: "Personal autorizado realizará instalación de nuevos medidores digitales. Por favor estar atentos.",
    location: "Sector Las Flores",
    time: "Hace 6 horas",
    duration: "Toda la semana",
  },
  {
    id: "9",
    type: "success",
    category: "electricity",
    title: "✅ Servicio Restablecido",
    description: "El suministro eléctrico ha sido restablecido completamente en la zona afectada.",
    location: "Zona Este",
    time: "Hace 8 horas",
  },
  {
    id: "10",
    type: "info",
    category: "event",
    title: "📚 Mercado de Pulgas Dominical",
    description: "Ven a descubrir tesoros únicos en nuestro mercado comunitario. Libros, ropa, antigüedades y más.",
    location: "Parque Municipal",
    time: "Hace 10 horas",
    duration: "Domingo 09:00",
  },
  {
    id: "11",
    type: "warning",
    category: "traffic",
    title: "🚧 Cierre Parcial de Vía",
    description: "Trabajos de señalización vial. Un carril habilitado. Circular con precaución.",
    location: "Calle 10ma",
    time: "Hace 12 horas",
    duration: "3 días",
  },
  {
    id: "12",
    type: "info",
    category: "construction",
    title: "🔨 Mejoras en Aceras",
    description: "Renovación de veredas peatonales. Accesos mantenidos, señalización temporal instalada.",
    location: "Barrio San José",
    time: "Ayer",
    duration: "2 semanas",
  },
];
