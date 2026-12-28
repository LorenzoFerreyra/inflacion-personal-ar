# Precios imposibles

Dos defensas, en este orden.

## 1. Productos sin stock (`load/disponibilidad.py`)

La API de Disco, Jumbo y Vea devuelve todo su catálogo histórico, unos 280.000
productos por cadena. La mayoría no tiene stock y conserva el precio del último
día en que se vendió: de ahí salían los cafés a $851. El loader carga de esas
tres cadenas solo lo que figura disponible.

El filtro es por cadena:

| Cadena | Stock |
|---|---|
| Disco, Jumbo, Vea | se filtra en el loader con la columna `disponible` |
| Carrefour, Chango Más, Supertop | ya lo descarta el scraper |
| Día | no se filtra: informa todo su catálogo como no disponible |
| Alvear, Coto, Kilbel | no se filtra |

## 2. Detección (`load/outliers.py`)

Mira `precio_lista`, que es lo que muestran la web y los índices. Corre todos
los días sobre los últimos 3 días cargados y escribe `price_series.is_outlier`:

| Valor | Significado |
|---|---|
| 0 | Válido |
| 1 | Error contra otras cadenas: dos o más fuentes coinciden y este precio difiere más de 3 veces |
| 2 | Salto de más de 3 veces contra su historia que ninguna otra cadena confirma. Si se sostiene 7 días, se acepta |
| 3 | Absurdamente barato para su categoría (lo caro no se marca) |
| 4 | Precio nulo, cero o negativo |
| 5 | Dudoso: difiere más de 3 veces de otra fuente y no se sabe cuál está mal. Se ocultan los dos |

- Disco, Jumbo y Vea cuentan como **una** fuente: comparten catálogo y errores.
- Alvear, Coto, Kilbel y La Anónima se vinculan por nombre. Si difieren de una
  sola cadena con EAN, el error se les atribuye a ellas (suele ser una unidad
  vinculada a un pack).
- Un cambio de menos de 3 veces nunca se marca: puede ser una oferta.

**En la web:** toda consulta que muestre precios lleva `is_outlier = 0`.

## Rehacer la historia

```
python -m load.reconstruir_base data/prices.db data/prices_nueva.db data/raw
python -m load.publicar_base data/prices_nueva.db respaldo.csv.gz
```

El primero no modifica la base de origen. El segundo reemplaza los precios en
Postgres.
