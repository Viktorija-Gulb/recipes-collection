import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const adminUserId = process.env.ADMIN_USER_ID;

if (!supabaseUrl) {
  throw new Error('Set SUPABASE_URL or VITE_SUPABASE_URL in the environment.');
}

if (!serviceRoleKey) {
  throw new Error('Set SUPABASE_SERVICE_ROLE_KEY in the environment.');
}

if (!adminUserId) {
  throw new Error('Set ADMIN_USER_ID in the environment.');
}

const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

const { data: userData, error: getUserError } =
  await supabaseAdmin.auth.admin.getUserById(adminUserId);

if (getUserError) {
  throw getUserError;
}

if (!userData.user) {
  throw new Error(`No Supabase Auth user found with ID ${adminUserId}.`);
}

const { data, error: updateUserError } = await supabaseAdmin.auth.admin.updateUserById(
  userData.user.id,
  {
    app_metadata: {
      ...userData.user.app_metadata,
      role: 'admin',
    },
  }
);

if (updateUserError) {
  throw updateUserError;
}

console.log(`Granted admin role to user ${data.user.id}. Sign out and sign back in to refresh it.`);
