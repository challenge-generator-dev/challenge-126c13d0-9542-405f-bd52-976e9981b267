import { OrdersPanel } from '../features/orders/OrdersPanel';
import '../styles.css';

/**
 * Compone el marco accesible de la aplicación y delega en OrdersPanel
 * todo el flujo de consulta, creación, edición y eliminación de órdenes.
 */
export function App() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#orders-workspace">
        Saltar al panel de órdenes
      </a>

      <header className="app-header">
        <div className="app-header__inner">
          <p className="app-header__eyebrow">Operaciones</p>
          <h1>Gestión de órdenes</h1>
          <p className="app-header__description">
            Registra pedidos, consulta su detalle y mantén actualizado su estado
            desde un solo lugar.
          </p>
        </div>
      </header>

      <main
        className="app-main"
        id="orders-workspace"
        tabIndex={-1}
        aria-label="Espacio de trabajo de órdenes"
      >
        <OrdersPanel />
      </main>

      <footer className="app-footer">
        <p>
          Los importes se conservan en centavos y solo se formatean para su
          presentación.
        </p>
      </footer>
    </div>
  );
}

export default App;