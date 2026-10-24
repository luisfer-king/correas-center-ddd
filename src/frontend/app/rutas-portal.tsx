import '../features/iam/presentation/avatar-usuario.css'
import { lazy, Suspense } from 'react'
const VistaGamaCategoria = lazy(() => import('../features/catalog/presentation/vista-gama-categoria').then(m => ({ default: m.VistaGamaCategoria })))
// CMS: integración explícita y navegación central v2
const PortalCms = lazy(() => import('../features/cms/presentation/portal-cms').then(m => ({ default: m.PortalCms })))
const InicioCms = lazy(() => import('../features/cms/presentation/inicio-cms').then(m => ({ default: m.InicioCms })))
const ListadoTipoSeccion = lazy(() => import('../features/cms/presentation/listado-tipos-seccion').then(m => ({ default: m.ListadoTipoSeccion })))
const ListadoContenidoSeccion = lazy(() => import('../features/cms/presentation/listado-contenidos-seccion').then(m => ({ default: m.ListadoContenidoSeccion })))
const ListadoMenu = lazy(() => import('../features/cms/presentation/listado-menus').then(m => ({ default: m.ListadoMenu })))
const ListadoFooterElemento = lazy(() => import('../features/cms/presentation/listado-elementos-footer').then(m => ({ default: m.ListadoFooterElemento })))
const ListadoConfiguracionSitio = lazy(() => import('../features/cms/presentation/listado-configuracion-sitio').then(m => ({ default: m.ListadoConfiguracionSitio })))
const ListadoPasoWizard = lazy(() => import('../features/cms/presentation/listado-pasos-wizard').then(m => ({ default: m.ListadoPasoWizard })))
const ListadoRegistroCMS = lazy(() => import('../features/cms/presentation/listado-registros-cms').then(m => ({ default: m.ListadoRegistroCMS })))

import { Outlet, Route, Routes } from 'react-router-dom'
const VistaAsignacionesAtributo = lazy(() => import('../features/catalog/presentation/vista-asignaciones-atributo').then(m => ({ default: m.VistaAsignacionesAtributo })))
const VistaAsignacionesIndustria = lazy(() => import('../features/catalog/presentation/vista-asignaciones-industria').then(m => ({ default: m.VistaAsignacionesIndustria })))
const VistaAsignacionesMarca = lazy(() => import('../features/catalog/presentation/vista-asignaciones-marca').then(m => ({ default: m.VistaAsignacionesMarca })))
const VistaAtributosTecnicos = lazy(() => import('../features/catalog/presentation/vista-atributos-tecnicos').then(m => ({ default: m.VistaAtributosTecnicos })))
const VistaCategorias = lazy(() => import('../features/catalog/presentation/vista-categorias').then(m => ({ default: m.VistaCategorias })))
const VistaIndustrias = lazy(() => import('../features/catalog/presentation/vista-industrias').then(m => ({ default: m.VistaIndustrias })))
const VistaMarcas = lazy(() => import('../features/catalog/presentation/vista-marcas').then(m => ({ default: m.VistaMarcas })))
const VistaProductos = lazy(() => import('../features/catalog/presentation/vista-productos').then(m => ({ default: m.VistaProductos })))
const VistaServicios = lazy(() => import('../features/catalog/presentation/vista-servicios').then(m => ({ default: m.VistaServicios })))
const VistaTiposAtributo = lazy(() => import('../features/catalog/presentation/vista-tipos-atributo').then(m => ({ default: m.VistaTiposAtributo })))
const VistaContactos = lazy(() => import('../features/commercial/presentation/vista-contactos').then(m => ({ default: m.VistaContactos })))
const VistaEmpresas = lazy(() => import('../features/commercial/presentation/vista-empresas').then(m => ({ default: m.VistaEmpresas })))
const VistaLeads = lazy(() => import('../features/commercial/presentation/vista-leads').then(m => ({ default: m.VistaLeads })))
const VistaSucursales = lazy(() => import('../features/commercial/presentation/vista-sucursales').then(m => ({ default: m.VistaSucursales })))
const VistaSuscriptores = lazy(() => import('../features/commercial/presentation/vista-suscriptores').then(m => ({ default: m.VistaSuscriptores })))
import { AccesoPortal } from '../features/iam/presentation/acceso-portal'
const ListadoAuditoria = lazy(() => import('../features/iam/presentation/listado-auditoria').then(m => ({ default: m.ListadoAuditoria })))
const ListadoRoles = lazy(() => import('../features/iam/presentation/listado-roles').then(m => ({ default: m.ListadoRoles })))
const ListadoUsuarios = lazy(() => import('../features/iam/presentation/listado-usuarios').then(m => ({ default: m.ListadoUsuarios })))
import { MarcoPortal } from '../features/iam/presentation/marco-portal'
import { PortalBase } from '../features/iam/presentation/portal-base'
import { PortalProtegido } from '../features/iam/presentation/portal-protegido'
import { ProveedorSesion } from '../features/iam/presentation/sesion-portal'
import { TemaPortal } from '../features/iam/presentation/tema-portal'
const VistaMiPerfil = lazy(() => import('../features/iam/presentation/vista-mi-perfil').then(m => ({ default: m.VistaMiPerfil })))

