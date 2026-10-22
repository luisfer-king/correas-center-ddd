import { Component, type ReactNode } from 'react'

export class LimiteVistaPortal extends Component<{ children: ReactNode }, { fallo: boolean }> {
    state = { fallo: false }

    static getDerivedStateFromError() { return { fallo: true } }

    render() {
        if (!this.state.fallo) return this.props.children
        return <section className="p-6">
            <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-800">
                No se pudo cargar esta vista. Puedes abrir otra sección o recargar la página para volver a intentarlo.
            </p>
            <button type="button" onClick={() => window.location.reload()}
                className="mt-3 rounded-md border border-neutral-300 px-3 py-2 text-sm font-semibold hover:bg-neutral-100">
                Recargar página
            </button>
        </section>
    }
}
