import React from 'react'
import { Badge } from './components/ui/badge.jsx'
import { Card, CardHeader, CardTitle, CardContent } from './components/ui/card.jsx'
import { Button } from './components/ui/button.jsx'

export default function ProtonLanding(){
  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <header className="bg-red-700 text-white rounded-2xl p-8 shadow">
        <h1 className="text-3xl font-extrabold">PROTON Europe</h1>
        <p className="uppercase opacity-90">WE MAKE FUTURE FRESH</p>
        <p className="mt-2">Congelación magnética PROTON: ordenamos el agua antes de congelar (−35 °C + campos electromagnéticos).</p>
        <a href="#contacto" className="inline-block mt-4 px-4 py-2 bg-white text-red-700 font-semibold rounded-xl">Solicitar demo</a>
      </header>

      <section className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader><CardTitle>Sector alimentación</CardTitle></CardHeader>
          <CardContent>
            <ul className="list-disc ml-5 space-y-1 text-sm">
              <li>Líder en Japón en productos del mar (atún, sushi).</li>
              <li>+70% de la carne Wagyu se congela con PROTON.</li>
              <li>Panadería, frutas/verduras y platos preparados.</li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Sector médico</CardTitle></CardHeader>
          <CardContent>
            <ul className="list-disc ml-5 space-y-1 text-sm">
              <li>Criopreservación celular (iPSC, neuroesferas DA).</li>
              <li>Aplicación clínica potencial (EP4063496A1/US2023000071A1).</li>
              <li>Alta viabilidad y mínima pérdida funcional.</li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Ventajas</CardTitle></CardHeader>
          <CardContent>
            <ul className="list-disc ml-5 space-y-1 text-sm">
              <li>100% natural (sin aditivos).</li>
              <li>Descongelación ~20% más rápida.</li>
              <li>Menos merma por deshidratación.</li>
            </ul>
          </CardContent>
        </Card>
      </section>

      <section id="contacto" className="mt-10 bg-white border border-neutral-200 rounded-2xl p-6">
        <h2 className="text-2xl font-extrabold mb-2">¿Hablamos?</h2>
        <p className="text-neutral-700">Showroom: Universitat de Barcelona. Escríbenos y coordinamos.</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <a href="mailto:info@protoneurope.com" className="px-4 py-2 rounded-lg border border-neutral-300">info@protoneurope.com</a>
          <a href="https://wa.me/34600000000" className="px-4 py-2 rounded-lg border border-neutral-300">WhatsApp</a>
        </div>
      </section>

      <footer className="text-sm text-neutral-500 mt-10">© 2025 PROTON Europe — Alineador de Moléculas de Agua (H2O) con Aire Frío (−35 °C)</footer>
    </main>
  )
}
