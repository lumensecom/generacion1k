-- Módulo de consulta nuevo: Contingencias de TikTok Ads (7 lecciones en video;
-- su contenido vive en lib/modulos-videos.ts). Va justo después de
-- "Cuentas publicitarias: Meta y TikTok". Idempotente.

do $$
begin
  if exists (select 1 from modules where slug = 'contingencias-tiktok-ads') then
    return;
  end if;

  update modules
     set order_index = order_index + 1
   where order_index > (select order_index from modules where slug = 'cuentas-publicitarias');

  insert into modules (slug, title, subtitle, order_index) values
    ('contingencias-tiktok-ads', 'Contingencias de TikTok Ads',
     'Crea y recarga una cuenta de respaldo, paso a paso',
     (select order_index from modules where slug = 'cuentas-publicitarias') + 1);
end $$;
