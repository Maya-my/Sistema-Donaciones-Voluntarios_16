
import { useSeguimientoVoluntarios } from '../../hooks/useSeguimientoVoluntarios';

export default function SeguimientoPage() {
  const {
    participaciones,
    estadisticas,
    cargando,
    error,
    abrirHistorial,
  } = useSeguimientoVoluntarios();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-text">
          Seguimiento general del voluntariado
        </h2>
        <p className="mt-2 text-text-subtle">
          Consulta las participaciones, asistencias y horas acreditadas de los voluntarios.
        </p>
      </div>

      {error && (
        <p className="rounded-lg bg-red-100 p-3 text-red-700">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            titulo: 'Participaciones',
            valor: estadisticas?.total_participaciones ?? 0,
          },
          {
            titulo: 'Asistencias',
            valor: estadisticas?.total_asistencias ?? 0,
          },
          {
            titulo: 'Ausencias',
            valor: estadisticas?.total_ausencias ?? 0,
          },
          {
            titulo: 'Horas acreditadas',
            valor: estadisticas?.total_horas ?? 0,
          },
        ].map((item) => (
          <div
            key={item.titulo}
            className="rounded-xl border border-border bg-surface p-5"
          >
            <p className="text-sm text-text-subtle">{item.titulo}</p>
            <p className="mt-2 text-2xl font-bold text-text">
              {item.valor}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-border bg-surface p-5">
        <h3 className="mb-4 text-lg font-semibold text-text">
          Participaciones de voluntarios
        </h3>

        {cargando ? (
          <p className="text-text-subtle">Cargando participaciones...</p>
        ) : participaciones.length === 0 ? (
          <p className="text-text-subtle">
            No hay participaciones registradas para mostrar.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-text-subtle">
                  <th className="p-3">Voluntario</th>
                  <th className="p-3">Actividad</th>
                  <th className="p-3">Fecha</th>
                  <th className="p-3">Asistencia</th>
                  <th className="p-3">Horas</th>
                  <th className="p-3">Observaciones</th>
                  <th className="p-3">Acción</th>
                </tr>
              </thead>
              <tbody>
                {participaciones.map((p) => (
                  <tr
                    key={p.id_participacion}
                    className="border-b border-border last:border-0"
                  >
                    <td className="p-3 text-text">
                      {p.voluntario_nombre}
                    </td>
                    <td className="p-3 text-text">
                      {p.actividad_nombre}
                    </td>
                    <td className="p-3 text-text">
                      {new Date(p.actividad_fecha).toLocaleDateString()}
                    </td>
                    <td className="p-3">
                      <span className="text-text">
                        {p.estado === 'Asistio'
                          ? 'Asistió'
                          : p.estado === 'No_Asistio'
                            ? 'No asistió'
                            : p.estado === 'Cancelado'
                              ? 'Cancelado'
                              : 'Pendiente'}
                      </span>
                    </td>
                    <td className="p-3 text-text">
                      {p.horas_acreditadas}
                    </td>
                    <td className="p-3 text-text">
                      {p.observaciones || '—'}
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() => abrirHistorial(p.id_voluntario)}
                        className="font-medium text-primary hover:underline"
                      >
                        Ver historial
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
