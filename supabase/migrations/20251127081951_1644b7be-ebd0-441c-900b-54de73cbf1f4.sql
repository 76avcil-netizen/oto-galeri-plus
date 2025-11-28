-- Add RLS policy for user_roles table
-- Users can view their own roles
CREATE POLICY "Users can view their own roles"
ON public.user_roles
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- Only allow insert/update/delete through admin functions or triggers
-- This prevents direct manipulation of roles
CREATE POLICY "No direct role modifications"
ON public.user_roles
FOR ALL
TO authenticated
USING (false)
WITH CHECK (false);