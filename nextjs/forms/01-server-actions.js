/**
 * ============================================
 * FORMS & MUTATIONS (APP ROUTER)
 * ============================================
 * 
 * This file covers:
 * - Server Actions
 * - Form handling
 * - Mutations without API routes
 * - Revalidation after mutations
 * - Optimistic updates
 */

// ============================================
// 1. SERVER ACTIONS
// ============================================

class ServerActions {
  static basicAction() {
    return `// app/actions.js
'use server';

export async function createUser(formData) {
  const name = formData.get('name');
  const email = formData.get('email');
  
  // Save to database
  await db.users.create({ name, email });
  
  revalidatePath('/users');
  redirect('/users');
}`;
  }

  static formUsage() {
    return `// app/users/page.js
import { createUser } from './actions';

export default function UsersPage() {
  return (
    <form action={createUser}>
      <input name="name" />
      <input name="email" type="email" />
      <button type="submit">Create User</button>
    </form>
  );
}`;
  }

  static withClient() {
    return `// components/CreateUserForm.jsx
'use client';
import { createUser } from '@/app/actions';
import { useTransition } from 'react';

export default function CreateUserForm() {
  const [isPending, startTransition] = useTransition();
  
  async function handleSubmit(formData) {
    startTransition(async () => {
      await createUser(formData);
    });
  }
  
  return (
    <form action={handleSubmit}>
      <input name="name" disabled={isPending} />
      <button type="submit" disabled={isPending}>
        {isPending ? 'Creating...' : 'Create'}
      </button>
    </form>
  );
}`;
  }
}

// ============================================
// 2. REVALIDATION
// ============================================

class Revalidation {
  static revalidatePath() {
    return `// app/actions.js
'use server';
import { revalidatePath } from 'next/cache';

export async function updatePost(id, data) {
  await db.posts.update({ where: { id }, data });
  
  // Revalidate specific path
  revalidatePath('/posts');
  revalidatePath(\`/posts/\${id}\`);
}`;
  }

  static revalidateTag() {
    return `// Fetch with tag
const res = await fetch(url, {
  next: { tags: ['posts'] }
});

// Revalidate by tag
import { revalidateTag } from 'next/cache';
revalidateTag('posts');`;
  }
}

export { ServerActions, Revalidation };
