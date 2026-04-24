# Sistema de Gestión para Micro y Pequeños Negocios (SaaS Multiempresa)

## 1. Visión del Producto

Sistema web (y posteriormente app móvil) para la gestión operativa y financiera de pequeños negocios.

**Enfoque:**
- Multiempresa (SaaS)
- Modular
- Adaptable a diferentes tipos de negocio

**Propuesta de valor:**
> Un sistema simple para controlar ventas, caja, inventario y operación diaria sin depender de Excel o memoria.

---

## 2. Arquitectura Conceptual

### Capa 1: Núcleo Universal
Funcionalidades comunes para todos los negocios:

- Autenticación y roles
- Empresas y sucursales
- Clientes y proveedores
- Productos y servicios
- Inventario
- Caja
- Ventas
- Compras
- Cuentas por cobrar/pagar
- Reportes
- Auditoría

---

### Capa 2: Motor Configurable

Permite adaptar el sistema según el negocio:

- Uso de productos vs. servicios
- Activación de módulos
- Configuración de flujos

---

### Capa 3: Módulos Especializados

- Agenda
- Órdenes de trabajo
- Comisiones
- Sucursales múltiples
- Facturación electrónica
- App móvil
- BI avanzado

---

## 3. Módulos del MVP

### A. Autenticación
- Login
- Recuperación de contraseña
- Roles (admin, cajero, operador)
- Multiempresa

---

### B. Empresas
- Crear empresa
- Configuración
- Sucursales

---

### C. Catálogo
- Productos
- Servicios
- Categorías
- Precios y costos

---

### D. Inventario
- Stock
- Movimientos
- Ajustes
- Stock mínimo

---

### E. Ventas
- Registro de ventas
- Métodos de pago
- Estados
- Detalle de productos

---

### F. Caja
- Apertura/cierre
- Movimientos
- Arqueo

---

### G. Compras
- Registro
- Entrada a inventario
- Cuentas por pagar

---

### H. Clientes y Proveedores
- Historial
- Contacto
- Saldos

---

### I. Reportes
- Ventas
- Inventario
- Flujo de caja
- Productos más vendidos

---

## 4. Adaptación por Tipo de Negocio

### Barbería
- Agenda
- Servicios por tiempo
- Comisiones
- Productos

---

### Taller de motos
- Órdenes de trabajo
- Vehículos
- Repuestos
- Mano de obra
- Estados del trabajo

---

### Comercio general
- Inventario
- Compras
- Caja

---

## 5. Estructura del Sistema

- Dashboard
- Ventas
- Caja
- Inventario
- Compras
- Clientes
- Proveedores
- Reportes
- Configuración
- Usuarios
- Módulos especiales

---

## 6. Modelo de Datos Base

Tablas principales:

- users
- businesses
- branches
- customers
- suppliers
- products
- services
- inventory_movements
- cash_sessions
- sales
- sale_items
- purchases
- accounts_receivable
- accounts_payable
- vehicles
- work_orders
- appointments
- commissions
- audit_logs

**Clave:**
> Todo debe tener `business_id` (multiempresa)

---

## 7. Stack Tecnológico

### Recomendado para MVP

- Frontend: Next.js
- UI: Tailwind
- Backend: Route Handlers
- Base de datos: PostgreSQL
- Auth: Supabase
- ORM: Prisma
- Hosting: Vercel + Supabase

---

## 8. Metodología por Etapas

---

### Etapa 0: Definición

**Objetivo:**
Definir producto

**Entregables:**
- MVP definido
- Usuario objetivo
- Problema claro

---

### Etapa 1: Diseño

**Entregables:**
- Wireframes
- Flujos
- Historias de usuario

---

### Etapa 2: Arquitectura

**Entregables:**
- Base de datos
- Roles
- Seguridad

---

### Etapa 3: Desarrollo MVP

Orden:

1. Auth
2. Empresas
3. Catálogo
4. Inventario
5. Ventas
6. Caja
7. Reportes

---

### Etapa 4: Piloto

- Probar con barbería
- Probar con taller

---

### Etapa 5: Ajustes

- UX
- Módulos extra
- Correcciones

---

### Etapa 6: Escalado

- Monetización
- Planes
- Marketing

---

## 9. KPIs

### Producto
- Tiempo de venta
- Errores
- Uso diario

### Negocio
- Clientes activos
- MRR
- Retención

---

## 10. Qué NO hacer al inicio

- Facturación electrónica compleja
- Nómina
- Contabilidad avanzada
- App móvil completa
- Exceso de reportes

---

## 11. Versión V1 Vendible

Debe permitir:

1. Crear empresa
2. Crear usuarios
3. Crear productos
4. Registrar clientes
5. Vender
6. Controlar inventario
7. Manejar caja
8. Ver reportes

---

## 12. Modelo de Monetización

- Plan básico
- Plan pro
- Plan por módulos
- Plan por sucursal

---

## 13. Roadmap 12 Semanas

### Semanas 1–2
Definición

### Semanas 3–4
Auth + estructura

### Semanas 5–6
Catálogo + inventario

### Semanas 7–8
Ventas + caja

### Semanas 9–10
Pruebas

### Semanas 11–12
Lanzamiento

---

## 14. Concepto Final

> Sistema operativo-financiero para pequeños negocios con núcleo común y módulos por sector.

---

## 15. Siguiente Paso

1. Definir MVP exacto
2. Diseñar base de datos
3. Crear backlog
4. Iniciar desarrollo  