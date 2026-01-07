# TaskFlow v2

Una aplicación moderna de gestión de tareas construida con Next.js 16, React 19, TypeScript y React Query. Este proyecto demuestra patrones avanzados de desarrollo frontend con optimistic updates, prefetching, manejo de estado offline y una arquitectura escalable.

## 🚀 Stack Tecnológico

### Frontend (Web)

- **Next.js 16.1.1** - Framework React con App Router
- **React 19.2.3** - Biblioteca UI con React Compiler
- **TypeScript 5** - Tipado estático
- **Tailwind CSS 4** - Framework de estilos utility-first
- **React Query** - Manejo de estado del servidor con caché persistente
- **Zustand** - Estado global ligero para UI
- **Zod** - Validación de esquemas runtime

### Backend (API)

- **Express.js** - Framework web minimalista
- **TypeScript** - Tipado end-to-end
- **CORS** - Configuración de recursos compartidos

### Arquitectura

- **Monorepo** con Turborepo
- **Server Components & Client Components** - Arquitectura híbrida de Next.js
- **Optimistic UI** - Actualizaciones instantáneas con rollback automático

## 📁 Estructura del Proyecto

```
taskflow-v2/
├── apps/
│   ├── api/                          # Backend Express
│   │   └── src/
│   │       ├── controllers/          # Lógica de controladores
│   │       ├── routes/               # Definición de rutas
│   │       ├── services/             # Lógica de negocio
│   │       └── types/                # Tipos TypeScript
│   │
│   └── web/                          # Frontend Next.js
│       └── src/
│           ├── app/                  # App Router (Next.js 13+)
│           │   ├── layout.tsx        # Layout raíz
│           │   ├── page.tsx          # Página home
│           │   ├── provider.tsx      # Providers globales
│           │   └── tasks/            # Ruta /tasks
│           │
│           ├── components/
│           │   ├── feedback/         # Componentes de feedback
│           │   │   ├── error-state.tsx
│           │   │   └── offline-banner.tsx
│           │   ├── navigation/       # Componentes de navegación
│           │   │   └── prefetch-link.tsx
│           │   └── shared/           # Componentes compartidos
│           │       ├── header.tsx
│           │       ├── navigation-loader.tsx
│           │       ├── toast.tsx
│           │       └── transition-link.tsx
│           │
│           ├── hooks/                # React Hooks personalizados
│           │   ├── use-navigation-events.ts
│           │   ├── use-online-status.ts
│           │   ├── use-prefetch-tasks.ts
│           │   ├── use-task-mutation.ts
│           │   └── use-toast.ts
│           │
│           ├── lib/                  # Utilidades y configuración
│           │   ├── api.error.ts
│           │   ├── errors.ts
│           │   ├── fetcher.ts
│           │   ├── network.ts
│           │   ├── react-query.ts
│           │   └── react-query-provider.tsx
│           │
│           ├── modules/              # Módulos de features
│           │   └── tasks/
│           │       ├── api/
│           │       │   └── queries.ts
│           │       ├── components/
│           │       │   ├── task-create-form.tsx
│           │       │   ├── task-list.tsx
│           │       │   └── task-skeleton.tsx
│           │       ├── hooks/
│           │       │   └── use-task.ts
│           │       ├── schema.ts
│           │       └── types.ts
│           │
│           ├── services/             # API Services
│           │   └── task.api.ts
│           │
│           ├── stores/               # Zustand stores
│           │   └── ui.store.ts
│           │
│           └── types/                # Tipos globales
│               └── task.ts
│
└── packages/                         # Paquetes compartidos
    └── config/
        ├── eslint/
        └── prettier/
```

## ✨ Características Implementadas

### 1. Manejo Avanzado de Estado con React Query

#### Optimistic Updates

- **Creación de tareas**: Actualización instantánea de la UI antes de la confirmación del servidor
- **Eliminación de tareas**: Remoción inmediata con rollback automático en caso de error
- **Contexto de rollback**: Preserva el estado anterior para revertir en caso de fallo

