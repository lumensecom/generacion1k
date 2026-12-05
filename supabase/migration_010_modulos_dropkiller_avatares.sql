-- Dos módulos de consulta nuevos (sin teoría ni test; su contenido vive en
-- lib/modulos-videos.ts):
--   · dropkiller              → después de "Cómo elegir tu producto ganador"
--   · problematicas-avatares  → antes de "Cómo crear tu primer creativo ganador"
--
-- Los demás módulos se corren para dejarles sitio. Es idempotente: si los dos
-- slugs ya existen no toca nada.

do $$
begin
  if exists (select 1 from modules where slug in ('dropkiller', 'problematicas-avatares')) then
    return;
  end if;

  -- Dropkiller entra en la posición 4; problemáticas y avatares, antes del
  -- primer creativo. Se corre primero lo de más abajo para no pisar nada.
  update modules
     set order_index = order_index + 2
   where order_index >= (select order_index from modules where slug = 'primer-creativo');

  update modules
     set order_index = order_index + 1
   where order_index >= 4
     and order_index < (select order_index from modules where slug = 'primer-creativo');

  insert into modules (slug, title, subtitle, order_index) values
    ('dropkiller', 'Dropkiller: encuentra productos que ya venden',
     'La herramienta para investigar anuncios, tiendas y productos antes de invertir', 4),
    ('problematicas-avatares', 'Problemáticas y avatares',
     'A quién le hablas, qué le duele y cómo convertirlo en guiones',
     (select order_index from modules where slug = 'primer-creativo') - 1);
end $$;
