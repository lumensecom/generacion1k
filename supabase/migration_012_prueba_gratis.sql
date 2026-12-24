-- Prueba gratis de 14 días: solo se guarda la fecha de inicio; el final y el
-- avance se calculan (lib/prueba.ts). Null = el estudiante no está en prueba.
alter table students add column if not exists trial_start date;

-- El registro de actividad solo admite acciones listadas. Se suma el cierre de
-- la prueba, y de paso el video de bienvenida, que faltaba y no se guardaba.
alter table activity_log drop constraint if exists activity_log_action_check;
alter table activity_log add constraint activity_log_action_check check (
  action in (
    'login', 'video_watched', 'practice_completed', 'module_completed',
    'intake_completed', 'onboarding_video_watched', 'test_passed', 'test_failed',
    'trial_closed'
  )
);