export function RutasPortal() { return <Routes>
    <Route element={<TemaPortal><ProveedorSesion><Outlet /></ProveedorSesion></TemaPortal>}>
      <Route path="acceso" element={<AccesoPortal />} />
      <Route element={<PortalProtegido />}>
        <Route element={<MarcoPortal />}>
          <Route index element={<PortalBase />} />
          <Route element={<PortalCms />}>
            <Route path="cms" element={<InicioCms />} />
            <Route path="cms/tipos-seccion" element={<ListadoTipoSeccion />} />
            <Route path="cms/contenidos-seccion" element={<ListadoContenidoSeccion />} />
            <Route path="cms/menus" element={<ListadoMenu />} />
            
            <Route path="cms/elementos-footer" element={<ListadoFooterElemento />} />
            <Route path="cms/configuracion-sitio" element={<ListadoConfiguracionSitio />} />
            <Route path="cms/pasos-wizard" element={<ListadoPasoWizard />} />
            <Route path="cms/registros-cms" element={<ListadoRegistroCMS />} />
            
          </Route>
          <Route path="roles" element={<ListadoRoles />} />
          <Route path="roles/:id" element={<ListadoRoles />} />
          <Route path="usuarios" element={<ListadoUsuarios />} />
          <Route path="usuarios/:id" element={<ListadoUsuarios />} />
          <Route path="auditoria" element={<ListadoAuditoria />} />
          <Route path="mi-perfil" element={<VistaMiPerfil />} />
          <Route path="crm/empresas" element={<VistaEmpresas />} />
          <Route path="crm/empresas/:id" element={<VistaEmpresas />} />
          <Route path="crm/sucursales" element={<VistaSucursales />} />
          <Route path="crm/sucursales/:id" element={<VistaSucursales />} />
          <Route path="crm/contactos" element={<VistaContactos />} />
          <Route path="crm/contactos/:id" element={<VistaContactos />} />
          <Route path="crm/suscriptores" element={<VistaSuscriptores />} />
          <Route path="crm/suscriptores/:id" element={<VistaSuscriptores />} />
          <Route path="crm/leads" element={<VistaLeads />} />
          <Route path="crm/leads/:id" element={<VistaLeads />} />
          <Route path="catalogo/productos" element={<VistaProductos />} />
          <Route path="catalogo/productos/:id" element={<VistaProductos />} />
          <Route path="catalogo/categorias" element={<VistaCategorias />} />
          <Route path="catalogo/categorias/:categoriaId/gama" element={<Suspense fallback={<p role="status" className="p-6">Cargando administración de gama…</p>}><VistaGamaCategoria /></Suspense>} />
          <Route path="catalogo/categorias/:id" element={<VistaCategorias />} />
          <Route path="catalogo/marcas" element={<VistaMarcas />} />
          <Route path="catalogo/marcas/:id" element={<VistaMarcas />} />
          <Route path="catalogo/tipos-atributo" element={<VistaTiposAtributo />} />
          <Route path="catalogo/tipos-atributo/:id" element={<VistaTiposAtributo />} />
          <Route path="catalogo/atributos-tecnicos" element={<VistaAtributosTecnicos />} />
          <Route path="catalogo/atributos-tecnicos/:id" element={<VistaAtributosTecnicos />} />
          <Route path="catalogo/industrias" element={<VistaIndustrias />} />
          <Route path="catalogo/industrias/:id" element={<VistaIndustrias />} />
          <Route path="catalogo/servicios" element={<VistaServicios />} />
          <Route path="catalogo/servicios/:id" element={<VistaServicios />} />
          <Route path="catalogo/asignaciones-marca" element={<VistaAsignacionesMarca />} />
          <Route path="catalogo/asignaciones-marca/:id" element={<VistaAsignacionesMarca />} />
          <Route path="catalogo/asignaciones-atributo" element={<VistaAsignacionesAtributo />} />
          <Route path="catalogo/asignaciones-atributo/:id" element={<VistaAsignacionesAtributo />} />
          <Route path="catalogo/asignaciones-industria" element={<VistaAsignacionesIndustria />} />
          <Route path="catalogo/asignaciones-industria/:id" element={<VistaAsignacionesIndustria />} />
        </Route>
      </Route>
    </Route>

</Routes> }