```typescript
// Ejemplo de optimistic update
onMutate: async (title: string) => {
  await queryClient.cancelQueries({ queryKey: ["tasks"] });
  const previousTasks = queryClient.getQueryData<Task[]>(["tasks"]);

  const optimisticTask: Task = {
    id: `temp-${Date.now()}`,
    title,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  queryClient.setQueryData<Task[]>(["tasks"], (old) =>
    old ? [optimisticTask, ...old] : [optimisticTask]
  );

  return { previousTasks };
};
```

#### Caché Persistente

- **localStorage**: Persistencia automática de queries con `@tanstack/query-persist-client`
- **Configuración de TTL**: 24 horas de persistencia en localStorage
- **Rehydration**: Restauración automática del caché al recargar la página

#### Prefetching Inteligente

- **Hover-based prefetching**: Carga anticipada de datos al hacer hover sobre links
- **Navegación instantánea**: Los datos están listos antes de navegar
- **Cache-first strategy**: Utiliza datos en caché cuando están disponibles

```typescript
// Uso del prefetch en componentes
const prefetchTasks = usePrefetchTasks();

<PrefetchLink href="/tasks" onPrefetch={prefetchTasks}>
  Tasks
</PrefetchLink>;
```

### 2. Manejo de Estados de Carga y Errores

#### Suspense Boundaries

- **React Suspense**: Para loading states declarativos
- **useSuspenseQuery**: Integración con React Query para Server Components
- **Fallback components**: Skeletons personalizados durante la carga

#### Estados de Error

- **Error Boundaries**: Captura de errores con componentes de feedback
- **Normalización de errores**: Manejo consistente de errores de API
- **Retry mechanism**: Botones de reintento con callbacks personalizados

### 3. Experiencia Offline-First

#### Detección de Conectividad

- **useOnlineStatus**: Hook personalizado para detectar estado de red
- **Event listeners**: Escucha de eventos `online`/`offline` del navegador
- **Banner visual**: Indicador persistente cuando no hay conexión

#### Estrategia de Red

- **networkMode: "offlineFirst"**: Prioriza datos en caché cuando está offline
- **Stale-while-revalidate**: Muestra datos cacheados mientras actualiza en background
- **Invalidación inteligente**: Solo invalida queries cuando hay conexión

### 4. Sistema de Notificaciones (Toast)

#### Características

- **Auto-hide**: Notificaciones que se ocultan automáticamente
- **Duración configurable**: Control del tiempo de visualización
- **Acciones opcionales**: Botones de acción (Retry, Close) condicionales
- **Variantes de estado**: Success, Error con estilos diferenciados

```typescript
// Ejemplo de uso
showToast({
  title: "Successfully created task",
  variant: "success",
  description: `Created: ${task.title}`,
  autoHide: true,
  duration: 3000,
});
```

### 5. Navegación Mejorada

#### Transiciones Suaves

- **useTransition**: Transiciones no bloqueantes entre rutas
- **Visual feedback**: Barra de progreso durante la navegación
- **State management**: Control de estado de navegación con Zustand

#### Prefetching de Rutas

- **Link personalizado**: `PrefetchLink` con prefetch on-hover
- **router.push()**: Navegación client-side sin full page reload
- **Preservación de estado**: Mantiene el caché de React Query entre navegaciones

### 6. Prevención de Problemas de Hidratación

#### Patrón "Mounted"

Implementado en todos los componentes que usan APIs del navegador:

```typescript
const [mounted, setMounted] = useState(false);

useEffect(() => {
  queueMicrotask(() => setMounted(true));
}, []);

if (!mounted) return null;
```

#### Componentes Afectados

- `OfflineBanner`
- `Toast`
- `NavigationLoader`
- `TransitionLink`
- `TaskList`

Este patrón asegura que:

- No hay diferencias entre HTML del servidor y cliente
- APIs del navegador solo se acceden en el cliente
- Los componentes se renderizan consistentemente

### 7. Configuración de Tailwind CSS v4

#### Setup Moderno

