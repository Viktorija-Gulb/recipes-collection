ALTER TABLE public.recipes
ADD COLUMN IF NOT EXISTS is_public boolean NOT NULL DEFAULT true;

ALTER TABLE public.recipes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS recipes_visibility_guard ON public.recipes;
DROP POLICY IF EXISTS recipes_public_or_admin_select ON public.recipes;

CREATE POLICY recipes_public_or_admin_select
ON public.recipes
AS PERMISSIVE
FOR SELECT
TO anon, authenticated
USING (
  is_public
  OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

CREATE POLICY recipes_visibility_guard
ON public.recipes
AS RESTRICTIVE
FOR SELECT
TO anon, authenticated
USING (
  is_public
  OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);
