import type { Metadata } from "next";
import { getChainList } from "@/lib/database";
import DataFlowDiagram from "@/components/DataFlowDiagram";

// Lee la base en cada request: no prerenderizar en build.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Metodología del observatorio de inflación",
  description: "Metodología del cálculo de variación de precios",
};

export default async function MetodologiaPage() {
  const chainIds = await getChainList();
  return (
    <div className="animate-fade-in prose-width mx-auto">
      <h1 className="font-display text-[26px] font-semibold text-zinc-50 mb-8">
        Metodolog&iacute;a
      </h1>

      <DataFlowDiagram chains={chainIds} />

      <article className="space-y-10 mt-6 text-base text-zinc-300 leading-relaxed">
        <section className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-zinc-50">
            Fuente de datos
          </h2>
          <p>
            Los precios se obtienen diariamente de las principales cadenas de
            supermercados de Argentina a través de sus portales públicos de
            precios, en cumplimiento con la regulación de transparencia de
            precios vigente.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-zinc-50">
            Clasificación
          </h2>
          <p>
            Cada producto se asigna a una clase COICOP del INDEC (por ejemplo,
            01.1.4 Leche, productos lácteos, huevos y alimentos vegetales) a
            partir de su nombre, con reglas revisadas a mano. Un producto que
            ninguna regla reconoce queda sin clasificar y no entra en los
            índices: no se asigna por la categoría del supermercado.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-zinc-50">
            Control de precios
          </h2>
          <p>
            Disco, Jumbo y Vea publican también productos que ya no venden, con
            el precio que tenían la última vez. De esas cadenas se usan solo los
            productos con stock. Antes del 28 de octubre de 2026 ese dato no se
            guardaba, así que el stock está estimado; en Disco, hasta el 27 de
            diciembre.
          </p>
          <p>
            Después se descartan los precios imposibles: los que difieren más de
            tres veces de los de otras cadenas, los que saltan más de tres veces
            de un día para otro sin que otra cadena lo confirme y los que no
            tienen sentido para su categoría. Disco, Jumbo y Vea son de la misma
            empresa y cuentan como una sola fuente. Un cambio menor nunca se
            descarta, porque puede ser una oferta.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-zinc-50">
            Índice por clase
          </h2>
          <p>
            Para cada mes calendario se toma el precio de lista promedio de cada
            producto en cada cadena, sin los precios descartados en el control
            anterior.
          </p>
          <p>
            De Disco, Jumbo y Vea entra solo el precio que coincide (entre la
            mitad y el doble) con el del mismo producto en otras cadenas.
          </p>
          <p>
            Cada producto se compara consigo mismo en la misma cadena entre un
            mes y el siguiente; las variaciones de más del doble o de menos de
            la mitad se descartan porque son errores de carga.
          </p>
          <p>
            Por clase se calcula la media geométrica de cada cadena (con al
            menos 30 productos comparables) y todas las cadenas pesan igual.
          </p>
          <p>
            Los grupos y divisiones se arman con los ponderadores del INDEC para
            GBA, actualizados por precios al primer mes del índice.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-zinc-50">
            Comparación con el INDEC
          </h2>
          <p>
            Cada índice se compara con la serie del INDEC del mismo código, para
            la región GBA y los mismos meses; nunca contra el nivel general, que
            incluye alquileres, transporte y servicios.
          </p>
          <p>
            No se comparan las clases que el INDEC no publica por separado (como
            01.1.3 Pescados y 01.1.9 Otros alimentos).
          </p>
          <p>
            Algunas categorías del INDEC incluyen cosas que un supermercado no
            vende (el tabaco en 02, el servicio doméstico en 05.6, la peluquería
            en 12.1): esas se comparan igual, con una nota que dice qué parte
            cubrimos, y la comparación vale como referencia.
          </p>
          <p>
            La canasta personal se compara con lo que habría marcado el INDEC
            para una canasta con la misma composición por clase.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-zinc-50">
            Variación por producto
          </h2>
          <p>
            La variación de cada producto en Productos compara el precio más
            reciente con el del inicio del período (30, 90 o 365 días). Solo se
            calcula si ese inicio es posterior al 1 de julio de 2026: hasta
            junio, tres cadenas publicaban los precios en otra escala.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-zinc-50">
            Limitaciones
          </h2>
          <p>
            Este observatorio no pretende reemplazar las mediciones oficiales de
            inflación. Los datos reflejan únicamente precios de góndola en
            cadenas seleccionadas y no incluyen servicios, alquileres ni otros
            componentes del IPC.
          </p>
        </section>
      </article>
    </div>
  );
}