```css
/* globals.css */
@import "tailwindcss";
```

#### PostCSS Config

```javascript
{
  plugins: {
    "@tailwindcss/postcss": {},
  },
}
```

### 8. Validación Runtime con Zod

```typescript
// Schema de validación
export const TasksSchema = z.array(
  z.object({
    id: z.string(),
    title: z.string(),
    completed: z.boolean(),
    createdAt: z.string(),
  })
);

// Uso en queries
const parsed = TasksSchema.safeParse(data);
if (!parsed.success) {
  throw new Error("Invalid tasks data shape");
}
```

## 🔧 Configuración y Desarrollo

### Requisitos Previos

- Node.js 20+
- npm o pnpm

### Variables de Entorno

Crear `.env.local` en `apps/web/`:

```bash
NEXT_PUBLIC_API_URL=http://localhost:4000
```

### Instalación

```bash
# Instalar dependencias
npm install

# Desarrollo (frontend + backend)
npm run dev

# Solo frontend
cd apps/web && npm run dev

# Solo backend
cd apps/api && npm run dev
```

### Scripts Disponibles

```bash
npm run dev         # Inicia ambos servidores en modo desarrollo
npm run build       # Construye para producción
npm run lint        # Ejecuta ESLint
```

## 🎯 Patrones y Mejores Prácticas

### 1. Separación de Concerns

- **Server Components** para renderizado inicial
- **Client Components** solo cuando se necesitan hooks o interactividad
- **Hooks personalizados** para lógica reutilizable

### 2. Type Safety

- TypeScript estricto en todo el proyecto
- Validación runtime con Zod
- Tipos compartidos entre cliente y servidor

### 3. Performance Optimizations

- **React Compiler**: Optimización automática de componentes
- **Prefetching**: Carga anticipada de recursos
- **Code splitting**: Carga bajo demanda de componentes
- **Memoización**: Prevención de re-renders innecesarios

### 4. User Experience

- **Optimistic UI**: Feedback instantáneo
- **Loading states**: Esqueletos mientras carga
- **Error handling**: Mensajes claros y opciones de recuperación
- **Offline support**: Funcionalidad básica sin conexión

### 5. Code Organization

- Estructura modular por features
- Componentes pequeños y enfocados
- Custom hooks para lógica compartida
- Servicios centralizados para API calls

## 🐛 Solución de Problemas Comunes

### Hydration Errors

**Problema**: Diferencias entre servidor y cliente
**Solución**: Usar el patrón `mounted` en componentes que usan APIs del navegador

### Cache Not Working

**Problema**: Los datos no persisten entre navegaciones
**Solución**:

- Verificar que `router.push()` se usa en lugar de `window.location.href`
- Asegurar que `staleTime` coincide entre prefetch y query

### Toast Showing Buttons Unnecessarily

**Problema**: Botones aparecen cuando no deberían
**Solución**: No pasar `actionLabel` si no se necesitan acciones

### Loading State Always Showing

**Problema**: Loading aparece aunque hay datos en caché
**Solución**: Usar `isLoading` en lugar de `isFetching`

## 📚 Recursos Adicionales

- [Next.js Documentation](https://nextjs.org/docs)
- [React Query Documentation](https://tanstack.com/query)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
- [Zustand Documentation](https://zustand-demo.pmnd.rs/)
- [Zod Documentation](https://zod.dev/)

## 🎓 Conceptos Clave Aprendidos

### React Query

- Diferencia entre `isLoading` y `isFetching`
- Uso de `useSuspenseQuery` vs `useQuery`
- Optimistic updates con rollback
- Persistencia de caché

### Next.js

- Server Components vs Client Components
- Hydration y SSR
- App Router y arquitectura moderna
- Manejo de metadata

### Performance

- Prefetching strategies
- Code splitting automático
- Memoización eficiente
- Client-side navigation

### UX Patterns

- Offline-first approach
- Progressive enhancement
- Optimistic UI
- Loading states declarativos

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

**Desarrollado con ❤️ usando Next.js, React Query y TypeScript**
