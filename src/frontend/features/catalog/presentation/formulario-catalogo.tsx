import { atributos_tecnicosApi } from '../api/atributos-tecnicos'
import type { TipoDato,ValorTecnico } from '../api/tipos-gamas'
import { CampoValorTecnico,validarValor } from './gamas/campo-valor-tecnico'
import { useEffect, useState, type FormEvent } from 'react'
import { slugNombre } from '../../../../shared/slug-nombre'
import { CampoImagen } from '../../../shared/imagenes/campo-imagen'
import { ModalPortal } from '../../iam/presentation/modal-portal'
import { productosApi } from '../api/productos'
import type { BaseCatalogo } from '../api/tipos-catalogo'
import { cuerpoFormulario, valorCampo, type ConfiguracionCatalogo } from './configuracion-catalogo'
import { SelectorCatalogo } from './selector-catalogo'
import { SelectorProductosGlobal } from './selector-productos-global'
export function FormularioCatalogo<T extends BaseCatalogo>({ config, registro, cerrar, guardado }: {
  config: ConfiguracionCatalogo<T>; registro: T | null; cerrar: () => void; guardado: () => void
}) {
  const [datos, setDatos] = useState<Record<string, unknown>>(() => Object.fromEntries(config.campos.map(c =>
    [c.clave, registro ? valorCampo(registro, c.clave) : c.clave === 'tipoDato' ? 'numero' : c.tipo === 'valor-tecnico' ? null : c.tipo === 'checkbox' ? false : c.tipo === 'number' || c.tipo === 'number-nullable' ? 0 : ''])))
  const [tipoValor,setTipoValor]=useState<TipoDato | null>(null)
  const [errorAtributo,setErrorAtributo]=useState('')
  const atributoId=String(datos.atributoId??'')
  useEffect(()=>{
    if(config.recurso!=='asignaciones-atributo')return
    const c=new AbortController();setTipoValor(null);setErrorAtributo('')
    if(!atributoId)return()=>c.abort()
    void atributos_tecnicosApi.obtener(atributoId,{signal:c.signal}).then(a=>{if(!c.signal.aborted){setTipoValor(a.tipoDato);if(!registro)setDatos(d=>({...d,valor:null}))}}).catch(()=>{if(!c.signal.aborted)setErrorAtributo('No se pudo consultar el tipo del atributo. Comprueba el permiso de lectura de atributos.')})
    return()=>c.abort()
  },[atributoId,config.recurso,registro])
  const [slugProducto, setSlugProducto] = useState('')
  const [cargandoProducto, setCargandoProducto] = useState(false)
  const [errorProducto, setErrorProducto] = useState('')
  const [ocupado, setOcupado] = useState(false)
  const [imagenPendiente, setImagenPendiente] = useState(false)
  const [error, setError] = useState('')
  const automatico = ['productos', 'categorias', 'marcas', 'industrias'].includes(config.recurso)
  const productoId = String(datos.productoId ?? '')
  useEffect(() => {
    if (config.recurso !== 'categorias' || registro) return
    setSlugProducto(''); setErrorProducto('')
    if (!productoId) { setCargandoProducto(false); return }
    const control = new AbortController(); setCargandoProducto(true)
    void productosApi.obtener(productoId, { signal: control.signal }).then(p => {
      if (!control.signal.aborted) setSlugProducto(p.slug)
    }).catch(() => { if (!control.signal.aborted) setErrorProducto('No se pudo consultar el slug del producto seleccionado.') })
      .finally(() => { if (!control.signal.aborted) setCargandoProducto(false) })
    return () => control.abort()
  }, [config.recurso, productoId, registro])
  const segmento = slugNombre(String(datos.nombre ?? ''))
  const slugPrevio = config.recurso === 'categorias' ? (slugProducto && segmento ? `${slugProducto}/${segmento}` : '') : segmento
  async function enviar(e: FormEvent) {
    e.preventDefault()
    if (ocupado || imagenPendiente || cargandoProducto || (!registro && automatico && !slugPrevio)) return
    setError(''); setOcupado(true)
    try {
      const camposEnvio = automatico ? config.campos.filter(c => c.clave !== 'slug') : config.campos
      const cuerpo = cuerpoFormulario(camposEnvio, datos, registro !== null)
      if(config.recurso==='asignaciones-atributo'){if(!tipoValor)throw new Error('Selecciona un atributo disponible.');validarValor(cuerpo.valor as ValorTecnico|null)}
      if(config.recurso==='atributos-tecnicos'&&datos.tipoDato!=='numero') (cuerpo.valores as {valorNumerico:string|null}).valorNumerico=null
      if (registro) await config.editar(registro.id, cuerpo)
      else await config.crear(cuerpo)
      guardado()
    } catch (fallo) { setError(fallo instanceof Error ? fallo.message : 'No se pudo guardar.') }
    finally { setOcupado(false) }
  }
  const campos = config.campos.filter(c => !(config.recurso==='atributos-tecnicos'&&c.clave==='valores.valorNumerico'&&datos.tipoDato!=='numero') && (!registro || !c.soloCrear) && (!automatico || c.clave !== 'slug'))
  return <ModalPortal titulo={`${registro ? 'Editar' : 'Crear'} · ${config.titulo}`} cerrar={cerrar} bloqueado={ocupado}>
    <form onSubmit={e => void enviar(e)} className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
      {campos.map(c => {
        const actualizar = (valor: unknown) => setDatos(actual => ({
          ...actual, [c.clave]: valor,
          ...(c.clave === 'destino.tipo' ? { 'destino.id': '' } : {})
        }))
        const valor = datos[c.clave]
        const referencia = c.referencia === 'destinos' && !['categoria', 'servicio'].includes(String(datos['destino.tipo'] ?? '')) ? undefined : c.referencia === 'destinos' ?
          (datos['destino.tipo'] === 'servicio' ? 'servicios' : 'categorias') : c.referencia
        if (['productos', 'categorias', 'marcas', 'industrias', 'servicios'].includes(config.recurso) && ['imagen', 'logo'].includes(c.clave))
          return <CampoImagen key={c.clave} etiqueta={c.etiqueta} valor={String(valor ?? '')} actualizar={actualizar}
            endpoint={`/api/portal/catalogo/imagenes/${config.recurso}`} actividad={setImagenPendiente} bloqueado={ocupado} />
        if(c.tipo==='valor-tecnico')return <div key={c.clave} className="sm:col-span-2"><span>{c.etiqueta}</span>{tipoValor?<CampoValorTecnico tipo={tipoValor} valor={(valor??null) as ValorTecnico|null} cambiar={actualizar} nombre={c.etiqueta} bloqueado={ocupado}/>:<p>{errorAtributo||'Selecciona un atributo para cargar el tipo de valor.'}</p>}</div>
        return <label key={c.clave} className={c.tipo === 'textarea' ? 'sm:col-span-2' : ''}>
          <span className="mb-1 block text-sm font-medium">{c.etiqueta}</span>
          {c.referencia === 'destinos' && !referencia ? <p className="rounded border p-2 text-sm text-neutral-500">Selecciona primero el tipo de destino.</p> : referencia ? config.recurso === 'categorias' && !registro && c.clave === 'productoId' ?
            <SelectorProductosGlobal valor={String(valor ?? '')} actualizar={actualizar} obligatorio={c.obligatorio} bloqueado={ocupado} /> : <SelectorCatalogo referencia={referencia} valor={String(valor ?? '')} actualizar={actualizar}
            obligatorio={c.obligatorio} bloqueado={ocupado} /> : c.tipo === 'checkbox' ?
            <input type="checkbox" checked={Boolean(valor)} onChange={e => actualizar(e.target.checked)} disabled={ocupado} /> :
            c.opciones ? <select required={c.obligatorio} value={String(valor ?? '')} onChange={e => actualizar(e.target.value)}
              className="w-full rounded border border-neutral-300 bg-white p-2">
              <option value="">Seleccionar…</option>{c.opciones.map(o => <option key={o.valor} value={o.valor}>{o.etiqueta}</option>)}
            </select> : c.tipo === 'textarea' ? <textarea value={String(valor ?? '')} rows={3} required={c.obligatorio}
              onChange={e => actualizar(e.target.value)} className="w-full rounded border border-neutral-300 bg-white p-2" /> :
              <input type={c.tipo === 'number' || c.tipo === 'number-nullable' ? 'number' : 'text'} inputMode={c.tipo === 'decimal' ? 'decimal' : undefined}
                min={c.tipo === 'number' || c.tipo === 'number-nullable' ? 0 : undefined} step={c.tipo === 'number' || c.tipo === 'number-nullable' ? 1 : undefined}
                required={c.obligatorio} value={String(valor ?? '')} onChange={e => actualizar(e.target.value)}
                className="w-full rounded border border-neutral-300 bg-white p-2" />}
          {c.ayuda && <small className="block text-neutral-500">{c.ayuda}</small>}
        </label>
      })}
      {automatico && <label className="sm:col-span-2">Slug automático
        <input readOnly value={registro ? String(valorCampo(registro, 'slug') ?? '') : slugPrevio} className="mt-1 block w-full rounded border bg-neutral-100 p-2" />
        <small>{registro ? 'Se conserva el slug creado para mantener los enlaces.' : 'Se genera a partir del nombre al registrar.'}</small>
      </label>}
      {errorProducto && <p role="alert" className="sm:col-span-2 text-red-700">{errorProducto}</p>}
      {error && <p role="alert" className="text-red-700 sm:col-span-2">{error}</p>}
      <div className="flex justify-end gap-3 sm:col-span-2"><button type="button" onClick={cerrar} disabled={ocupado} className="rounded border px-4 py-2">Cancelar</button>
        <button type="submit" disabled={ocupado || imagenPendiente || cargandoProducto || (!registro && automatico && !slugPrevio)} className="rounded bg-red-700 px-4 py-2 text-white disabled:opacity-50">{ocupado ? 'Guardando…' : 'Guardar'}</button></div>
    </form>
  </ModalPortal>
}
